/**
 * =========================================================================
 * HANZIGO — LAZY LESSON SKILL DRILLS LOADER & EVALUATORS (HSK 3–9)
 * =========================================================================
 * Đợt P2: Gắn trực tiếp bài tập kỹ năng đặc thù chuẩn CTI vào LessonPage.jsx
 * - HSK 3 (l-301..l-320): sentence_reorder (连词成句 x2)
 * - HSK 4 (l-401..l-420): picture_sentence (看图写话)
 * - HSK 5 (l-501..l-520): short_essay_80 (80字短文)
 * - HSK 6 (l-601..l-620): faulty_sentence_and_summary (病句 + 缩写)
 * - HSK 7–9 (hsk79-121..180): academic_speaking (口语 học thuật)
 */

const SKILL_PACK_CACHE = new Map();
const SKILL_DRILL_STORAGE_PREFIX = 'hanzigo_lesson_skill_drills_v1_';

function loadSubPack(packGroup) {
  if (SKILL_PACK_CACHE.has(packGroup)) {
    return SKILL_PACK_CACHE.get(packGroup);
  }
  let promise;
  if (packGroup === 'hsk34') {
    promise = import('./drills/hsk34Drills.js');
  } else if (packGroup === 'hsk56') {
    promise = import('./drills/hsk56Drills.js');
  } else if (packGroup === 'hsk79') {
    promise = import('./drills/hsk79SpeakingDrills.js');
  } else {
    promise = Promise.resolve({});
  }
  const guarded = promise.catch((err) => {
    SKILL_PACK_CACHE.delete(packGroup);
    console.warn(`[LessonSkillDrills] Failed to load pack ${packGroup}:`, err?.message || err);
    return {};
  });
  SKILL_PACK_CACHE.set(packGroup, guarded);
  return guarded;
}

/**
 * Chuẩn hóa ID bài học (số 41..180, 'l-301'..'l-620', 'hsk79-121'..'hsk79-180', 'l-701'..'l-960')
 * về cặp { level, key, packGroup } tương ứng. Trả về null cho HSK 1–2.
 */
export function normalizeSkillDrillLessonKey(lessonOrId) {
  let rawId = '';
  let explicitLevel = 0;

  if (lessonOrId && typeof lessonOrId === 'object') {
    explicitLevel = Number(lessonOrId.level) || 0;
    rawId = String(lessonOrId.stringId || lessonOrId.canonicalId || lessonOrId.id || '').trim();
  } else {
    rawId = String(lessonOrId ?? '').trim();
  }

  if (!rawId) return null;

  // 1. Khớp mẫu HSK 3–6: l-301..l-620
  const l36Match = rawId.match(/^l-([3-6])(\d{2})$/i);
  if (l36Match) {
    const level = Number(l36Match[1]);
    return {
      level,
      key: `l-${level}${l36Match[2]}`,
      packGroup: level <= 4 ? 'hsk34' : 'hsk56',
    };
  }

  // 2. Khớp mẫu chuẩn HSK 7–9: hsk79-121..hsk79-180
  const hsk79Match = rawId.match(/^hsk79-(\d{3})$/i);
  if (hsk79Match) {
    const num = Number(hsk79Match[1]);
    if (num >= 121 && num <= 180) {
      const level = explicitLevel || (num <= 140 ? 7 : num <= 160 ? 8 : 9);
      return { level, key: `hsk79-${num}`, packGroup: 'hsk79' };
    }
  }

  // 3. Khớp alias HSK 7–9: l-701..l-720, l-801..l-820, l-901..l-920, l-941..l-960
  const l79Match = rawId.match(/^l-([7-9])(\d{2})$/i);
  if (l79Match) {
    const lvl = Number(l79Match[1]);
    const offset = Number(l79Match[2]);
    let indexInStage = offset;
    if (lvl === 9 && offset >= 41 && offset <= 60) {
      indexInStage = offset - 40;
    }
    if (indexInStage >= 1 && indexInStage <= 20) {
      const numericLesson = 120 + (lvl - 7) * 20 + indexInStage;
      return { level: lvl, key: `hsk79-${numericLesson}`, packGroup: 'hsk79' };
    }
  }

  // 4. Khớp ID số thuần 41..180
  const numMatch = rawId.match(/^(\d{1,3})$/);
  if (numMatch) {
    const n = Number(numMatch[1]);
    if (n >= 41 && n <= 60) return { level: 3, key: `l-3${String(n - 40).padStart(2, '0')}`, packGroup: 'hsk34' };
    if (n >= 61 && n <= 80) return { level: 4, key: `l-4${String(n - 60).padStart(2, '0')}`, packGroup: 'hsk34' };
    if (n >= 81 && n <= 100) return { level: 5, key: `l-5${String(n - 80).padStart(2, '0')}`, packGroup: 'hsk56' };
    if (n >= 101 && n <= 120) return { level: 6, key: `l-6${String(n - 100).padStart(2, '0')}`, packGroup: 'hsk56' };
    if (n >= 121 && n <= 140) return { level: 7, key: `hsk79-${n}`, packGroup: 'hsk79' };
    if (n >= 141 && n <= 160) return { level: 8, key: `hsk79-${n}`, packGroup: 'hsk79' };
    if (n >= 161 && n <= 180) return { level: 9, key: `hsk79-${n}`, packGroup: 'hsk79' };
  }

  return null;
}

/**
 * Nạp động đúng gói bài tập kỹ năng cho bài học (lazy chunk theo cấp).
 */
export async function loadSkillDrillForLesson(lessonOrId) {
  const normalized = normalizeSkillDrillLessonKey(lessonOrId);
  if (!normalized) return null;

  const mod = await loadSubPack(normalized.packGroup);

  if (normalized.level === 3) {
    const items = mod.HSK3_REORDER_DRILLS?.[normalized.key] || null;
    if (!items) return null;
    return {
      type: 'sentence_reorder',
      level: 3,
      lessonKey: normalized.key,
      titleVi: 'Luyện sắp xếp câu chuẩn HSK 3 (连词成句)',
      items,
    };
  }

  if (normalized.level === 4) {
    const item = mod.HSK4_PICTURE_DRILLS?.[normalized.key] || null;
    if (!item) return null;
    return {
      type: 'picture_sentence',
      level: 4,
      lessonKey: normalized.key,
      titleVi: 'Đặt câu theo tranh chuẩn HSK 4 (看图写话)',
      ...item,
    };
  }

  if (normalized.level === 5) {
    const item = mod.HSK5_ESSAY_80_DRILLS?.[normalized.key] || null;
    if (!item) return null;
    return {
      type: 'short_essay_80',
      level: 5,
      lessonKey: normalized.key,
      titleVi: 'Viết đoạn văn ngắn ~80 chữ chuẩn HSK 5 (短文写作)',
      ...item,
    };
  }

  if (normalized.level === 6) {
    const item = mod.HSK6_DRILLS?.[normalized.key] || null;
    if (!item) return null;
    return {
      type: 'faulty_sentence_and_summary',
      level: 6,
      lessonKey: normalized.key,
      titleVi: 'Chẩn đoán câu bệnh (病句) & Tóm tắt 缩写 HSK 6',
      ...item,
    };
  }

  if (normalized.level >= 7) {
    const item = mod.HSK79_SPEAKING_DRILLS?.[normalized.key] || null;
    if (!item) return null;
    return {
      type: 'academic_speaking',
      level: normalized.level,
      lessonKey: normalized.key,
      titleVi: `Luyện nói học thuật chuẩn HSK ${normalized.level} (口语表达)`,
      ...item,
    };
  }

  return null;
}

/**
 * Đếm chính xác số lượng chữ Hán CJK (bỏ qua khoảng trắng, dấu câu, chữ Latinh/số).
 */
export function countCjkCharacters(text = '') {
  const matches = String(text || '').match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

/**
 * Chuẩn hóa chuỗi câu Hán để chấm điểm sắp xếp câu không phân biệt dấu câu/khoảng trắng.
 */
function stripSentenceDecorations(text = '') {
  return String(text || '')
    .replace(/[\s。？！，、；：“”"'‘’（）()《》【】.!?,;:\-—]/g, '')
    .trim();
}

export function evaluateSentenceReorder(selectedSegments = [], expectedAnswer = '') {
  const joined = stripSentenceDecorations(
    Array.isArray(selectedSegments) ? selectedSegments.join('') : String(selectedSegments || '')
  );
  const target = stripSentenceDecorations(expectedAnswer);
  return {
    isCorrect: Boolean(target && joined === target),
    userCompact: joined,
    expectedCompact: target,
  };
}

/**
 * Chấm cục bộ 0ms cho bài tập viết câu (HSK 4), 80 chữ (HSK 5) và 缩写 (HSK 6).
 */
export function evaluateWritingDrillLocal({
  text = '',
  keywords = [],
  minChars = 8,
  targetChars = 80,
} = {}) {
  const cleanText = String(text || '').trim();
  const cjkCount = countCjkCharacters(cleanText);
  const safeKeywords = (Array.isArray(keywords) ? keywords : []).filter(Boolean);
  const matchedKeywords = safeKeywords.filter((kw) => cleanText.includes(kw));
  const missingKeywords = safeKeywords.filter((kw) => !cleanText.includes(kw));
  const meetsMinLength = cjkCount >= Math.max(1, Number(minChars) || 1);
  const keywordScorePct =
    safeKeywords.length > 0 ? Math.round((matchedKeywords.length / safeKeywords.length) * 100) : 100;
  const passed = meetsMinLength && missingKeywords.length === 0;

  let feedbackVi = '';
  if (!meetsMinLength) {
    feedbackVi = `Bài viết hiện có ${cjkCount} chữ Hán, cần tối thiểu ${minChars} chữ để đạt yêu cầu.`;
  } else if (missingKeywords.length > 0) {
    feedbackVi = `Độ dài đạt (${cjkCount} chữ Hán), nhưng bạn vẫn còn thiếu từ khóa: ${missingKeywords.join(', ')}.`;
  } else if (targetChars >= 60 && cjkCount < targetChars * 0.75) {
    feedbackVi = `Bạn đã dùng đủ từ khóa! Hiện đạt ${cjkCount}/${targetChars} chữ — hãy bổ sung thêm 1 câu ví dụ để tròn ý hơn.`;
  } else {
    feedbackVi = `Xuất sắc! Bài viết đạt ${cjkCount} chữ Hán và lồng ghép đủ ${matchedKeywords.length}/${safeKeywords.length || 1} từ khóa trọng tâm.`;
  }

  return {
    cjkCount,
    matchedKeywords,
    missingKeywords,
    meetsMinLength,
    keywordScorePct,
    passed,
    feedbackVi,
  };
}

/**
 * Làm sạch chuỗi phản hồi từ AI trước khi lưu/hiển thị plain text (Zero XSS).
 */
export function sanitizeAiFeedbackText(rawText = '') {
  return String(rawText || '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/javascript:/gi, '')
    .trim();
}

/**
 * Gọi Lão Sư AI (tutorMode: 'writing_coach') kèm Bearer token,
 * tự rơi mượt về chấm & gợi ý cục bộ khi chưa đăng nhập (401) hoặc quá tải (503/offline).
 */
export async function requestWritingCoachFeedback({
  text = '',
  promptVi = '',
  keywords = [],
  hskLevel = 'HSK 5',
  minChars = 8,
  targetChars = 80,
  accessToken = '',
  fetchImpl = typeof fetch !== 'undefined' ? fetch : null,
} = {}) {
  const localEvaluation = evaluateWritingDrillLocal({
    text,
    keywords,
    minChars,
    targetChars,
  });

  if (!accessToken || !fetchImpl) {
    return {
      ok: true,
      mode: 'local_fallback',
      fallbackReason: !accessToken ? 'unauthenticated' : 'offline',
      feedbackText: `${localEvaluation.feedbackVi} (Đang dùng chế độ chấm tự động tại máy — đăng nhập để nhận góp ý sâu từ Lão Sư AI.)`,
      localEvaluation,
    };
  }

  const snippet = String(text || '').trim().slice(0, 320);
  const kwNote = keywords.length > 0 ? `Từ khóa: ${keywords.slice(0, 5).join(', ')}. ` : '';
  const question = `Chấm bài viết ${hskLevel} (${promptVi.slice(0, 80)}). ${kwNote}Bài làm: ${snippet}`.slice(0, 490);

  try {
    const res = await fetchImpl('/api/ai/tutor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        question,
        tutorMode: 'writing_coach',
        tutor_mode: 'writing_coach',
        learner_level: hskLevel,
        context_type: 'grammar',
      }),
    });

    if (!res.ok) {
      return {
        ok: true,
        mode: 'local_fallback',
        fallbackReason: res.status === 401 || res.status === 403 ? 'auth_required' : `http_${res.status}`,
        feedbackText: `${localEvaluation.feedbackVi} (Lão Sư AI tạm bận [${res.status}], hệ thống đã hoàn tất chấm kiểm tra từ khóa & số chữ cho bạn.)`,
        localEvaluation,
      };
    }

    const json = await res.json().catch(() => ({}));
    const rawFeedback =
      json?.answerMarkdown ||
      json?.data?.explanation ||
      json?.data?.direct_answer ||
      localEvaluation.feedbackVi;

    return {
      ok: true,
      mode: 'ai_coach',
      feedbackText: sanitizeAiFeedbackText(rawFeedback),
      localEvaluation,
    };
  } catch {
    return {
      ok: true,
      mode: 'local_fallback',
      fallbackReason: 'network_error',
      feedbackText: `${localEvaluation.feedbackVi} (Không thể kết nối AI lúc này, đã tự động chấm đạt chuẩn tại máy.)`,
      localEvaluation,
    };
  }
}

/**
 * Gọi AI chấm nói học thuật (/api/ai/pronunciation) kèm Bearer token,
 * fallback an toàn sang tự đánh giá khung 3 ý & khớp từ khóa nếu 401/503/offline.
 */
export async function requestAcademicSpeakingEvaluation({
  targetHanzi = '',
  targetPinyin = '',
  spokenTranscript = '',
  keywords = [],
  audioDurationMs = 0,
  hskLevel = 'HSK 7-9',
  accessToken = '',
  fetchImpl = typeof fetch !== 'undefined' ? fetch : null,
} = {}) {
  const localEval = evaluateWritingDrillLocal({
    text: spokenTranscript,
    keywords,
    minChars: 12,
    targetChars: 50,
  });

  const lengthBonus = Math.min(40, Math.round((localEval.cjkCount / 50) * 40));
  const kwBonus = Math.round((localEval.keywordScorePct / 100) * 60);
  const localScore = Math.max(20, Math.min(96, lengthBonus + kwBonus));

  if (!accessToken || !fetchImpl) {
    return {
      ok: true,
      mode: 'local_fallback',
      fallbackReason: !accessToken ? 'unauthenticated' : 'offline',
      score: localScore,
      matchedKeywords: localEval.matchedKeywords,
      missingKeywords: localEval.missingKeywords,
      feedbackText: `${localEval.feedbackVi} Điểm tự luyện theo độ phủ từ khóa & độ dài: ${localScore}/100. Hãy đối chiếu với khung 3 ý và bài mẫu.`,
    };
  }

  try {
    const res = await fetchImpl('/api/ai/pronunciation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        targetHanzi: String(targetHanzi || '').slice(0, 190),
        targetPinyin: String(targetPinyin || '').slice(0, 190),
        spokenTranscript: String(spokenTranscript || '').slice(0, 480),
        audioDurationMs: Math.max(0, Number(audioDurationMs) || 0),
        hskLevel,
      }),
    });

    if (!res.ok) {
      return {
        ok: true,
        mode: 'local_fallback',
        fallbackReason: res.status === 401 || res.status === 403 ? 'auth_required' : `http_${res.status}`,
        score: localScore,
        matchedKeywords: localEval.matchedKeywords,
        missingKeywords: localEval.missingKeywords,
        feedbackText: `${localEval.feedbackVi} (Máy chủ thẩm âm tạm bận [${res.status}], đã chấm tự động đạt ${localScore}/100.)`,
      };
    }

    const json = await res.json().catch(() => ({}));
    const aiResult = json?.result || {};
    const score = Number.isFinite(Number(aiResult.overallScore))
      ? Number(aiResult.overallScore)
      : localScore;
    const feedback = sanitizeAiFeedbackText(
      aiResult.overallFeedback ||
        aiResult.articulatoryAdvice ||
        aiResult.feedback ||
        localEval.feedbackVi
    );

    return {
      ok: true,
      mode: 'ai_pronunciation',
      score,
      matchedKeywords: localEval.matchedKeywords,
      missingKeywords: localEval.missingKeywords,
      feedbackText: feedback || localEval.feedbackVi,
    };
  } catch {
    return {
      ok: true,
      mode: 'local_fallback',
      fallbackReason: 'network_error',
      score: localScore,
      matchedKeywords: localEval.matchedKeywords,
      missingKeywords: localEval.missingKeywords,
      feedbackText: `${localEval.feedbackVi} (Chế độ tự luyện ngoại tuyến: đạt ${localScore}/100.)`,
    };
  }
}

export function getSkillDrillStorageKey(userId) {
  const safeId = String(userId || 'guest')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_');
  return `${SKILL_DRILL_STORAGE_PREFIX}${safeId || 'guest'}`;
}

export function readCompletedSkillDrills(userId, customStorage = null) {
  const storage =
    customStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
  if (!storage) return [];
  try {
    const raw = storage.getItem(getSkillDrillStorageKey(userId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCompletedSkillDrill(userId, lessonKey, customStorage = null) {
  const storage =
    customStorage || (typeof localStorage !== 'undefined' ? localStorage : null);
  const existing = readCompletedSkillDrills(userId, storage);
  const normalizedKey = String(lessonKey || '').trim();
  const next =
    normalizedKey && !existing.includes(normalizedKey)
      ? [...existing, normalizedKey]
      : existing;
  if (storage && normalizedKey) {
    try {
      storage.setItem(getSkillDrillStorageKey(userId), JSON.stringify(next));
    } catch {
      // Ignore storage quota error
    }
  }
  return next;
}
