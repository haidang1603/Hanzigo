import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  extractYouTubeVideoId,
  parseSubtitleText,
  findActiveLineIndex,
  normalizeSyncedLines,
  MAX_SUBTITLE_LINES,
} from '../src/utils/youtubeLyricsSync.ts';
import {
  buildWritingPracticeHash,
  sanitizeInternalReturnHash,
} from '../src/utils/hanziWritingEngine.ts';

function listServerlessApiFiles(dir, rootDir = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listServerlessApiFiles(fullPath, rootDir));
    } else if (entry.name.endsWith('.js') || entry.name.endsWith('.ts')) {
      results.push(path.relative(rootDir, fullPath));
    }
  }
  return results;
}

test('1. extractYouTubeVideoId parses valid URLs and rejects invalid/SSRF inputs', () => {
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('https://youtu.be/abc123XYZ_9?t=30'), 'abc123XYZ_9');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/shorts/abc123XYZ_9'), 'abc123XYZ_9');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');

  // Invalid / SSRF / wrong length
  assert.equal(extractYouTubeVideoId('https://evil.com/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(extractYouTubeVideoId('http://127.0.0.1:8080/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(extractYouTubeVideoId('javascript:alert(1)'), null);
  assert.equal(extractYouTubeVideoId('shortId'), null);
  assert.equal(extractYouTubeVideoId('wayTooLongVideoId123'), null);
  assert.equal(extractYouTubeVideoId('abc$%^12345'), null);
  assert.equal(extractYouTubeVideoId(''), null);
});

test('2. parseSubtitleText handles SRT, WebVTT, YouTube copy-paste, strips tags, caps <= 400 lines', () => {
  const srt = `1
00:01:12,400 --> 00:01:15,800
<i>你好</i>，欢迎来到北京！

2
00:01:16,000 --> 00:01:20,200
今天天气真不错。`;
  const srtLines = parseSubtitleText(srt);
  assert.equal(srtLines.length, 2);
  assert.equal(srtLines[0].start, 72.4);
  assert.equal(srtLines[0].end, 75.8);
  assert.equal(srtLines[0].hanzi, '你好，欢迎来到北京！');

  const vtt = `WEBVTT

01:12.400 --> 01:15.800
<c>我们</c>一起学习中文。`;
  const vttLines = parseSubtitleText(vtt);
  assert.equal(vttLines.length, 1);
  assert.equal(vttLines[0].start, 72.4);
  assert.equal(vttLines[0].end, 75.8);
  assert.equal(vttLines[0].hanzi, '我们一起学习中文。');

  const ytPaste = `0:12
大家好！
1:05
今天我们聊聊汉语语法。
1:05:22
谢谢大家收看。`;
  const ytLines = parseSubtitleText(ytPaste);
  assert.equal(ytLines.length, 3);
  assert.equal(ytLines[0].start, 12);
  assert.equal(ytLines[0].end, 65);
  assert.equal(ytLines[1].start, 65);
  assert.equal(ytLines[1].end, 3922);
  assert.equal(ytLines[2].start, 3922);
  assert.equal(ytLines[2].end, 3926);

  // Cap at 400 lines
  const hugeSrt = Array.from({ length: 450 }, (_, i) => {
    const s = String(i).padStart(3, '0');
    return `${i + 1}\n00:00:01,000 --> 00:00:02,000\n句子${s}`;
  }).join('\n\n');
  assert.equal(parseSubtitleText(hugeSrt).length, MAX_SUBTITLE_LINES);
});

test('3. findActiveLineIndex binary search accuracy and boundary silence gaps', () => {
  const lines = normalizeSyncedLines([
    { start: 2.0, end: 5.0, hanzi: '第一句', pinyin: 'dì yī jù', vi: 'Câu 1' },
    { start: 7.0, end: 10.0, hanzi: '第二句', pinyin: 'dì èr jù', vi: 'Câu 2' },
    { start: 10.0, end: 13.5, hanzi: '第三句', pinyin: 'dì sān jù', vi: 'Câu 3' },
  ]);

  assert.equal(findActiveLineIndex(lines, 0.5), -1);   // before first
  assert.equal(findActiveLineIndex(lines, 2.0), 0);    // exact start
  assert.equal(findActiveLineIndex(lines, 3.5), 0);    // middle
  assert.equal(findActiveLineIndex(lines, 5.0), -1);   // gap start
  assert.equal(findActiveLineIndex(lines, 6.2), -1);   // gap middle
  assert.equal(findActiveLineIndex(lines, 7.0), 1);    // second exact start
  assert.equal(findActiveLineIndex(lines, 10.0), 2);   // touching boundary -> next cue
  assert.equal(findActiveLineIndex(lines, 13.5), -1);  // after last
});

test('4. Serverless function budget remains 9 <= 12 and youtube-transcript checks AI_TUTOR_KILL_SWITCH', () => {
  const apiFiles = listServerlessApiFiles(path.resolve('api'));
  assert.equal(apiFiles.length, 9, `Expected 9 Vercel functions, found ${apiFiles.length}: ${apiFiles.join(', ')}`);

  const routerCode = fs.readFileSync(path.resolve('api/ai/[action].js'), 'utf8');
  assert.match(routerCode, /case\s+'youtube-transcript':/);

  const handlerCode = fs.readFileSync(path.resolve('api/_handlers/ai/youtube-transcript.js'), 'utf8');
  assert.match(handlerCode, /AI_TUTOR_KILL_SWITCH/);
  assert.match(handlerCode, /CAPTION_UNAVAILABLE/);
});

test('5. vercel.json CSP allows YouTube IFrame API & thumbnails, and Video Studio has zero XSS & cleanup', () => {
  const vercelConfig = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
  const rootHeader = vercelConfig.headers.find((h) => h.source === '/(.*)');
  const cspHeader = rootHeader.headers.find((h) => h.key === 'Content-Security-Policy');
  assert.ok(cspHeader);
  assert.match(cspHeader.value, /script-src[^;]*https:\/\/www\.youtube\.com/);
  assert.match(cspHeader.value, /script-src[^;]*https:\/\/s\.ytimg\.com/);
  assert.match(cspHeader.value, /frame-src[^;]*https:\/\/www\.youtube\.com/);
  assert.match(cspHeader.value, /frame-src[^;]*https:\/\/www\.youtube-nocookie\.com/);
  assert.match(cspHeader.value, /img-src[^;]*https:\/\/i\.ytimg\.com/);
  assert.match(cspHeader.value, /object-src 'none'/);

  const playerHook = fs.readFileSync(path.resolve('src/features/video-studio/useInteractiveVideoPlayer.ts'), 'utf8');
  assert.match(playerHook, /clearInterval/);
  assert.match(playerHook, /destroy\(\)/);

  const sidebarCode = fs.readFileSync(path.resolve('src/features/video-studio/VideoTranscriptSidebar.tsx'), 'utf8');
  assert.doesNotMatch(sidebarCode, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(sidebarCode, /innerHTML\s*=/);
  assert.match(sidebarCode, /manualScrollUntilRef/);

  const studioCode = fs.readFileSync(path.resolve('src/features/video-studio/DualSubInteractiveVideoStudio.tsx'), 'utf8');
  assert.doesNotMatch(studioCode, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(studioCode, /innerHTML\s*=/);
});

test('6. Writing deep-link round-trip supports #video-studio returnTo', () => {
  assert.equal(sanitizeInternalReturnHash('#video-studio'), '#video-studio');
  const hash = buildWritingPracticeHash({
    chars: '学习中文',
    source: 'video_studio',
    returnTo: '#video-studio',
  });
  assert.match(hash, /^#writing\?/);
  assert.match(hash, /chars=%E5%AD%A6%E4%B9%A0%E4%B8%AD%E6%96%87/);
  assert.match(hash, /source=video_studio/);
  assert.match(hash, /returnTo=%23video-studio/);
});

test('7. Zero client pinyin-pro bundle leak in src/', () => {
  const pkg = JSON.parse(fs.readFileSync(path.resolve('package.json'), 'utf8'));
  assert.equal(pkg.dependencies?.['pinyin-pro'], undefined);
  const studioCode = fs.readFileSync(path.resolve('src/features/video-studio/DualSubInteractiveVideoStudio.tsx'), 'utf8');
  assert.doesNotMatch(studioCode, /from\s+['"]pinyin-pro['"]/);
});
