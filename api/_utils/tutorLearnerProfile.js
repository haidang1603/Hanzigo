/**
 * =========================================================================
 * HANZIGO — TIÊM HỒ SƠ HỌC TẬP CÁ NHÂN HÓA TỪ SERVER (`<learner_profile>`)
 * =========================================================================
 * Tổng hợp hồ sơ học tập ẩn danh siêu gọn (<= 200 tokens) đọc trực tiếp trên
 * server bằng `authUser.id` (timeout <= 1.5s, fail-silent về mặc định).
 * TUYỆT ĐỐI ZERO PII: không đưa email, phone, user_id hay tên thật vào prompt.
 */

import { estimateTokenCount } from './tutorCurriculumGrounding.js';

export const MAX_LEARNER_PROFILE_TOKENS = 200;
export const LEARNER_PROFILE_TIMEOUT_MS = 1500;

const SKILL_NAME_VI = {
  listening: 'Nghe',
  reading: 'Đọc',
  writing: 'Viết',
  translation: 'Dịch',
  speaking: 'Nói',
};

function scrubPii(text) {
  return String(text || '')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[redacted]')
    .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b/gi, '[redacted]')
    .replace(/(?:\+?84|0)\d{8,10}\b/g, '[redacted]');
}

function normalizeLevelString(rawLevel, fallback = 'HSK 1') {
  const m = String(rawLevel || '').match(/HSK\s*(7\s*[-–]\s*9|[1-9])/i);
  if (!m) return fallback;
  const normalized = m[1].replace(/\s+/g, '');
  if (/^[789]$/.test(normalized)) return `HSK ${normalized}`;
  return `HSK ${normalized}`;
}

function extractWeakestSkillFromAttempts(attempts = []) {
  if (!Array.isArray(attempts) || attempts.length === 0) return null;

  const totals = {};
  for (const attempt of attempts.slice(0, 3)) {
    const breakdown = attempt?.section_scores || attempt?.skill_breakdown || attempt?.details?.skillBreakdown || null;
    if (breakdown && typeof breakdown === 'object') {
      for (const [skillKey, val] of Object.entries(breakdown)) {
        const pct = typeof val === 'number'
          ? val
          : typeof val?.percentage === 'number'
            ? val.percentage
            : (typeof val?.correct === 'number' && typeof val?.total === 'number' && val.total > 0)
              ? Math.round((val.correct / val.total) * 100)
              : null;
        if (pct !== null && Number.isFinite(pct)) {
          if (!totals[skillKey]) totals[skillKey] = { sum: 0, count: 0 };
          totals[skillKey].sum += Math.max(0, Math.min(100, pct));
          totals[skillKey].count += 1;
        }
      }
    }
  }

  let weakest = null;
  for (const [skillKey, agg] of Object.entries(totals)) {
    if (agg.count <= 0) continue;
    const avgPct = Math.round(agg.sum / agg.count);
    if (!weakest || avgPct < weakest.pct) {
      weakest = {
        skill: skillKey,
        label: SKILL_NAME_VI[skillKey] || skillKey,
        pct: avgPct,
      };
    }
  }
  return weakest;
}

/**
 * Định dạng khối `<learner_profile>` ẩn danh (<= 200 tokens, 0 PII)
 */
export function formatLearnerProfileXml(summary) {
  const targetHskLevel = scrubPii(summary?.targetHskLevel || 'HSK 1');
  const examSystem = summary?.examSystem === 'hsk_3_0' ? 'HSK 3.0' : 'HSK 2.0';
  const weakestText = summary?.weakestSkill
    ? `${scrubPii(summary.weakestSkill.label)} ${summary.weakestSkill.pct}%`
    : 'Chưa có dữ liệu thi gần đây';
  const lapsedWords = Array.isArray(summary?.lapsedVocab)
    ? summary.lapsedVocab
        .slice(0, 5)
        .map((v) => `${scrubPii(v.simplified)}${v.pinyin ? `(${scrubPii(v.pinyin)})` : ''}`)
        .filter(Boolean)
    : [];
  const vocabLine = lapsedWords.length > 0 ? lapsedWords.join(', ') : 'Chưa ghi nhận từ hay quên';

  const lines = [
    '<learner_profile>',
    `- Cấp độ mục tiêu: ${targetHskLevel} (${examSystem})`,
    `- Kỹ năng yếu nhất (3 lần thi gần nhất): ${weakestText}`,
    `- Từ vựng hay quên (SRS): ${vocabLine}`,
    '- Chỉ thị: Điều chỉnh độ khó theo cấp mục tiêu và khéo léo lồng ghép từ hay quên vào ví dụ/hội thoại.',
    '</learner_profile>',
  ];

  let xml = lines.join('\n');
  if (estimateTokenCount(xml) > MAX_LEARNER_PROFILE_TOKENS) {
    const trimmedVocab = lapsedWords.slice(0, 3).join(', ') || 'Chưa có';
    xml = [
      '<learner_profile>',
      `- Mục tiêu: ${targetHskLevel} (${examSystem})`,
      `- Kỹ năng cần luyện: ${weakestText}`,
      `- Từ hay quên: ${trimmedVocab}`,
      '</learner_profile>',
    ].join('\n');
  }
  return xml;
}

/**
 * Đọc hồ sơ học tập trực tiếp từ server bằng `authUser.id` (timeout <= 1.5s, fail-silent)
 */
export async function buildServerLearnerProfile({
  userId,
  supabaseClient,
  fallbackHskLevel = 'HSK 1',
  timeoutMs = LEARNER_PROFILE_TIMEOUT_MS,
} = {}) {
  const defaultSummary = {
    targetHskLevel: normalizeLevelString(fallbackHskLevel, 'HSK 1'),
    examSystem: /7\s*[-–]\s*9|[789]/.test(String(fallbackHskLevel)) ? 'hsk_3_0' : 'hsk_2_0',
    weakestSkill: null,
    lapsedVocab: [],
    hasData: false,
  };

  if (!userId || !supabaseClient) {
    const profileXml = formatLearnerProfileXml(defaultSummary);
    return { ...defaultSummary, profileXml, tokenEstimate: estimateTokenCount(profileXml) };
  }

  const fetchTask = async () => {
    const [profileRes, attemptsRes, vocabRes] = await Promise.all([
      Promise.resolve(
        supabaseClient
          .from('profiles')
          .select('level')
          .eq('id', userId)
          .maybeSingle()
      ).catch(() => ({ data: null })),
      Promise.resolve(
        supabaseClient
          .from('hsk_attempts')
          .select('score, max_score, section_scores, exam_system, created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(3)
      ).catch(() => ({ data: [] })),
      Promise.resolve(
        supabaseClient
          .from('user_vocab_items')
          .select('simplified, pinyin, meaning_vi, lapses')
          .eq('user_id', userId)
          .gt('lapses', 0)
          .order('lapses', { ascending: false })
          .limit(5)
      ).catch(() => ({ data: [] })),
    ]);

    const profileRow = profileRes?.data || null;
    const attempts = Array.isArray(attemptsRes?.data) ? attemptsRes.data : [];
    const lapsedVocab = Array.isArray(vocabRes?.data) ? vocabRes.data.slice(0, 5) : [];

    const targetHskLevel = normalizeLevelString(profileRow?.level, defaultSummary.targetHskLevel);
    const examSystem =
      attempts[0]?.exam_system === 'hsk_3_0' || /7\s*[-–]\s*9|[789]/.test(targetHskLevel)
        ? 'hsk_3_0'
        : 'hsk_2_0';
    const weakestSkill = extractWeakestSkillFromAttempts(attempts);

    const summary = {
      targetHskLevel,
      examSystem,
      weakestSkill,
      lapsedVocab,
      hasData: Boolean(profileRow || attempts.length > 0 || lapsedVocab.length > 0),
    };
    const profileXml = formatLearnerProfileXml(summary);
    return {
      ...summary,
      profileXml,
      tokenEstimate: estimateTokenCount(profileXml),
    };
  };

  let timer = null;
  try {
    const timeoutPromise = new Promise((resolve) => {
      timer = setTimeout(() => {
        const profileXml = formatLearnerProfileXml(defaultSummary);
        resolve({ ...defaultSummary, profileXml, tokenEstimate: estimateTokenCount(profileXml), timedOut: true });
      }, timeoutMs);
    });
    return await Promise.race([fetchTask(), timeoutPromise]);
  } catch {
    const profileXml = formatLearnerProfileXml(defaultSummary);
    return { ...defaultSummary, profileXml, tokenEstimate: estimateTokenCount(profileXml) };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
