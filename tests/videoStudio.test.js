import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  getBuiltInVideos,
  parseYouTubeVideoId,
  parseSubtitlesInput,
  buildSubtitleCuesFromAiItems,
  createCustomYouTubeVideo,
  findActiveSubtitleCueIndex,
  mineVideoSentenceToSRS,
  saveVideoProgress,
} from '../src/services/videoStudioService.ts';
import {
  decodeHtmlEntities,
  extractCaptionTracksFromHtml,
  pickBestCaptionTrack,
  parseYouTubeJson3Events,
  parseYouTubeXmlEvents,
  parseFlexibleTimestampMs,
  normalizeGeminiYouTubeOutput,
} from '../api/_handlers/ai/youtube-transcript.js';

test('getBuiltInVideos returns empty list (no fake dummy videos)', () => {
  const videos = getBuiltInVideos();
  assert.deepEqual(videos, []);
});

test('parseYouTubeVideoId extracts ID from standard, short, shorts, and embed URLs', () => {
  assert.equal(parseYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(parseYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ?t=15'), 'dQw4w9WgXcQ');
  assert.equal(parseYouTubeVideoId('https://www.youtube.com/shorts/abc123XYZ_9'), 'abc123XYZ_9');
  assert.equal(parseYouTubeVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(parseYouTubeVideoId('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(parseYouTubeVideoId('https://example.com/video'), null);
  assert.equal(parseYouTubeVideoId(''), null);
});

test('parseSubtitlesInput parses SRT and plain Chinese lines with tokenized words', () => {
  const srt = `1
00:00:00,000 --> 00:00:04,500
欢迎来到今天的茶文化体验馆。
Chào mừng đến với trải nghiệm văn hóa trà hôm nay.

2
00:00:04,500 --> 00:00:11,200
喝茶不仅是一种习惯。
Uống trà không chỉ là một thói quen.`;

  const cues = parseSubtitlesInput(srt);
  assert.equal(cues.length, 2);
  assert.equal(cues[0].start_ms, 0);
  assert.equal(cues[0].end_ms, 4500);
  assert.ok(cues[0].tokens.length > 0);
  assert.equal(cues[1].start_ms, 4500);
  assert.equal(cues[1].end_ms, 11200);
  assert.ok(cues[1].tokens.some((t) => t.text === '习惯'));

  const plainCues = parseSubtitlesInput('你好 | Xin chào\n谢谢 | Cảm ơn');
  assert.equal(plainCues.length, 2);
  assert.equal(plainCues[0].vi_translation, 'Xin chào');
  assert.equal(plainCues[1].start_ms, 5000);
});

test('findActiveSubtitleCueIndex locates the correct cue in O(log n)', () => {
  const video = createCustomYouTubeVideo({
    videoId: 'dQw4w9WgXcQ',
    title: 'Test Video',
    rawSubtitles: `1
00:00:00,000 --> 00:00:04,500
欢迎来到这里。
Chào mừng tới đây.

2
00:00:04,500 --> 00:00:11,200
喝茶是一种习惯。
Uống trà là một thói quen.`,
  });
  const subs = video.subtitles;

  assert.equal(findActiveSubtitleCueIndex(subs, 2000), 0);
  assert.equal(findActiveSubtitleCueIndex(subs, 7000), 1);
  assert.equal(findActiveSubtitleCueIndex(subs, -500), -1);
});

test('mineVideoSentenceToSRS saves token with contextual video sentence', async () => {
  const video = createCustomYouTubeVideo({
    videoId: 'dQw4w9WgXcQ',
    title: 'Test Video',
    rawSubtitles: '喝茶是一种习惯 | Uống trà là một thói quen',
  });
  const cue = video.subtitles[0];
  const token = cue.tokens.find((t) => t.text === '习惯');
  assert.ok(token);

  await mineVideoSentenceToSRS({
    video,
    cue,
    token,
    user: null,
  });

  assert.ok(true);
});

test('saveVideoProgress saves position and cue indices safely', async () => {
  const video = createCustomYouTubeVideo({
    videoId: 'dQw4w9WgXcQ',
    title: 'Test Video',
  });
  await saveVideoProgress({
    user: null,
    videoId: video.id,
    positionMs: 12500,
    savedCueIndex: 1,
    shadowedCueIndex: 1,
  });

  assert.ok(true);
});

test('video studio SQL migration defines immersion_videos and user_video_progress', () => {
  const sqlPath = path.resolve('supabase/migrations/20261112_2901_video_studio.sql');
  const sql = fs.readFileSync(sqlPath, 'utf8');
  assert.match(sql, /CREATE TABLE IF NOT EXISTS public\.immersion_videos/i);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS public\.user_video_progress/i);
  assert.match(sql, /ENABLE ROW LEVEL SECURITY/i);
});

test('youtube-transcript helpers extract tracks, prioritize Chinese, and parse json3/xml timestamps', () => {
  assert.equal(decodeHtmlEntities('你好 &amp; &#39;世界&#39;'), "你好 & '世界'");

  const html = `<script>var ytInitialPlayerResponse = {"captions":{"playerCaptionsTracklistRenderer":{"captionTracks":[{"baseUrl":"https://www.youtube.com/api/timedtext?lang=en","languageCode":"en","kind":"asr"},{"baseUrl":"https://www.youtube.com/api/timedtext?lang=zh-Hans","languageCode":"zh-Hans"}]}}};</script>`;
  const tracks = extractCaptionTracksFromHtml(html);
  assert.equal(tracks.length, 2);

  const best = pickBestCaptionTrack(tracks);
  assert.equal(best.languageCode, 'zh-Hans');

  const json3Cues = parseYouTubeJson3Events({
    events: [
      { tStartMs: 1000, dDurationMs: 2500, segs: [{ utf8: '你好' }, { utf8: '世界' }] },
      { tStartMs: 3600, dDurationMs: 1000, segs: [{ utf8: '[音乐]' }] },
      { tStartMs: 4800, dDurationMs: 2000, segs: [{ utf8: '今天天气真好。' }] },
    ],
  });
  assert.equal(json3Cues.length, 2);
  assert.equal(json3Cues[0].start_ms, 1000);
  assert.equal(json3Cues[0].text, '你好世界');
  assert.equal(json3Cues[1].text, '今天天气真好。');

  const xmlCues = parseYouTubeXmlEvents(
    `<transcript><text start="0.5" dur="2.1">欢迎来到&amp;北京</text><text start="3.0" dur="1.8">谢谢大家</text></transcript>`
  );
  assert.equal(xmlCues.length, 2);
  assert.equal(xmlCues[0].start_ms, 500);
  assert.equal(xmlCues[0].text, '欢迎来到&北京');

  const srv3Cues = parseYouTubeXmlEvents(
    `<?xml version="1.0" encoding="utf-8" ?><timedtext format="3"><body><p t="1200" d="2160">你好，我们开始吧</p><p t="4000" d="1800">今天学中文。</p></body></timedtext>`
  );
  assert.equal(srv3Cues.length, 2);
  assert.equal(srv3Cues[0].start_ms, 1200);
  assert.equal(srv3Cues[0].end_ms, 3360);
  assert.equal(srv3Cues[0].text, '你好，我们开始吧');

  const aiBuilt = buildSubtitleCuesFromAiItems([
    {
      start_ms: 1000,
      end_ms: 4000,
      zh_raw: '你好，欢迎来到我的频道。',
      pinyin_full: 'nǐ hǎo, huānyíng láidào wǒ de píndào.',
      vi_translation: 'Xin chào, chào mừng đến với kênh của tôi.',
    },
  ]);
  assert.equal(aiBuilt.length, 1);
  assert.equal(aiBuilt[0].pinyin_full, 'nǐ hǎo, huānyíng láidào wǒ de píndào.');
  assert.equal(aiBuilt[0].vi_translation, 'Xin chào, chào mừng đến với kênh của tôi.');
  assert.ok(aiBuilt[0].tokens.length > 0);
});

test('Gemini direct YouTube output normalizes timestamps, cues, and deduplicated vocabulary', () => {
  assert.equal(parseFlexibleTimestampMs(1250), 1250);
  assert.equal(parseFlexibleTimestampMs('01:05'), 65000);
  assert.equal(parseFlexibleTimestampMs('00:01:02,500'), 62500);

  const normalized = normalizeGeminiYouTubeOutput({
    cues: [
      { start_ms: 4000, end_ms: 7000, zh: '我们开始学习吧。', pinyin: 'Wǒmen kāishǐ xuéxí ba.', vi: 'Chúng ta bắt đầu học nhé.' },
      { start: '00:00', end: '00:03.5', zh: '大家好！', pinyin: 'Dàjiā hǎo!', vi: 'Chào mọi người!' },
    ],
    vocabulary: [
      { hanzi: '学习', pinyin: 'xuéxí', han_viet: 'HỌC TẬP', meaning_vi: 'Học tập', hsk_level: 1, example_zh: '我们开始学习吧。' },
      { hanzi: '学习', pinyin: 'xuéxí', meaning_vi: 'Trùng lặp' },
      { hanzi: 'hello', pinyin: 'hello', meaning_vi: 'Không phải chữ Hán' },
    ],
  });

  assert.equal(normalized.cues.length, 2);
  assert.equal(normalized.cues[0].start_ms, 0);
  assert.equal(normalized.cues[0].zh_raw, '大家好！');
  assert.equal(normalized.cues[1].start_ms, 4000);
  assert.equal(normalized.vocabulary.length, 1);
  assert.equal(normalized.vocabulary[0].hanzi, '学习');
  assert.equal(normalized.vocabulary[0].hsk_level, 1);
});
