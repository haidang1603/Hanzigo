import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  getUserMistakeEntries,
  recordMistakeEntry,
  syncMistakeNotebookFromAttempt,
  markMistakeResolved,
  buildMistakeReviewExam,
  purgeAllMistakeNotebooksFromStorage,
} from '../src/services/mistakeNotebookService.js';
import {
  EXAM_SYSTEMS,
  EXAM_MODES,
  assembleDualSystemExam,
  gradeSubjectiveSubmission,
} from '../src/data/hskExamBlueprints.js';
import { ensureAllFullStandardExamsLoaded } from '../src/data/hsk30/index.js';
import { scorePronunciationWithAi } from '../src/services/aiPronunciationService.js';
import { lookupChineseTokenLocal, segmentChineseForLookup } from '../src/utils/localVocabLookup.js';
import { countChineseCharacters, evaluateHskWriting } from '../src/services/writingEvaluationService.ts';
import { evaluateTranslationSubmission, evaluateTranslationWithAi } from '../src/services/translationStudioService.ts';
import { evaluateDictationDiff } from '../src/services/listeningStudioService.ts';

function createMemoryStorage() {
  const store = new Map();
  return {
    get length() {
      return store.size;
    },
    key(idx) {
      return Array.from(store.keys())[idx] ?? null;
    },
    getItem(k) {
      return store.has(k) ? store.get(k) : null;
    },
    setItem(k, v) {
      store.set(String(k), String(v));
    },
    removeItem(k) {
      store.delete(String(k));
    },
    clear() {
      store.clear();
    },
  };
}

if (typeof globalThis.localStorage === 'undefined') {
  globalThis.localStorage = createMemoryStorage();
}

test('1. Mistake Notebook Lifecycle: user isolation, review generation & auto-resolve on correct retry', () => {
  purgeAllMistakeNotebooksFromStorage();
  const userA = { id: 'user-a-001' };
  const userB = { id: 'user-b-002' };

  const q1 = {
    id: 'q-mist-1',
    part_type: 'reading',
    question_type: 'multiple_choice',
    prompt: '他在图书馆看书。',
    options: [{ text: 'A. Đọc sách' }, { text: 'B. Ngủ' }, { text: 'C. Nấu ăn' }],
    correct_option_index: 0,
    explanation: '看书 là đọc sách.',
    points: 10,
  };
  const q2 = {
    id: 'q-mist-2',
    part_type: 'listening',
    question_type: 'multiple_choice',
    prompt: '听对话选答案',
    options: [{ text: 'A. 10点' }, { text: 'B. 12点' }, { text: 'C. 8点' }],
    correct_option_index: 1,
    points: 10,
  };

  recordMistakeEntry({ user: userA, question: q1, userAnswer: 1, level: 'HSK 2', mode: 'practice' });
  recordMistakeEntry({ user: userA, question: q2, userAnswer: 0, level: 'HSK 2', mode: 'simulation' });

  // Strict user isolation
  assert.equal(getUserMistakeEntries(userA).length, 2);
  assert.equal(getUserMistakeEntries(userB).length, 0);

  // Build focused review exam for User A
  const reviewExam = buildMistakeReviewExam(userA);
  assert.ok(reviewExam);
  assert.equal(reviewExam.isMistakeReview, true);
  assert.equal(reviewExam.questions.length, 2);
  assert.equal(getUserMistakeEntries(userB).length, 0);

  // Submitting correct answer for q1 in review session automatically resolves q1
  const syncRes = syncMistakeNotebookFromAttempt({
    user: userA,
    exam: reviewExam,
    attempt: {
      examId: reviewExam.id,
      examLevel: 'HSK 2',
      detailedResults: [
        { questionId: 'q-mist-1', partType: 'reading', isCorrect: true },
        { questionId: 'q-mist-2', partType: 'listening', isCorrect: false, prompt: q2.prompt, options: q2.options, correctIndex: 1 },
      ],
    },
  });
  assert.equal(syncRes.resolvedCount, 1);
  assert.equal(syncRes.remainingCount, 1);
  assert.equal(getUserMistakeEntries(userA)[0].questionId, 'q-mist-2');

  // Explicit resolution in Learning Mode removes q2 cleanly
  assert.equal(markMistakeResolved({ user: userA, questionId: 'q-mist-2' }), true);
  assert.equal(getUserMistakeEntries(userA).length, 0);

  // Logout cleanup purges all mistake notebooks
  recordMistakeEntry({ user: userB, question: q1, userAnswer: 2, level: 'HSK 1' });
  assert.equal(getUserMistakeEntries(userB).length, 1);
  purgeAllMistakeNotebooksFromStorage();
  assert.equal(getUserMistakeEntries(userB).length, 0);
});

test('2. 5-Skill Filter & Empty Guard: filters all 5 skills cleanly and handles unsupported combos safely', async () => {
  await ensureAllFullStandardExamsLoaded();

  for (const sk of ['listening', 'reading', 'writing']) {
    const hsk2Exam = assembleDualSystemExam({
      examSystem: EXAM_SYSTEMS.HSK_2_0,
      level: 'HSK 3',
      mode: EXAM_MODES.BY_SKILL,
      skill: sk,
    });
    assert.ok(hsk2Exam.questions.length > 0, `HSK 2.0 Level 3 skill ${sk} must have questions`);
    assert.ok(
      hsk2Exam.questions.every((q) => (q.skill || q.part_type) === sk),
      `HSK 2.0 skill ${sk} returned mismatched skill questions`
    );
  }

  for (const sk of ['listening', 'reading', 'writing', 'translation', 'speaking']) {
    const hsk79Exam = assembleDualSystemExam({
      examSystem: EXAM_SYSTEMS.HSK_3_0,
      level: 'HSK 7-9',
      mode: EXAM_MODES.BY_SKILL,
      skill: sk,
    });
    assert.ok(hsk79Exam.questions.length > 0, `HSK 3.0 Level 7-9 skill ${sk} must have questions`);
    assert.ok(
      hsk79Exam.questions.every((q) => (q.skill || q.part_type) === sk),
      `HSK 3.0 skill ${sk} returned mismatched skill questions`
    );
  }

  // Unsupported combination: HSK 1 + translation -> safe empty questions + emptyReasonVi (no fallback bleed!)
  const emptyCombo = assembleDualSystemExam({
    examSystem: EXAM_SYSTEMS.HSK_2_0,
    level: 'HSK 1',
    mode: EXAM_MODES.BY_SKILL,
    skill: 'translation',
  });
  assert.equal(emptyCombo.questions.length, 0);
  assert.ok(emptyCombo.bankCoverage?.emptyReasonVi?.length > 10);
});

test('3. Auth & Offline Fallback Guard: /api/ai/grade and /api/ai/pronunciation handle 200, 401 & network errors smoothly', async () => {
  // 3a. Successful backend AI response for Translation
  const okRes = await gradeSubjectiveSubmission({
    question: { id: 'q-tr-1', skill: 'translation', questionType: 'translation', prompt: '你好世界', writing_criteria: ['你好'] },
    userAnswer: 'Xin chào thế giới',
    level: 'HSK 7-9',
    fetchFn: async (url, init) => {
      assert.equal(url, '/api/ai/grade');
      assert.equal(JSON.parse(init.body).type, 'translation');
      return {
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          result: { overall_score: 91, detailed_feedback_vi: 'Dịch sát nghĩa.' },
        }),
      };
    },
  });
  assert.equal(okRes.overallScore, 91);
  assert.equal(okRes.gradingSource, 'ai_grade');
  assert.equal(okRes.authRequired, false);

  // 3b. 401 unauthorized falls back cleanly with authRequired=true & friendly fallbackNotice
  const unauthRes = await gradeSubjectiveSubmission({
    question: { id: 'q-wr-1', skill: 'writing', questionType: 'essay', prompt: '写短文', min_words: 10 },
    userAnswer: '今天天气很好，我去公园散步。',
    level: 'HSK 5',
    fetchFn: async () => ({ ok: false, status: 401, json: async () => ({ error: 'Unauthorized' }) }),
  });
  assert.equal(unauthRes.authRequired, true);
  assert.ok(unauthRes.fallbackNotice.length > 10);
  assert.ok(Number.isFinite(unauthRes.overallScore));

  // 3c. Speaking /api/ai/pronunciation 401 graceful fallback
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: false, status: 401, json: async () => ({ error: 'Unauthorized' }) });
  try {
    const speakRes = await scorePronunciationWithAi({
      targetHanzi: '你好',
      targetPinyin: 'nǐ hǎo',
      spokenTranscript: '你好',
      audioDurationMs: 900,
    });
    assert.equal(speakRes.isAiEvaluated, false);
    assert.equal(speakRes.authRequired, true);
    assert.ok(speakRes.fallbackNotice.length > 10);
    assert.ok(speakRes.overall >= 60);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('4. Click-to-Lookup & Segmentation: segments compound HSK words and resolves local Pinyin & Vietnamese meaning', () => {
  const tokens = segmentChineseForLookup('我喜欢去图书馆学习。');
  const hanziWords = tokens.filter((t) => t.isHanzi).map((t) => t.text);
  assert.ok(hanziWords.includes('喜欢'), `Expected '喜欢' compound token, got ${hanziWords.join(', ')}`);
  assert.ok(hanziWords.includes('学习'), `Expected '学习' compound token, got ${hanziWords.join(', ')}`);

  const entry = lookupChineseTokenLocal('喜欢');
  assert.equal(entry.found, true);
  assert.match(entry.pinyin, /xǐhuan|xǐ huan/i);
  assert.ok(entry.meaning.length > 0);
});

test('5. Zero Dead UI, Mock Data & XSS across Skills & Practice studios', () => {
  const studioFiles = [
    'src/features/pronunciation-lab/ChinesePronunciationLab.tsx',
    'src/features/hsk30-translation/TranslationWorkbench.tsx',
    'src/features/writing-studio/HanziWritingStudio.tsx',
    'src/features/hskk-exam/HskkSpeakingSimulator.tsx',
    'src/features/listening-studio/ChineseListeningStudio.tsx',
    'src/components/lesson/LessonSkillDrillPanel.jsx',
    'src/pages/PracticePage.jsx',
    'src/pages/PronunciationPage.jsx',
  ];

  for (const relPath of studioFiles) {
    const absPath = path.resolve(process.cwd(), relPath);
    const content = fs.readFileSync(absPath, 'utf8');
    assert.equal(/dangerouslySetInnerHTML/.test(content), false, `${relPath} must not use dangerouslySetInnerHTML`);
    assert.equal(/Sắp ra mắt|Đang phát triển|Đang cập nhật/.test(content), false, `${relPath} must not show incomplete UI placeholder text`);
    assert.equal(/onClick=\{\s*\(\)\s*=>\s*\{\s*\}\s*\}/.test(content), false, `${relPath} must not have dead empty onClick handlers`);
  }

  const labContent = fs.readFileSync(
    path.resolve(process.cwd(), 'src/features/pronunciation-lab/ChinesePronunciationLab.tsx'),
    'utf8',
  );
  assert.equal(/handleSimulateAttempt|Thử chấm mẫu/.test(labContent), false, 'ChinesePronunciationLab must not expose mock simulation grading');
});

test('6. CJK Character Counter & Dictation Normalizer accuracy', () => {
  assert.equal(countChineseCharacters('今天天气很好，我去公园散步！ 123 abc'), 12);
  assert.equal(countChineseCharacters('  ... ，。！？ '), 0);

  const exactDiff = evaluateDictationDiff(
    '今天，天气很好！',
    { hanzi: '今天天气很好。', pinyin: 'jīn tiān tiān qì hěn hǎo' },
    'hanzi',
  );
  assert.equal(exactDiff.accuracy, 100);
  assert.equal(exactDiff.correctCount, exactDiff.totalExpected);

  const spacedDiff = evaluateDictationDiff(
    '我  喜欢 , 学习 中文 !',
    { hanzi: '我喜欢学习中文。', pinyin: 'wǒ xǐ huan xué xí zhōng wén' },
    'hanzi',
  );
  assert.equal(spacedDiff.accuracy, 100);

  const partialDiff = evaluateDictationDiff(
    '今天天气好',
    { hanzi: '今天天气很好。', pinyin: 'jīn tiān tiān qì hěn hǎo' },
    'hanzi',
  );
  assert.ok(partialDiff.accuracy < 100 && partialDiff.accuracy >= 70);
});

test('7. Translation & Writing AI Auth/503 Fallback and Zero XSS sanitization', async () => {
  const sampleDrill = {
    id: 'tr-test-1',
    direction: 'vi_to_zh',
    level: 'HSK 7-9',
    domain: 'Chính sách công',
    source_text: 'Chuyển đổi số thúc đẩy phát triển bền vững.',
    reference_translations: ['数字化转型推动可持续发展。'],
    required_keywords: [
      { word_or_pattern: '数字化', hint_vi: 'số hóa' },
      { word_or_pattern: '可持续发展', hint_vi: 'phát triển bền vững' },
    ],
    scoring_focus: ['Ngữ nghĩa chính xác', 'Thuật ngữ chuẩn'],
  };

  // 7a. Fallback when 401/503
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: false, status: 503, json: async () => ({ error: 'Service disabled' }) });
  try {
    const trFallback = await evaluateTranslationWithAi(sampleDrill, '数字化转型促进可持续发展。');
    assert.equal(trFallback.grading_source, 'local_fallback');
    assert.ok(trFallback.fallback_notice && trFallback.fallback_notice.length > 10);
    assert.ok(trFallback.overall_score > 0);
  } finally {
    globalThis.fetch = origFetch;
  }

  // 7b. Sanitize XSS payloads from AI Translation JSON
  globalThis.fetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      success: true,
      result: {
        overall_score: 88,
        detailed_feedback_vi: '<script>alert(1)</script>Rất tự nhiên.',
        corrected_version: '<img src=x onerror=alert(2)>数字化转型推动可持续发展。',
        superior_native_version: '<b>数字化转型赋能可持续发展。</b>',
      },
    }),
  });
  try {
    const trAi = await evaluateTranslationWithAi(sampleDrill, '数字化转型推动可持续发展。');
    assert.equal(trAi.grading_source, 'ai');
    assert.equal(/<script|<img|onerror|<b>/i.test(trAi.detailed_feedback_vi), false);
    assert.equal(/<script|<img|onerror|<b>/i.test(trAi.corrected_version), false);
    assert.equal(/<script|<img|onerror|<b>/i.test(trAi.superior_native_version), false);
  } finally {
    globalThis.fetch = origFetch;
  }

  // 7c. Writing evaluation local fallback on 503 + XSS stripping
  globalThis.fetch = async () => ({ ok: false, status: 503, json: async () => ({ error: 'Kill switch active' }) });
  try {
    const wrFallback = await evaluateHskWriting({
      user: { id: 'u-wr-1' },
      task: {
        id: 'wr-test-1',
        taskType: 'hsk5_keywords_essay',
        hskLevel: 5,
        title: 'Viết đoạn văn ngắn',
        instructionVi: 'Dùng các từ khóa để viết đoạn văn ngắn',
        promptText: '坚持、进步',
        mandatoryKeywords: ['坚持', '进步'],
        targetMinChars: 15,
        targetMaxChars: 100,
      },
      responseText: '每天坚持学习中文，我就会不断进步。',
      durationMs: 45000,
    });
    assert.equal(wrFallback.evaluationSource, 'deterministic_rubric');
    assert.ok(wrFallback.fallbackNotice && wrFallback.fallbackNotice.includes('503'));
  } finally {
    globalThis.fetch = origFetch;
  }

  const wrAiXss = await evaluateHskWriting({
    user: { id: 'u-wr-1' },
    task: {
      id: 'wr-test-2',
      taskType: 'hsk5_keywords_essay',
      hskLevel: 5,
      title: 'Viết đoạn văn',
      instructionVi: 'Viết đoạn văn',
      promptText: '坚持',
      mandatoryKeywords: ['坚持'],
      targetMinChars: 10,
      targetMaxChars: 100,
    },
    responseText: '我每天都坚持练习写汉字。',
    durationMs: 30000,
    aiRawResponse: {
      dimensions: {
        task_fulfillment: 22,
        grammar_accuracy: 23,
        vocabulary_richness: 22,
        coherence_cohesion: 23,
      },
      inline_corrections: [
        {
          original_span: '<b>我</b>',
          corrected_span: '<script>alert(1)</script>我每天',
          error_category: 'grammar_order',
          explanation_vi: '<i>Câu rõ ràng.</i>',
        },
      ],
      model_rewrites: {
        band_pass: '<svg onload=alert(1)>我每天坚持练习写汉字。',
        high_scoring_native: '<img src=x onerror=alert(2)>我始终坚持每日临摹汉字。',
      },
    },
  });
  assert.equal(wrAiXss.evaluationSource, 'ai_gateway');
  assert.equal(/<script|<svg|onload|<img|onerror|<i>|<b>/i.test(wrAiXss.model_rewrites.band_pass), false);
  assert.equal(/<script|<svg|onload|<img|onerror|<i>|<b>/i.test(wrAiXss.model_rewrites.high_scoring_native), false);
  assert.equal(/<script|<svg|onload|<img|onerror|<i>|<b>/i.test(wrAiXss.inline_corrections[0].explanation_vi), false);

  // 7d. Local baseline still works cleanly
  const localEval = evaluateTranslationSubmission(sampleDrill, '数字化转型推动可持续发展。');
  assert.equal(localEval.grading_source, 'local_fallback');
});

test('8. User-Scoped Persistence, Lifecycle Cleanup & Listening Mistake Sync', () => {
  const pronouncePage = fs.readFileSync(path.resolve(process.cwd(), 'src/pages/PronunciationPage.jsx'), 'utf8');
  assert.match(pronouncePage, /getUserStorageKey\(STORAGE_CUSTOM_PRONOUNCE,\s*user\)/);
  assert.match(pronouncePage, /getUserStorageKey\('hanzigo_pronounce_scores',\s*user\)/);

  const hsk6Sim = fs.readFileSync(
    path.resolve(process.cwd(), 'src/features/hsk-exam/renderers/hsk6/Hsk6TwoPhaseSummarySimulator.tsx'),
    'utf8',
  );
  assert.match(hsk6Sim, /safeUserSuffix/);
  assert.match(hsk6Sim, /userId\?\s*:\s*string\s*\|\s*null/);

  const listeningStudio = fs.readFileSync(
    path.resolve(process.cwd(), 'src/features/listening-studio/ChineseListeningStudio.tsx'),
    'utf8',
  );
  assert.match(listeningStudio, /recordMistakeEntry/);

  const practicePage = fs.readFileSync(path.resolve(process.cwd(), 'src/pages/PracticePage.jsx'), 'utf8');
  assert.match(practicePage, /recordMistakeEntry/);

  const audioPlayer = fs.readFileSync(
    path.resolve(process.cwd(), 'src/features/listening-studio/usePrecisionAudioPlayer.ts'),
    'utf8',
  );
  assert.match(audioPlayer, /0\.75/);
  assert.match(audioPlayer, /cancelAnimationFrame/);
  assert.match(audioPlayer, /stopSpeech/);

  const hskkSim = fs.readFileSync(path.resolve(process.cwd(), 'src/features/hskk-exam/HskkSpeakingSimulator.tsx'), 'utf8');
  assert.match(hskkSim, /stopHardwareAndTimers/);
  assert.match(hskkSim, /micNotice/);
});

test('9. CBT exam_mode lock & dual-system blueprint integrity remain untouched', () => {
  const takingView = fs.readFileSync(path.resolve(process.cwd(), 'src/components/hsk/HskExamTakingView.jsx'), 'utf8');
  assert.match(takingView, /setActiveExamSession/);

  const examSessionHook = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/hsk/hooks/useHskExamSession.js'),
    'utf8',
  );
  assert.match(examSessionHook, /createSectionLockState/);
  assert.match(examSessionHook, /PRACTICE_MODES/);

  const examResult = assembleDualSystemExam({
    examSystem: EXAM_SYSTEMS.HSK_2_0,
    level: 4,
    mode: EXAM_MODES.FULL_EXAM,
    seed: 101,
  });
  assert.equal(examResult.mode, EXAM_MODES.FULL_EXAM);
  assert.ok(examResult.questions.length > 0);
});
