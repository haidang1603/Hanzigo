import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { ALL_180_LESSONS } from '../src/features/curriculum/lessonContentSynthesizer.js';
import {
  countCjkCharacters,
  evaluateSentenceReorder,
  evaluateWritingDrillLocal,
  getSkillDrillStorageKey,
  loadSkillDrillForLesson,
  normalizeSkillDrillLessonKey,
  readCompletedSkillDrills,
  requestAcademicSpeakingEvaluation,
  requestWritingCoachFeedback,
  sanitizeAiFeedbackText,
  saveCompletedSkillDrill,
} from '../src/data/curriculum/lessonSkillDrillsPack.js';
import { NUMBERED_PINYIN_RE } from '../scripts/auditVocabularyVietnamese.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function stripDecorations(s) {
  return String(s || '').replace(/[\s。？！，、；：“”"'‘’（）()《》【】.!?,;:\-—]/g, '');
}

test('1. 100% coverage of all 140 lessons (HSK 3-9) and null for HSK 1-2', async () => {
  const countsByLevel = { 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };

  for (const lesson of ALL_180_LESSONS) {
    const drill = await loadSkillDrillForLesson(lesson);
    if (lesson.level < 3) {
      assert.equal(drill, null, `HSK 1-2 lesson ${lesson.stringId} must return null skill drill`);
      continue;
    }
    assert.ok(drill, `Missing skill drill for HSK ${lesson.level} lesson ${lesson.stringId}`);
    countsByLevel[lesson.level] += 1;
  }

  assert.equal(countsByLevel[3], 20);
  assert.equal(countsByLevel[4], 20);
  assert.equal(countsByLevel[5], 20);
  assert.equal(countsByLevel[6], 20);
  assert.equal(countsByLevel[7], 20);
  assert.equal(countsByLevel[8], 20);
  assert.equal(countsByLevel[9], 20);

  // Alias canonical IDs for HSK 7-9 also resolve cleanly
  assert.equal(normalizeSkillDrillLessonKey('l-701')?.key, 'hsk79-121');
  assert.equal(normalizeSkillDrillLessonKey('l-801')?.key, 'hsk79-141');
  assert.equal(normalizeSkillDrillLessonKey('l-920')?.key, 'hsk79-180');
  assert.equal(normalizeSkillDrillLessonKey('l-960')?.key, 'hsk79-180');
});

test('2. HSK 3 Reorder Integrity: 20/20 lessons x2 shuffled items match answer and have 0 numbered Pinyin', async () => {
  const hsk3Lessons = ALL_180_LESSONS.filter((l) => l.level === 3);
  for (const lesson of hsk3Lessons) {
    const drill = await loadSkillDrillForLesson(lesson);
    assert.equal(drill.type, 'sentence_reorder');
    assert.equal(drill.items.length, 2, `HSK 3 ${lesson.stringId} must have 2 reorder items`);

    for (const item of drill.items) {
      assert.equal(NUMBERED_PINYIN_RE.test(item.pinyin), false, `Numbered pinyin in ${item.id}`);
      assert.notEqual(
        stripDecorations(item.segments.join('')),
        stripDecorations(item.answer),
        `Initial segments in ${item.id} must be shuffled (not in final order)`
      );
      const sortedSegChars = Array.from(stripDecorations(item.segments.join(''))).sort().join('');
      const sortedAnsChars = Array.from(stripDecorations(item.answer)).sort().join('');
      assert.equal(sortedSegChars, sortedAnsChars, `Segment characters mismatch in ${item.id}`);

      const checkWrong = evaluateSentenceReorder(item.segments, item.answer);
      assert.equal(checkWrong.isCorrect, false);

      const checkRight = evaluateSentenceReorder([stripDecorations(item.answer)], item.answer);
      assert.equal(checkRight.isCorrect, true);
    }
  }
});

test('3. HSK 4 Image Manifest Guard: 20/20 local images exist on disk & match manifest with 0 hotlinks', async () => {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'docs/HSK_IMAGE_ASSETS_MANIFEST.json'), 'utf8')
  );
  const manifestPaths = new Set(manifest.assets.map((a) => a.path));
  const hsk4Lessons = ALL_180_LESSONS.filter((l) => l.level === 4);

  for (const lesson of hsk4Lessons) {
    const drill = await loadSkillDrillForLesson(lesson);
    assert.equal(drill.type, 'picture_sentence');
    assert.equal(/^https?:\/\//i.test(drill.imageUrl), false, `External hotlink forbidden: ${drill.imageUrl}`);
    assert.ok(drill.imageUrl.startsWith('/images/hsk/'), `Must use /images/hsk/: ${drill.imageUrl}`);
    assert.equal(manifestPaths.has(drill.imageUrl), true, `Missing from manifest: ${drill.imageUrl}`);
    assert.equal(
      fs.existsSync(path.join(ROOT, 'public', drill.imageUrl.replace(/^\/+/, ''))),
      true,
      `Image file missing on disk: ${drill.imageUrl}`
    );
    assert.ok(drill.minChars >= 8);
    assert.ok(drill.sampleSentence.includes(drill.requiredKeyword), `Sample missing keyword on ${lesson.stringId}`);
    assert.equal(NUMBERED_PINYIN_RE.test(drill.samplePinyin), false);
  }
});

test('4. HSK 5 Keyword & CJK Counter: 20/20 essays use 5 lesson keywords & countCjkCharacters strips punctuation/ASCII', async () => {
  assert.equal(countCjkCharacters('你好，world! 123 中国。'), 4);
  assert.equal(countCjkCharacters('   .,?! ABC '), 0);

  const hsk5Lessons = ALL_180_LESSONS.filter((l) => l.level === 5);
  for (const lesson of hsk5Lessons) {
    const drill = await loadSkillDrillForLesson(lesson);
    assert.equal(drill.type, 'short_essay_80');
    assert.equal(drill.keywords.length, 5, `HSK 5 ${lesson.stringId} must have 5 keywords`);
    assert.equal(drill.outlinePoints.length, 3, `HSK 5 ${lesson.stringId} must have 3 outlinePoints`);
    const cjkCount = countCjkCharacters(drill.modelAnswerHanzi);
    assert.ok(cjkCount >= 65 && cjkCount <= 110, `Model essay CJK count ${cjkCount} out of range on ${lesson.stringId}`);

    for (const kw of drill.keywords) {
      assert.ok(drill.modelAnswerHanzi.includes(kw), `Model essay missing keyword "${kw}" on ${lesson.stringId}`);
    }

    const evalModel = evaluateWritingDrillLocal({
      text: drill.modelAnswerHanzi,
      keywords: drill.keywords,
      minChars: 50,
      targetChars: 80,
    });
    assert.equal(evalModel.passed, true);
    assert.equal(evalModel.keywordScorePct, 100);
  }
});

test('5. HSK 6 Faulty Sentence A/B/C/D Distribution & 2-Phase Summary Structure', async () => {
  const dist = { 0: 0, 1: 0, 2: 0, 3: 0 };
  const hsk6Lessons = ALL_180_LESSONS.filter((l) => l.level === 6);

  for (const lesson of hsk6Lessons) {
    const drill = await loadSkillDrillForLesson(lesson);
    assert.equal(drill.type, 'faulty_sentence_and_summary');
    assert.equal(drill.faultySentence.options.length, 4);
    assert.ok([0, 1, 2, 3].includes(drill.faultySentence.correctIndex));
    dist[drill.faultySentence.correctIndex] += 1;

    const srcCount = countCjkCharacters(drill.summaryDrill.sourcePassageZh);
    const modelCount = countCjkCharacters(drill.summaryDrill.modelSummaryZh);
    assert.ok(srcCount >= 220, `HSK 6 passage too short (${srcCount}) on ${lesson.stringId}`);
    assert.ok(modelCount >= 85 && modelCount <= 160, `HSK 6 model summary (${modelCount}) on ${lesson.stringId}`);
    assert.equal(drill.summaryDrill.readTimeSec, 120);
    assert.equal(drill.summaryDrill.keyPoints.length, 4);
  }

  assert.deepEqual(dist, { 0: 5, 1: 5, 2: 5, 3: 5 }, 'HSK 6 faulty sentence answers must be evenly distributed (5 each)');
});

test('6. HSK 7-9 Speaking Drills (60/60), Auth Bearer Forwarding & Graceful 401/503 Fallback + User Isolation', async () => {
  const hsk79Lessons = ALL_180_LESSONS.filter((l) => l.level >= 7);
  assert.equal(hsk79Lessons.length, 60);

  for (const lesson of hsk79Lessons) {
    const drill = await loadSkillDrillForLesson(lesson);
    assert.equal(drill.type, 'academic_speaking');
    assert.equal(drill.structurePrompts.length, 3);
    assert.ok(drill.targetKeywords.length >= 3);
    for (const kw of drill.targetKeywords) {
      assert.ok(
        drill.sampleTranscriptHanzi.includes(kw),
        `Speaking transcript missing keyword "${kw}" on ${lesson.stringId}`
      );
    }
  }

  // Verify Bearer token forwarding on success
  let capturedAuth = '';
  let capturedBody = null;
  const okFetch = async (_url, opts) => {
    capturedAuth = opts.headers.Authorization;
    capturedBody = JSON.parse(opts.body);
    return {
      ok: true,
      status: 200,
      json: async () => ({
        result: { overallScore: 88, overallFeedback: 'Phát âm rõ ràng <script>alert(1)</script> và lập luận chặt chẽ.' },
      }),
    };
  };
  const spkOk = await requestAcademicSpeakingEvaluation({
    targetHanzi: '数字经济赋能产业转型',
    spokenTranscript: '数字经济正在赋能传统产业转型并突破信息瓶颈。',
    keywords: ['赋能', '转型', '瓶颈'],
    accessToken: 'jwt-test-token-123',
    fetchImpl: okFetch,
  });
  assert.equal(capturedAuth, 'Bearer jwt-test-token-123');
  assert.equal(capturedBody.hskLevel, 'HSK 7-9');
  assert.equal(spkOk.mode, 'ai_pronunciation');
  assert.equal(spkOk.score, 88);
  assert.equal(spkOk.feedbackText.includes('<script>'), false);

  // Verify graceful fallback on 401 and 503 for both writing coach & speaking evaluator
  const err401Fetch = async () => ({ ok: false, status: 401, json: async () => ({ error: 'Unauthorized' }) });
  const err503Fetch = async () => ({ ok: false, status: 503, json: async () => ({ error: 'AI Busy' }) });

  const w401 = await requestWritingCoachFeedback({
    text: '为了保持身体健康，她每天坚持跑步。',
    keywords: ['坚持'],
    minChars: 8,
    accessToken: 'expired-token',
    fetchImpl: err401Fetch,
  });
  assert.equal(w401.ok, true);
  assert.equal(w401.mode, 'local_fallback');

  const s503 = await requestAcademicSpeakingEvaluation({
    targetHanzi: '赋能转型',
    spokenTranscript: '数字经济赋能传统企业转型升级。',
    keywords: ['赋能', '转型'],
    accessToken: 'valid-token',
    fetchImpl: err503Fetch,
  });
  assert.equal(s503.ok, true);
  assert.equal(s503.mode, 'local_fallback');

  // Verify per-user progress isolation
  const memMap = new Map();
  const mockStorage = {
    getItem: (k) => (memMap.has(k) ? memMap.get(k) : null),
    setItem: (k, v) => memMap.set(k, String(v)),
  };
  assert.notEqual(getSkillDrillStorageKey('user-a'), getSkillDrillStorageKey('user-b'));
  saveCompletedSkillDrill('user-a', 'l-301', mockStorage);
  assert.deepEqual(readCompletedSkillDrills('user-a', mockStorage), ['l-301']);
  assert.deepEqual(readCompletedSkillDrills('user-b', mockStorage), []);
});

test('7. Zero XSS sanitization & Lazy chunk isolation in LessonPage.jsx', () => {
  const sanitized = sanitizeAiFeedbackText('Chào <script>alert(1)</script> <b>bạn</b> javascript:void(0)');
  assert.equal(sanitized.includes('<script>'), false);
  assert.equal(sanitized.includes('<b>'), false);
  assert.equal(/javascript:/i.test(sanitized), false);

  const panelSrc = fs.readFileSync(
    path.join(ROOT, 'src/components/lesson/LessonSkillDrillPanel.jsx'),
    'utf8'
  );
  assert.equal(/dangerouslySetInnerHTML/.test(panelSrc), false);

  const lessonPageSrc = fs.readFileSync(path.join(ROOT, 'src/pages/LessonPage.jsx'), 'utf8');
  assert.match(lessonPageSrc, /React\.lazy\(\s*\(\)\s*=>\s*import\(['"]\.\.\/components\/lesson\/LessonSkillDrillPanel\.jsx['"]\)/);
  assert.equal(/hsk34Drills|hsk56Drills|hsk79SpeakingDrills/.test(lessonPageSrc), false);
});
