// =========================================================================
// HANZIGO UNIFIED LESSON CONTENT SYNTHESIZER (HSK 1–9 · LESSONS 1–180)
// File: src/features/curriculum/lessonContentSynthesizer.js
// Synthesizes both:
// - Unified 180-lesson LessonPage detail (buildSynthesizedLessonDetail)
// - 9-step InteractiveLessonPlayer + 3-Tier Translation (synthesizeHsk79Lesson)
// =========================================================================

import {
  HSK_120_LESSONS,
  ALL_9_STAGE_CONFIGS,
  ALL_180_LESSONS,
} from './hsk120CurriculumData.js';
import {
  HSK_7_TO_9_LESSONS,
  HSK_79_60_LESSONS,
  HSK79_STAGE_CONFIGS,
  getHsk79LessonMetaById,
} from './hsk7to9CurriculumData.js';
import {
  HSK_7_TO_9_RAW_LEXICON,
  HSK_7_TO_9_GRAMMAR_AST_MAP,
  buildHsk7to9TranslationDrill,
} from './hsk7to9LexiconAndGrammarBank.js';
import { RAW_LEXICON_ENTRIES, resolveCuratedLexiconItem } from './hsk120LexiconBank.js';
import { resolveCuratedGrammarAST } from './hsk120GrammarAstBank.js';
import { HSK79_VOCAB_GLOSSARY } from './hsk79VocabGlossary.js';
import {
  MODULE_PASSAGE_TEMPLATES,
  getGrammarAstDetail,
} from './hsk79PassagesAndGrammar.js';
import {
  HSK_2_0_BLUEPRINTS,
  HSK_3_0_BLUEPRINTS,
} from '../../data/hskExamBlueprints.js';
import {
  getLoadedExpansionVocab,
  getVocabCatalogStats,
} from '../../data/vocab/vocabPackLoader.js';
import { getGrammarCatalogStats } from '../../data/grammar/grammarPackLoader.js';

export { ALL_9_STAGE_CONFIGS, ALL_180_LESSONS, HSK_7_TO_9_LESSONS, HSK_79_60_LESSONS, HSK_120_LESSONS };

const CURATED_CURRICULUM_CACHE = new Map();

/**
 * Nạp lười dữ liệu sư phạm gốc từ src/data/curriculum/hsk1..6Lessons.js theo cấp độ
 */
export async function loadCuratedCurriculumLesson(lessonId) {
  const lessonMeta = resolveLessonMeta(lessonId);
  const numericId = lessonMeta.numericId || lessonMeta.id;
  if (!numericId || numericId > 120) return null;

  const hskLevel = Math.max(1, Math.min(6, Math.ceil(numericId / 20)));
  if (!CURATED_CURRICULUM_CACHE.has(hskLevel)) {
    let loaded = [];
    try {
      if (hskLevel === 1) loaded = (await import('../../data/curriculum/hsk1Lessons.js')).HSK_1_LESSONS || [];
      else if (hskLevel === 2) loaded = (await import('../../data/curriculum/hsk2Lessons.js')).HSK_2_LESSONS || [];
      else if (hskLevel === 3) loaded = (await import('../../data/curriculum/hsk3Lessons.js')).HSK_3_LESSONS || [];
      else if (hskLevel === 4) loaded = (await import('../../data/curriculum/hsk4Lessons.js')).HSK_4_LESSONS || [];
      else if (hskLevel === 5) loaded = (await import('../../data/curriculum/hsk5Lessons.js')).HSK_5_LESSONS || [];
      else if (hskLevel === 6) loaded = (await import('../../data/curriculum/hsk6Lessons.js')).HSK_6_LESSONS || [];
    } catch {
      loaded = [];
    }
    CURATED_CURRICULUM_CACHE.set(hskLevel, loaded);
  }

  const list = CURATED_CURRICULUM_CACHE.get(hskLevel) || [];
  const localIdx = (numericId - 1) % 20;
  return (
    list.find(
      (item) =>
        item?.id === lessonMeta.canonicalId ||
        item?.id === lessonMeta.stringId ||
        Number(item?.lessonNumber) === localIdx + 1 ||
        Number(item?.lessonNumber) === numericId
    ) ||
    list[localIdx] ||
    null
  );
}

const HSK20_CUMULATIVE_VOCAB_TARGET = {
  1: 150,
  2: 300,
  3: 600,
  4: 1200,
  5: 2500,
  6: 5000,
};

const HSK30_CUMULATIVE_VOCAB_TARGET = {
  1: 500,
  2: 1272,
  3: 2245,
  4: 3245,
  5: 4316,
  6: 5456,
  7: 11092,
  8: 11092,
  9: 11092,
};

function parseNumericVocabLevel(rawLevel) {
  const s = String(rawLevel || '').toUpperCase();
  if (/7\s*[-–]\s*9/.test(s)) return 7;
  const m = s.match(/([1-9])/);
  return m ? Number(m[1]) : 1;
}

/**
 * Đối chiếu minh bạch tiến độ từ vựng & cấu trúc thi giữa HSK 2.0 và HSK 3.0 theo từng cấp
 */
export function computeStageHskComparison(level, vocabularyList = []) {
  const numLevel = Math.max(1, Math.min(9, Number(level) || 1));
  const safeList = Array.isArray(vocabularyList) ? vocabularyList : [];
  const grammarStats = getGrammarCatalogStats();
  const grammarCum = grammarStats.cumulativeByLevel?.[numLevel >= 7 ? 7 : numLevel];

  if (numLevel >= 7) {
    const bp79 = HSK_3_0_BLUEPRINTS['HSK 7-9'];
    return {
      level: numLevel,
      hsk20Target: null,
      hsk20Pct: null,
      hsk30Target: HSK30_CUMULATIVE_VOCAB_TARGET[numLevel],
      hsk30Pct: Math.min(
        100,
        Math.round((safeList.length / HSK30_CUMULATIVE_VOCAB_TARGET[numLevel]) * 100)
      ),
      hsk20Duration: null,
      hsk30Duration: bp79?.durationMinutes || 200,
      grammarCurrent: grammarCum?.current ?? 330,
      grammarTarget: grammarCum?.target ?? 572,
      grammarPct: grammarCum?.pct ?? 57.7,
      summaryLabel: `Chuẩn HSK 3.0 Cao cấp · 5 kỹ năng (${bp79?.durationMinutes || 200} phút) · Ngữ pháp: ${grammarCum?.current ?? 330}/${grammarCum?.target ?? 572} (${grammarCum?.pct ?? 57.7}%)`,
    };
  }

  const levelKey = `HSK ${numLevel}`;
  const bp20 = HSK_2_0_BLUEPRINTS[levelKey];
  const bp30 = HSK_3_0_BLUEPRINTS[levelKey];
  const catalogStats = getVocabCatalogStats(safeList);
  const cumCount = catalogStats.cumulativeByLevel?.[numLevel] ?? safeList.filter((w) => parseNumericVocabLevel(w?.level) <= numLevel).length;

  const hsk20Target = HSK20_CUMULATIVE_VOCAB_TARGET[numLevel];
  const hsk30Target = HSK30_CUMULATIVE_VOCAB_TARGET[numLevel];
  const hsk20Pct = Math.round((cumCount / hsk20Target) * 100);
  const hsk30Pct = Math.round((cumCount / hsk30Target) * 100);
  const hsk20Status =
    hsk20Pct >= 100
      ? `Đủ chuẩn HSK ${numLevel} (2.0: ${hsk20Target.toLocaleString()} từ)`
      : `Phủ ${hsk20Pct}% HSK ${numLevel} (2.0: ${hsk20Target.toLocaleString()} từ)`;
  const grammarStatus = grammarCum
    ? ` · Ngữ pháp 3.0: ${grammarCum.current}/${grammarCum.target} (${grammarCum.pct}%)`
    : '';

  return {
    level: numLevel,
    cumVocabCount: cumCount,
    hsk20Target,
    hsk20Pct,
    hsk30Target,
    hsk30Pct,
    hsk20Duration: bp20?.durationMinutes || null,
    hsk30Duration: bp30?.durationMinutes || null,
    grammarCurrent: grammarCum?.current || 0,
    grammarTarget: grammarCum?.target || 0,
    grammarPct: grammarCum?.pct || 0,
    summaryLabel: `${hsk20Status} · Phủ ${hsk30Pct}% HSK ${numLevel} (3.0: ${hsk30Target.toLocaleString()} từ)${grammarStatus}`,
  };
}

const VOCAB_GLOSSARY = HSK79_VOCAB_GLOSSARY;

/**
 * Tra cứu từ vựng hợp nhất cho cả 180 bài học (HSK 1 - HSK 9)
 */
export function resolveUnifiedLexiconItem(word, lessonMeta, orderIndex = 1) {
  const rawAdvanced = HSK_7_TO_9_RAW_LEXICON[word];
  if (rawAdvanced) {
    const [
      pinyin = '',
      hanViet = '',
      pos = 'Từ vựng',
      meaningVi = '',
      radical = `Bộ ${word[0] || '汉字'}`,
    ] = String(rawAdvanced).split('|');
    const shortMeaning = meaningVi.split(',')[0]?.trim() || meaningVi;
    return {
      order: orderIndex,
      simplified: word,
      traditional: word,
      pinyin,
      hanViet,
      pos,
      meaningVi,
      radical,
      strokeCount: word.length * 9,
      mnemonicVi: `Thuật ngữ / Thành ngữ HSK ${lessonMeta.level} “${word}” (${hanViet} — ${meaningVi}), trọng tâm của Bài #${lessonMeta.id} 《${lessonMeta.zh}》.`,
      exampleZh: `在探讨《${lessonMeta.zh}》这一议题时，恰当运用“${word}”能够显著提升论述的严谨性与学术深度。`,
      examplePinyin: `Zài tàntǎo “${lessonMeta.pinyin}” zhè yī yìtí shí, qiàdàng yùnyòng “${pinyin}” nénggòu xiǎnzhù tíshēng lùnshù de yánjǐnxìng yǔ xuéshù shēndù.`,
      exampleVi: `Khi bàn luận về chủ đề “${lessonMeta.vi}”, vận dụng chuẩn xác từ “${word}” (${shortMeaning}) giúp nâng cao rõ rệt tính chặt chẽ và chiều sâu học thuật.`,
    };
  }
  return resolveCuratedLexiconItem(word, lessonMeta, orderIndex);
}

/**
 * Tra cứu cấu trúc Ngữ pháp AST hợp nhất cho cả 180 bài học (HSK 1 - HSK 9)
 */
export function resolveUnifiedGrammarAST(lessonMeta) {
  const advGrammar = HSK_7_TO_9_GRAMMAR_AST_MAP[lessonMeta.grammarCode];
  if (advGrammar) {
    return {
      code: lessonMeta.grammarCode,
      titleVi: lessonMeta.vi,
      patternDisplay: advGrammar.patternDisplay,
      hskLevel: lessonMeta.level,
      category: advGrammar.category,
      formulaTokens: advGrammar.formulaTokens,
      explanationVi: advGrammar.explanationVi,
      commonMistakes: [
        {
          wrong_zh: advGrammar.wrong_zh,
          right_zh: advGrammar.right_zh,
          pinyin: advGrammar.pinyin,
          meaning_vi: advGrammar.meaning_vi,
          reason_vi: advGrammar.reason_vi,
        },
      ],
    };
  }
  return resolveCuratedGrammarAST(lessonMeta);
}

/**
 * Xây dựng dàn ý Luận văn học thuật / Biểu đồ số liệu cho các bài HSK 7 - 9
 */
function buildAdvancedEssayBlueprint(lessonMeta, vocabularyList) {
  if (lessonMeta.level < 7) return null;

  const isChartEssay = lessonMeta.level === 8;
  const targetChars = lessonMeta.level === 7 ? 350 : lessonMeta.level === 8 ? 450 : 600;

  return {
    essayType: isChartEssay
      ? 'Phân tích Biểu đồ Số liệu & Quy nhân (图表作文)'
      : 'Luận văn Nghị luận Học thuật Biện chứng (深度议论文)',
    titleZh: `论《${lessonMeta.zh}》的现实意义与未来趋势`,
    targetCharCount: targetChars,
    discourseMarkers: [
      '诚然 (Đành rằng)',
      '与其说……毋宁说…… (Thay vì nói... chi bằng nói...)',
      '究其原因，主要归因于 (Xét kỹ nguyên nhân, chủ yếu do...)',
      '由此可见 (Từ đó có thể thấy)',
      '综上所述 (Tóm lại những điều trên)',
    ],
    paragraphsOutline: [
      {
        step: 'Đoạn 1: Mở bài & Phá đề (破题与背景)',
        guideVi: `Dẫn nhập trực tiếp bối cảnh 《${lessonMeta.zh}》 (${lessonMeta.vi}), sử dụng từ khóa “${vocabularyList[0]?.simplified || ''}” để nêu luận điểm trung tâm.`,
      },
      {
        step: 'Đoạn 2: Phân tích Đa chiều & Phản biện (思辨与论证)',
        guideVi: `Vận dụng cấu trúc ${lessonMeta.grammarCode} kết hợp thành ngữ “${vocabularyList[2]?.simplified || ''}” để phân tích sâu nguyên nhân và tác động hai mặt.`,
      },
      {
        step: 'Đoạn 3: Giải pháp Chiến lược & Kết luận (对策与升华)',
        guideVi: `Đưa ra kiến nghị thực tiễn với từ khóa “${vocabularyList[3]?.simplified || ''}” và chốt lại tầm nhìn dài hạn.`,
      },
    ],
  };
}

function shortMeaningText(v) {
  return String(v?.meaningVi || v?.meaning || '').split(/[;,]/)[0]?.trim() || '';
}

function buildContextualDialogue(lessonMeta, vocabularyList, grammarDetail, curatedLesson = null) {
  // Ưu tiên hội thoại gốc đã biên soạn tay theo đúng cấp độ nếu có
  const curatedDlg = curatedLesson?.step5_listening?.dialogue;
  if (Array.isArray(curatedDlg) && curatedDlg.length >= 2) {
    return curatedDlg.map((turn, idx) => ({
      speaker: turn.speaker || (idx % 2 === 0 ? '林老师' : '小明'),
      role: turn.role || (idx % 2 === 0 ? 'Giáo viên' : 'Học viên'),
      zh: turn.hanzi || turn.zh || '',
      pinyin: turn.pinyin || '',
      vi: turn.meaning || turn.vi || '',
    }));
  }

  const v1 = vocabularyList[0] || {
    simplified: lessonMeta.zh,
    pinyin: lessonMeta.pinyin,
    meaningVi: lessonMeta.vi,
    exampleZh: `这是${lessonMeta.zh}。`,
    examplePinyin: `Zhè shì ${lessonMeta.pinyin}.`,
    exampleVi: `Đây là ${lessonMeta.vi}.`,
  };
  const v2 = vocabularyList[1] || v1;
  const v3 = vocabularyList[2] || v2;
  const numericId = lessonMeta.numericId || lessonMeta.id || 1;
  const level = Number(lessonMeta.level) || 1;

  // Bậc 1: Sơ cấp HSK 1–2 (câu ngắn 4–10 chữ, 100% từ vựng sơ cấp, cấm từ học thuật HSK 5–9)
  if (level <= 2) {
    if (numericId <= 5) {
      return [
        {
          speaker: '林老师',
          role: 'Giáo viên HSK 1',
          zh: `你好！跟我读：“${v1.simplified}”。`,
          pinyin: `Nǐ hǎo! Gēn wǒ dú: “${v1.pinyin}”.`,
          vi: `Chào bạn! Đọc theo cô/thầy nhé: “${v1.simplified}” (${shortMeaningText(v1)}).`,
        },
        {
          speaker: '小明',
          role: 'Học viên',
          zh: `“${v1.simplified}”！老师，我读得对吗？`,
          pinyin: `“${v1.pinyin}”! Lǎoshī, wǒ dú de duì ma?`,
          vi: `“${v1.simplified}”! Thưa cô/thầy, em đọc đúng chưa ạ?`,
        },
        {
          speaker: '林老师',
          role: 'Giáo viên HSK 1',
          zh: `很对！我们再读“${v2.simplified}”和“${v3.simplified}”。`,
          pinyin: `Hěn duì! Wǒmen zài dú “${v2.pinyin}” hé “${v3.pinyin}”.`,
          vi: `Đúng rồi! Mình đọc tiếp “${v2.simplified}” (${shortMeaningText(v2)}) và “${v3.simplified}” (${shortMeaningText(v3)}).`,
        },
        {
          speaker: '小明',
          role: 'Học viên',
          zh: `好的！“${v2.simplified}”，“${v3.simplified}”，谢谢老师！`,
          pinyin: `Hǎo de! “${v2.pinyin}”, “${v3.pinyin}”, xièxie lǎoshī!`,
          vi: `Vâng ạ! “${v2.simplified}”, “${v3.simplified}”, cảm ơn cô/thầy!`,
        },
      ];
    }

    const variant = numericId % 3;
    const line1Zh =
      variant === 0
        ? `你好！今天我们学“${v1.simplified}”。`
        : variant === 1
          ? `请问，你会说“${v1.simplified}”吗？`
          : `今天学新词：“${v1.simplified}”和“${v2.simplified}”。`;
    const line1Py =
      variant === 0
        ? `Nǐ hǎo! Jīntiān wǒmen xué “${v1.pinyin}”.`
        : variant === 1
          ? `Qǐngwèn, nǐ huì shuō “${v1.pinyin}” ma?`
          : `Jīntiān xué xīncí: “${v1.pinyin}” hé “${v2.pinyin}”.`;
    const line1Vi =
      variant === 0
        ? `Chào bạn! Hôm nay chúng ta học “${v1.simplified}” (${shortMeaningText(v1)}).`
        : variant === 1
          ? `Xin hỏi, bạn biết nói “${v1.simplified}” (${shortMeaningText(v1)}) không?`
          : `Hôm nay học từ mới: “${v1.simplified}” (${shortMeaningText(v1)}) và “${v2.simplified}” (${shortMeaningText(v2)}).`;

    const hasSimpleExample = v1.exampleZh && v1.exampleZh.length <= 22 && !/学习《/.test(v1.exampleZh);
    const line3Zh = hasSimpleExample ? v1.exampleZh : `你看：“${v1.simplified}”和“${v2.simplified}”很常用。`;
    const line3Py = hasSimpleExample
      ? v1.examplePinyin
      : `Nǐ kàn: “${v1.pinyin}” hé “${v2.pinyin}” hěn chángyòng.`;
    const line3Vi = hasSimpleExample
      ? v1.exampleVi
      : `Bạn xem nhé: “${v1.simplified}” và “${v2.simplified}” rất hay dùng.`;

    return [
      { speaker: '林老师', role: `Giáo viên HSK ${level}`, zh: line1Zh, pinyin: line1Py, vi: line1Vi },
      {
        speaker: '小明',
        role: 'Học viên',
        zh: `会一点儿！“${v1.simplified}”怎么造句？`,
        pinyin: `Huì yìdiǎnr! “${v1.pinyin}” zěnme zàojù?`,
        vi: `Biết một chút ạ! Đặt câu với “${v1.simplified}” thế nào ạ?`,
      },
      { speaker: '林老师', role: `Giáo viên HSK ${level}`, zh: line3Zh, pinyin: line3Py, vi: line3Vi },
      {
        speaker: '小明',
        role: 'Học viên',
        zh: `明白了！我记住了“${v2.simplified}” và “${v3.simplified}”。`.replace(' và ', '和'),
        pinyin: `Míngbai le! Wǒ jìzhù le “${v2.pinyin}” hé “${v3.pinyin}”.`,
        vi: `Em hiểu rồi! Em đã nhớ “${v2.simplified}” và “${v3.simplified}”.`,
      },
    ];
  }

  // Bậc 2: Trung cấp HSK 3–4 (tình huống đời sống/công sở/du lịch thực tế, lồng ghép ngữ pháp bài)
  if (level <= 4) {
    const rawPatternHint = grammarDetail.patternDisplay || grammarDetail.title || '';
    const safePatternHintVi = /^G-L-\d+|^HSK\d-/i.test(String(rawPatternHint).trim())
      ? 'cấu trúc trọng tâm của bài'
      : rawPatternHint;
    const pureChineseSegments = String(rawPatternHint || '').match(/[\u4e00-\u9fff]+/g) || [];
    const pureChinesePattern =
      pureChineseSegments.length > 0 && !/G-L-|HSK\d/i.test(String(rawPatternHint))
        ? pureChineseSegments.join('……')
        : '';
    const grammarRefZh =
      pureChinesePattern.length >= 2 && pureChinesePattern.length <= 14
        ? `“${pureChinesePattern}”这个句式`
        : '今天学的这个句式';

    return [
      {
        speaker: '王老师',
        role: `Giảng viên HSK ${level}`,
        zh: `今天我们来练习“${lessonMeta.zh}”，先看看“${v1.simplified}”和“${v2.simplified}”怎么用。`,
        pinyin: `Jīntiān wǒmen lái liànxí “${lessonMeta.pinyin}”, xiān kànkan “${v1.pinyin}” hé “${v2.pinyin}” zěnme yòng.`,
        vi: `Hôm nay chúng ta cùng luyện chủ đề “${lessonMeta.vi}”, trước tiên xem cách dùng “${v1.simplified}” (${shortMeaningText(v1)}) và “${v2.simplified}” (${shortMeaningText(v2)}).`,
      },
      {
        speaker: '小兰',
        role: 'Học viên',
        zh: `老师，“${v3.simplified}”跟${grammarRefZh}一起用，应该怎么说才自然？`,
        pinyin: `Lǎoshī, “${v3.pinyin}” gēn jīntiān xué de zhège jùshì yìqǐ yòng, yīnggāi zěnme shuō cái zìrán?`,
        vi: `Cô ơi, dùng từ “${v3.simplified}” (${shortMeaningText(v3)}) cùng mẫu ngữ pháp hôm nay (${safePatternHintVi}) thế nào cho tự nhiên ạ?`,
      },
      {
        speaker: '王老师',
        role: `Giảng viên HSK ${level}`,
        zh: `你可以这样说：“${v1.exampleZh}”注意语序和虚词的位置。`,
        pinyin: `Nǐ kěyǐ zhèyàng shuō: “${v1.examplePinyin}” Zhùyì yǔxù hé xūcí de wèizhi.`,
        vi: `Em có thể nói như sau: “${v1.exampleVi}” Hãy chú ý trật tự từ và vị trí hư từ nhé.`,
      },
      {
        speaker: '小兰',
        role: 'Học viên',
        zh: `清楚多了！我现在就用“${v1.simplified}”和“${v3.simplified}”造两个日常对话的句子。`,
        pinyin: `Qīngchu duō le! Wǒ xiànzài jiù yòng “${v1.pinyin}” hé “${v3.pinyin}” zào liǎng gè rìcháng duìhuà de jùzi.`,
        vi: `Rõ hơn nhiều rồi ạ! Em sẽ dùng ngay “${v1.simplified}” và “${v3.simplified}” để đặt hai câu hội thoại hằng ngày.`,
      },
    ];
  }

  // Bậc 3: Trung-Cao cấp HSK 5–6 (thảo luận xã hội/công việc, phân biệt sắc thái & văn viết)
  if (level <= 6) {
    const rawGrammarLabel = grammarDetail.patternDisplay || grammarDetail.title || '';
    const safeGrammarLabelVi = /^G-L-\d+|^HSK\d-/i.test(String(rawGrammarLabel).trim()) || !rawGrammarLabel
      ? 'cấu trúc trọng tâm của bài'
      : rawGrammarLabel;
    return [
      {
        speaker: '张老师',
        role: `Giảng viên HSK ${level}`,
        zh: `在《${lessonMeta.zh}》这个话题中，“${v1.simplified}”和“${v2.simplified}”的书面语色彩非常典型。`,
        pinyin: `Zài “${lessonMeta.pinyin}” zhège huàtí zhōng, “${v1.pinyin}” hé “${v2.pinyin}” de shūmiànyǔ sècǎi fēicháng diǎnxíng.`,
        vi: `Trong chủ đề “${lessonMeta.vi}”, sắc thái văn viết của “${v1.simplified}” (${shortMeaningText(v1)}) và “${v2.simplified}” (${shortMeaningText(v2)}) rất tiêu biểu.`,
      },
      {
        speaker: '海登',
        role: 'Học viên',
        zh: `把“${v3.simplified}”融入本课重点复合句时，有哪些常见误区需要注意？`,
        pinyin: `Bǎ “${v3.pinyin}” róngrù běn kè zhòngdiǎn fùhéjù shí, yǒu nǎxiē chángjiàn wùqū xūyào zhùyì?`,
        vi: `Khi đưa “${v3.simplified}” vào câu phức với ${safeGrammarLabelVi}, cần tránh những lỗi sai phổ biến nào ạ?`,
      },
      {
        speaker: '张老师',
        role: `Giảng viên HSK ${level}`,
        zh: `可以参考例句：“${v1.exampleZh}”关键在于固定搭配与前后分句的逻辑衔接。`,
        pinyin: `Kěyǐ cānkǎo lìjù: “${v1.examplePinyin}” Guānjiàn zàiyú gùdìng dāpèi yǔ qiánhòu fēnjù de luójí xiánjiē.`,
        vi: `Hãy tham khảo ví dụ: “${v1.exampleVi}” Trọng tâm là kết hợp từ cố định và sự liên kết logic giữa hai vế câu.`,
      },
      {
        speaker: '海登',
        role: 'Học viên',
        zh: `明白！我这就结合“${v1.simplified}”和“${v2.simplified}”写一段短文练习。`,
        pinyin: `Míngbai! Wǒ zhè jiù jiéhé “${v1.pinyin}” hé “${v2.pinyin}” xiě yí duàn duǎnwén liànxí.`,
        vi: `Em hiểu rồi! Em sẽ kết hợp “${v1.simplified}” và “${v2.simplified}” để viết một đoạn văn ngắn luyện tập.`,
      },
    ];
  }

  // Bậc 4: Cao cấp HSK 7–9 (tọa đàm học thuật / chuyên ngành, đa dạng lời mở đầu theo cấp 7/8/9)
  const seminarLead =
    level === 7
      ? `今天我们专题分析第${numericId}课《${lessonMeta.zh}》，重点考察“${v1.simplified}”与“${v2.simplified}”在专业文本中的表达力。`
      : level === 8
        ? `围绕第${numericId}课《${lessonMeta.zh}》的议题，我们先梳理“${v1.simplified}”与“${v2.simplified}”在数据论证中的功能。`
        : `立足第${numericId}课《${lessonMeta.zh}》的学术语篇，请大家辨析“${v1.simplified}”与“${v2.simplified}”在正式书面语中的精准搭配。`;

  return [
    {
      speaker: '陈教授',
      role: `Giáo sư Chuyên gia HSK ${level}`,
      zh: seminarLead,
      pinyin: `Dì ${numericId} kè “${lessonMeta.pinyin}”: zhòngdiǎn kǎochá “${v1.pinyin}” yǔ “${v2.pinyin}”.`,
      vi: `Bài ${numericId} “${lessonMeta.vi}”: cùng phân tích khả năng biểu đạt học thuật của “${v1.simplified}” (${shortMeaningText(v1)}) và “${v2.simplified}” (${shortMeaningText(v2)}).`,
    },
    {
      speaker: '海登',
      role: 'Nghiên cứu sinh',
      zh: `请问在论证中，如何将“${v3.simplified}”与本课核心句式自然衔接，避免生硬？`,
      pinyin: `Qǐngwèn zài lùnzhèng zhōng, rúhé jiāng “${v3.pinyin}” yǔ běn kè héxīn jùshì zìrán xiánjiē, bìmiǎn shēngyìng?`,
      vi: `Xin hỏi khi lập luận, làm sao kết nối tự nhiên từ “${v3.simplified}” (${shortMeaningText(v3)}) với cấu trúc trọng tâm của bài mà không bị gượng ạ?`,
    },
    {
      speaker: '陈教授',
      role: `Giáo sư Chuyên gia HSK ${level}`,
      zh: `请看范例：“${v1.exampleZh}”关键在于把握分句之间的因果与让步逻辑。`,
      pinyin: `Qǐng kàn fànlì: “${v1.examplePinyin}” Guānjiàn zàiyú bǎwò luójí guānxi.`,
      vi: `Hãy xem ví dụ chuẩn: “${v1.exampleVi}” Điểm cốt lõi là kiểm soát chặt mạch logic nhân quả và nhượng bộ.`,
    },
    {
      speaker: '海登',
      role: 'Nghiên cứu sinh',
      zh: `非常清晰！我将把“${v1.simplified}”和“${v2.simplified}”运用到接下来的三层翻译与议论文写作中。`,
      pinyin: `Fēicháng qīngxī! Wǒ jiāng bǎ “${v1.pinyin}” hé “${v2.pinyin}” yùnyòng dào fānyì yǔ yìlùnwén xiězuò zhōng.`,
      vi: `Rất rõ ràng ạ! Em sẽ vận dụng “${v1.simplified}” và “${v2.simplified}” ngay vào bài dịch 3 tầng và dàn ý nghị luận.`,
    },
  ];
}

function placeAnswerAtSlot(correctOption, distractors, slotIndex) {
  const uniqueDistractors = [];
  for (const d of distractors) {
    if (d && d !== correctOption && !uniqueDistractors.includes(d)) {
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length >= 3) break;
  }
  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`Phương án mở rộng ${uniqueDistractors.length + 1}`);
  }
  const slot = Math.max(0, Math.min(3, slotIndex % 4));
  const options = [...uniqueDistractors];
  options.splice(slot, 0, correctOption);
  return { options, correctIndex: slot };
}

function buildLessonMasteryQuizzes(lessonMeta, vocabularyList, grammarDetail, curatedLesson = null) {
  const numericId = lessonMeta.numericId || lessonMeta.id || 1;
  const level = Number(lessonMeta.level) || 1;
  const v1 = vocabularyList[0] || {
    simplified: lessonMeta.zh,
    pinyin: lessonMeta.pinyin,
    hanViet: lessonMeta.zh,
    meaningVi: lessonMeta.vi,
    exampleZh: lessonMeta.zh,
    exampleVi: lessonMeta.vi,
  };
  const v2 = vocabularyList[1] || v1;
  const v3 = vocabularyList[2] || v2;

  const siblingLessons = ALL_180_LESSONS.filter(
    (l) => l.level === lessonMeta.level && l.id !== lessonMeta.id
  );
  const siblingVocabItems = siblingLessons
    .slice(0, 5)
    .map((l) => resolveUnifiedLexiconItem(l.keyVocab?.[0] || l.zh, l, 1));

  // Kiểm tra câu hỏi biên soạn tay từ curatedLesson.step8_quiz
  const curatedQuizItems = Array.isArray(curatedLesson?.step8_quiz)
    ? curatedLesson.step8_quiz
        .filter((q) => q?.question && Array.isArray(q?.options) && q.options.length >= 3 && Number.isInteger(q?.correctIndex))
        .slice(0, 3)
        .map((q, idx) => ({
          id: q.id || `q${idx + 1}_${numericId}`,
          type: 'multiple_choice',
          prompt: q.question,
          options: q.options.slice(0, 4),
          correctIndex: Math.min(q.correctIndex, Math.min(q.options.length, 4) - 1),
          explanation: q.explanation || `Đáp án đúng là: ${q.options[q.correctIndex]}.`,
        }))
    : [];

  // Sinh đa dạng 4 dạng câu hỏi (A: Pinyin/Hán tự, B: Điền từ Cloze, C: Ngữ pháp đúng/sai, D: Giao tiếp / Sắp xếp)
  let q1;
  if (curatedQuizItems[0]) {
    q1 = curatedQuizItems[0];
  } else if (numericId % 4 === 0) {
    // Dạng B (Cloze context) đưa lên đầu để đa dạng hóa câu mở đầu
    const exZh = v2.exampleZh || '';
    const masked = exZh.includes(v2.simplified)
      ? exZh.replace(v2.simplified, '____')
      : `请用“____”（${v2.pinyin}）完成句子。`;
    const placed = placeAnswerAtSlot(
      v2.simplified,
      [v1.simplified, v3.simplified, ...siblingVocabItems.map((s) => s.simplified)],
      numericId % 4
    );
    q1 = {
      id: `q1_${numericId}`,
      type: 'multiple_choice',
      prompt: `Điền từ thích hợp vào chỗ trống: “${masked}”`,
      options: placed.options,
      correctIndex: placed.correctIndex,
      explanation: `“${v2.simplified}” (/${v2.pinyin}/) mang nghĩa "${v2.meaningVi}", phù hợp hoàn chỉnh câu mẫu.`,
    };
  } else if (numericId % 2 === 0 || level <= 2) {
    // Dạng A1: Chọn chữ Hán đúng theo Pinyin & nghĩa
    const placed = placeAnswerAtSlot(
      v1.simplified,
      [v2.simplified, v3.simplified, ...siblingVocabItems.map((s) => s.simplified)],
      numericId % 4
    );
    q1 = {
      id: `q1_${numericId}`,
      type: 'multiple_choice',
      prompt: `Chọn chữ Hán tương ứng với Pinyin /${v1.pinyin}/ (nghĩa: ${shortMeaningText(v1)}):`,
      options: placed.options,
      correctIndex: placed.correctIndex,
      explanation: `/${v1.pinyin}/ viết là “${v1.simplified}” (Hán Việt: ${v1.hanViet}) — ${v1.meaningVi}.`,
    };
  } else {
    // Dạng A2: Nhận diện Pinyin + nghĩa đúng
    const correctLabel = `${v1.pinyin} — ${shortMeaningText(v1)}`;
    const distractorLabels = siblingVocabItems.map((s) => `${s.pinyin} — ${shortMeaningText(s)}`);
    const placed = placeAnswerAtSlot(correctLabel, distractorLabels, numericId % 4);
    q1 = {
      id: `q1_${numericId}`,
      type: 'multiple_choice',
      prompt: `Phiên âm Pinyin chuẩn và nghĩa của “${v1.simplified}” trong Bài #${numericId} là gì?`,
      options: placed.options,
      correctIndex: placed.correctIndex,
      explanation: `“${v1.simplified}” đọc là /${v1.pinyin}/ (Hán Việt: ${v1.hanViet}), nghĩa là: ${v1.meaningVi}.`,
    };
  }

  // Q2: Cloze hoặc nhận diện chủ điểm ngữ pháp (xoay vòng vị trí đáp án)
  let q2;
  if (curatedQuizItems[1]) {
    q2 = curatedQuizItems[1];
  } else if (numericId % 4 !== 0 && v2.exampleZh && v2.exampleZh.includes(v2.simplified)) {
    const masked = v2.exampleZh.replace(v2.simplified, '____');
    const placed = placeAnswerAtSlot(
      v2.simplified,
      [v1.simplified, v3.simplified, ...siblingVocabItems.map((s) => s.simplified)],
      (numericId + 1) % 4
    );
    q2 = {
      id: `q2_${numericId}`,
      type: 'multiple_choice',
      prompt: `Chọn từ điền đúng ngữ cảnh câu: “${masked}”`,
      options: placed.options,
      correctIndex: placed.correctIndex,
      explanation: `Câu hoàn chỉnh: “${v2.exampleZh}” (${v2.exampleVi}).`,
    };
  } else {
    const placed = placeAnswerAtSlot(
      `${lessonMeta.vi} (${grammarDetail.code})`,
      siblingLessons.slice(0, 3).map((s) => s.vi),
      (numericId + 1) % 4
    );
    q2 = {
      id: `q2_${numericId}`,
      type: 'multiple_choice',
      prompt: `Điểm ngữ pháp trọng tâm của Bài #${numericId} 《${lessonMeta.zh}》 là nội dung nào?`,
      options: placed.options,
      correctIndex: placed.correctIndex,
      explanation: `Bài #${numericId} luyện trọng tâm: ${lessonMeta.vi} (${grammarDetail.code}).`,
    };
  }

  // Q3: Chọn câu đúng ngữ pháp (dùng phân tầng cấp độ, không nhồi câu HSK 6 vào HSK 1–2)
  let q3;
  if (curatedQuizItems[2]) {
    q3 = curatedQuizItems[2];
  } else {
    const rightExample =
      grammarDetail.commonMistakes?.[0]?.right_zh?.replace(/^(?:✅|🏆)\s*/u, '') ||
      v1.exampleZh;
    const wrongExample =
      grammarDetail.commonMistakes?.[0]?.wrong_zh?.replace(/^❌\s*/u, '') ||
      (level <= 2 ? `我${v1.simplified}很。` : `把${v1.simplified}没用好。`);
    const levelDistractors =
      level <= 2
        ? [wrongExample, `我是很${v1.simplified}。`, `今天很${v2.simplified}了没有？`]
        : [
            wrongExample,
            `比昨天非常${v1.simplified}。`,
            `他跑很快因为${v2.simplified}。`,
          ];
    const placed = placeAnswerAtSlot(rightExample, levelDistractors, (numericId + 2) % 4);
    q3 = {
      id: `q3_${numericId}`,
      type: 'multiple_choice',
      prompt: `Theo cấu trúc Bài #${numericId} (HSK ${level}), câu tiếng Trung nào đúng ngữ pháp nhất?`,
      options: placed.options,
      correctIndex: placed.correctIndex,
      explanation:
        grammarDetail.commonMistakes?.[0]?.reason_vi ||
        `Câu đúng tuân thủ cấu trúc ${grammarDetail.patternDisplay}.`,
    };
  }

  const cleanTitle = String(lessonMeta.zh || '').replace(/[？。！，、：《》“”（）\s]/g, '');
  const tokens =
    cleanTitle.length >= 4
      ? [
          cleanTitle.slice(0, Math.ceil(cleanTitle.length / 3)),
          cleanTitle.slice(
            Math.ceil(cleanTitle.length / 3),
            Math.ceil((cleanTitle.length * 2) / 3)
          ),
          cleanTitle.slice(Math.ceil((cleanTitle.length * 2) / 3)),
        ].filter(Boolean)
      : [
          vocabularyList[0]?.simplified || '我们',
          vocabularyList[1]?.simplified || '学习',
          lessonMeta.zh,
        ];

  const q4 = {
    id: `q4_${numericId}`,
    type: 'reorder',
    prompt: `Sắp xếp các thành tố sau để ghép thành chủ đề chuẩn của Bài #${numericId}:`,
    shuffledTokens: [...tokens].reverse(),
    correctAnswer: tokens.join(''),
    explanation: `Cụm hoàn chỉnh của Bài #${numericId} là: “${tokens.join('')}” (${lessonMeta.pinyin} — ${lessonMeta.vi}).`,
  };

  return [q1, q2, q3, q4];
}

function resolveLessonMeta(lessonId) {
  if (lessonId !== null && lessonId !== undefined && lessonId !== '') {
    const rawStr = String(lessonId).trim();
    const byCanonical = ALL_180_LESSONS.find(
      (item) => item.canonicalId === rawStr || item.stringId === rawStr
    );
    if (byCanonical) return byCanonical;

    const match = rawStr.match(/^(?:lesson[-_]?|hsk79-)?(\d{1,3})$/i);
    if (match) {
      const clampedNum = Math.max(1, Math.min(180, parseInt(match[1], 10) || 1));
      return ALL_180_LESSONS.find((item) => item.id === clampedNum) || ALL_180_LESSONS[0];
    }
  }

  const numericId = Math.max(1, Math.min(180, Number(lessonId) || 1));
  return ALL_180_LESSONS.find((item) => item.id === numericId) || ALL_180_LESSONS[0];
}

/**
 * Hàm tổng hợp dữ liệu bài học cho toàn bộ 180 bài (Bài 01 đến Bài 180)
 */
export function buildSynthesizedLessonDetail(
  lessonId,
  dbDictRows = [],
  dbGrammarRow = null,
  curatedLesson = null,
  expansionPackItems = []
) {
  const lessonMeta = resolveLessonMeta(lessonId);
  const numericId = lessonMeta.numericId || lessonMeta.id;
  const stageMeta =
    ALL_9_STAGE_CONFIGS.find((s) => s.level === lessonMeta.level) || ALL_9_STAGE_CONFIGS[0];

  const safeDbRows = Array.isArray(dbDictRows) ? dbDictRows : [];
  const dbDictMap = new Map(safeDbRows.map((row) => [row.simplified, row]));

  // 1. Danh sách từ vựng (nhóm cốt lõi + từ mở rộng từ lazy pack nếu có)
  const coreVocabularyList = (lessonMeta.keyVocab || []).map((word, idx) => {
    const curated = resolveUnifiedLexiconItem(word, lessonMeta, idx + 1);
    const dbMatch = dbDictMap.get(word);

    if (!dbMatch) return { ...curated, isExtension: false };

    const posMeanings = Array.isArray(dbMatch.pos_meanings) ? dbMatch.pos_meanings : [];
    const firstDefsVi = Array.isArray(posMeanings[0]?.definitions_vi)
      ? posMeanings[0].definitions_vi
      : [];
    const examples = Array.isArray(dbMatch.examples) ? dbMatch.examples : [];

    return {
      order: idx + 1,
      simplified: dbMatch.simplified || curated.simplified,
      traditional: dbMatch.traditional || curated.traditional,
      pinyin: dbMatch.pinyin_display || dbMatch.pinyin_tone || curated.pinyin,
      hanViet: dbMatch.han_viet || curated.hanViet,
      pos: posMeanings[0]?.pos || curated.pos,
      meaningVi: firstDefsVi.length > 0 ? firstDefsVi.join('; ') : curated.meaningVi,
      radical: dbMatch.decomposition?.radical || curated.radical,
      strokeCount: dbMatch.decomposition?.stroke_count || curated.strokeCount,
      mnemonicVi: dbMatch.decomposition?.mnemonic_vi || curated.mnemonicVi,
      exampleZh: examples[0]?.hanzi || curated.exampleZh,
      examplePinyin: examples[0]?.pinyin || curated.examplePinyin,
      exampleVi: examples[0]?.vi || curated.exampleVi,
      isExtension: false,
    };
  });

  const coreHanziSet = new Set(coreVocabularyList.map((v) => v.simplified));
  const expansionSource =
    Array.isArray(expansionPackItems) && expansionPackItems.length > 0
      ? expansionPackItems
      : getLoadedExpansionVocab();
  const expansionMap = new Map(
    (expansionSource || []).filter((it) => it?.hanzi).map((it) => [it.hanzi, it])
  );

  const mapExpansionVocabItem = (hanziWord, order, isExtension) => {
    const exp = expansionMap.get(hanziWord);
    return {
      order,
      simplified: exp.hanzi,
      traditional: exp.traditional || exp.hanzi,
      pinyin: exp.pinyin || '',
      hanViet: exp.sinoVietnamese || exp.hanviet || '',
      pos: exp.pos || 'Từ vựng',
      meaningVi: exp.meaningVi || exp.meaning || '',
      radical: exp.radical || '—',
      strokeCount: Number(exp.strokes) || Array.from(exp.hanzi).length * 8,
      mnemonicVi: exp.mnemonic || '',
      exampleZh: exp.exampleHanzi || exp.example?.hanzi || '',
      examplePinyin: exp.examplePinyin || exp.example?.pinyin || '',
      exampleVi: exp.exampleVi || exp.example?.meaning || '',
      isExtension,
    };
  };

  const expansionCandidates = (lessonMeta.expansionVocabWords || []).filter(
    (w) => w && !coreHanziSet.has(w) && expansionMap.has(w)
  );
  const promoteToCoreCount = lessonMeta.level === 4 ? Math.max(0, 12 - coreVocabularyList.length) : 0;
  const promotedCoreVocabularyList = expansionCandidates
    .slice(0, promoteToCoreCount)
    .map((w, idx) => mapExpansionVocabItem(w, coreVocabularyList.length + idx + 1, false));
  const mergedCoreVocabularyList = [...coreVocabularyList, ...promotedCoreVocabularyList];
  const expansionVocabularyList = expansionCandidates
    .slice(promoteToCoreCount)
    .map((w, idx) => mapExpansionVocabItem(w, mergedCoreVocabularyList.length + idx + 1, true));

  const vocabularyList = [...mergedCoreVocabularyList, ...expansionVocabularyList];

  // 2. Điểm ngữ pháp AST
  const curatedGrammar = resolveUnifiedGrammarAST(lessonMeta);
  const grammarDetail = dbGrammarRow
    ? {
        code: dbGrammarRow.code || curatedGrammar.code,
        titleVi: dbGrammarRow.title_vi || curatedGrammar.titleVi,
        patternDisplay: dbGrammarRow.pattern_display || curatedGrammar.patternDisplay,
        hskLevel: dbGrammarRow.hsk_level || curatedGrammar.hskLevel,
        category: dbGrammarRow.category || curatedGrammar.category,
        formulaTokens:
          Array.isArray(dbGrammarRow.formula_tokens) && dbGrammarRow.formula_tokens.length > 0
            ? dbGrammarRow.formula_tokens
            : curatedGrammar.formulaTokens,
        explanationVi: dbGrammarRow.explanation_vi || curatedGrammar.explanationVi,
        commonMistakes:
          Array.isArray(dbGrammarRow.common_mistakes) && dbGrammarRow.common_mistakes.length > 0
            ? dbGrammarRow.common_mistakes
            : curatedGrammar.commonMistakes,
      }
    : curatedGrammar;

  // 3. Hội thoại phân tầng đúng cấp độ (ưu tiên hội thoại gốc biên soạn tay nếu có)
  const dialogueLines = buildContextualDialogue(lessonMeta, vocabularyList, grammarDetail, curatedLesson);

  // 4. Xưởng Dịch Thuật 3 Tầng & Dàn ý Luận văn (Dành riêng cho HSK 7 - 9: Bài 121 - 180)
  const translationDrill =
    lessonMeta.level >= 7
      ? buildHsk7to9TranslationDrill(lessonMeta, vocabularyList)
      : null;

  const essayBlueprint = buildAdvancedEssayBlueprint(lessonMeta, vocabularyList);

  // 5. Câu hỏi Kiểm tra cuối bài đa dạng 4 dạng & cân bằng A/B/C/D
  const masteryQuizzes = buildLessonMasteryQuizzes(
    lessonMeta,
    vocabularyList,
    grammarDetail,
    curatedLesson
  );

  // 6. Danh sách chữ Hán đơn lẻ để luyện viết
  const uniqueCharacters = Array.from(
    new Set(
      (
        String(lessonMeta.zh || '') +
        (lessonMeta.keyVocab || []).join('') +
        (lessonMeta.expansionVocabWords || []).join('')
      )
        .split('')
        .filter((ch) => /[\u4e00-\u9fa5]/.test(ch))
    )
  );

  return {
    id: lessonMeta.id,
    numericId,
    lessonNumber: numericId,
    lessonMeta,
    stageMeta,
    toneGuide: curatedLesson?.step1_learn?.toneGuide || null,
    vocabularyList,
    coreVocabCount: mergedCoreVocabularyList.length,
    extensionVocabCount: expansionVocabularyList.length,
    grammarDetail,
    dialogueLines,
    translationDrill,
    essayBlueprint,
    masteryQuizzes,
    uniqueCharacters,
  };
}

// =========================================================================
// LEGACY / AUDIT COMPATIBLE 9-STEP HSK 7-9 SYNTHESIZER (HSK_79_60_LESSONS)
// Preserves full 9-step InteractiveLessonPlayer & curriculumCompletenessAudit
// =========================================================================

function buildGlossaryEntry(word, lessonMeta) {
  let known = VOCAB_GLOSSARY[word];
  if (!known && RAW_LEXICON_ENTRIES[word]) {
    const [pinyin = '', hanViet = '', pos = '', meaning = '', radical = ''] = String(
      RAW_LEXICON_ENTRIES[word]
    ).split('|');
    known = {
      pinyin,
      hanViet,
      pos,
      meaning,
      register: pos === 'idiom' ? '书面语 · 四字成语' : `HSK ${lessonMeta.level} 书面语`,
      synonymComparison: `${word} (${hanViet}) — ${meaning}${radical ? ` (${radical})` : ''}.`,
      collocations: [`深入理解${word}`, `准确使用${word}`, `围绕${word}展开探讨`],
    };
  }
  if (known) {
    return {
      simplified: word,
      pinyin: known.pinyin,
      hanViet: known.hanViet,
      pos: known.pos,
      meaning: known.meaning,
      register: known.register,
      synonymComparison: known.synonymComparison,
      collocations: known.collocations,
      example: {
        hanzi: `在讨论“${lessonMeta.zh}”时，${known.collocations[0] || word}这一表达尤为关键。`,
        pinyin: `Zài tǎolùn "${lessonMeta.pinyin}" shí, ${known.pinyin} zhè yī biǎodá yóuwéi guānjiàn.`,
        meaning: `Khi thảo luận chủ đề "${lessonMeta.vi}", cách diễn đạt "${word}" (${known.meaning}) giữ vai trò đặc biệt quan trọng.`,
      },
    };
  }

  return {
    simplified: word,
    pinyin: lessonMeta.pinyin || '',
    hanViet: word,
    pos: word.length === 4 ? '成语' : '书面语词',
    meaning: `${word} — từ khóa chuyên đề ${lessonMeta.vi} (${lessonMeta.zh})`,
    register: `HSK ${lessonMeta.level} 书面语`,
    synonymComparison: `Thuộc lớp từ vựng học thuật HSK ${lessonMeta.level} dùng trong văn cảnh "${lessonMeta.vi}".`,
    collocations: [`${word}的实践应用`, `深入剖析${word}`, `统筹推进${word}`],
    example: {
      hanzi: `围绕“${lessonMeta.zh}”，合理运用“${word}”能够显著提升论证的专业度。`,
      pinyin: `Wéirào "${lessonMeta.pinyin}", hélǐ yùnyòng "${word}" nénggòu xiǎnzhù tíshēng lùnzhèng de zhuānyè dù.`,
      meaning: `Xoay quanh chủ đề "${lessonMeta.vi}", vận dụng chuẩn xác "${word}" giúp nâng cao rõ rệt tính chuyên sâu của lập luận.`,
    },
  };
}

function buildTranslationDrills(lessonMeta) {
  const [v1 = lessonMeta.zh, v2 = '转型', v3 = '相辅相成'] = lessonMeta.keyVocab || [];
  const level = lessonMeta.level;

  if (lessonMeta.id === 121) {
    return [
      {
        direction: 'vi_to_zh',
        title: 'Biên dịch Việt → Trung (Kinh tế số & Năng suất)',
        sourceText:
          'Mặc dù trí tuệ nhân tạo vẫn còn gặp phải nhiều nút thắt về dữ liệu, nhưng không thể phủ nhận rằng nó đang tiếp sức mạnh mẽ cho quá trình chuyển đổi cơ cấu ngành công nghiệp truyền thống.',
        literalTrapVersion:
          '虽然人工智能还遇到很多数据的瓶颈，但是不能否认它正在强有力地帮助传统工业结构转型。(Lỗi dịch từng chữ "giúp đỡ" dùng 帮助 thiếu lực học thuật, cấu trúc 虽然…但是 mang tính khẩu ngữ).',
        standardHsk7Version:
          '尽管人工智能在数据层面仍面临诸多瓶颈，但不可否认的是，它正有力地为传统产业结构转型赋能。',
        masterHsk9Version:
          '诚然，人工智能于数据维度尚存诸多掣肘，然其赋能传统产业转型升级之势，已然大势所趋、不可逆转。',
        analysisVi:
          'Tầng HSK 9 thay "虽然…但是" bằng cặp nhượng bộ sắc bén "诚然……然……", thay động từ trung tính "帮助" bằng thuật ngữ kinh tế số "赋能", và chốt câu bằng Tứ tự cách "大势所趋".',
      },
      {
        direction: 'zh_to_vi',
        sourceText:
          '技术创新与制度保障往往相辅相成，任何单方面的滞后都将凸显出体系发展的隐性短板。',
        title: 'Biên dịch Trung → Việt (Chính sách & Đổi mới)',
        literalTrapVersion:
          'Đổi mới kỹ thuật và bảo đảm chế độ thường hay giúp đỡ nhau thành công, bất kỳ sự chậm lại một phía nào cũng sẽ lồi ra tấm ván ngắn ẩn của phát triển hệ thống.',
        standardHsk7Version:
          'Đổi mới công nghệ và bảo đảm thể chế thường bổ trợ lẫn nhau; sự chậm trễ từ bất kỳ phía nào cũng sẽ làm bộc lộ rõ những điểm yếu tiềm ẩn của hệ thống.',
        masterHsk9Version:
          'Đổi mới công nghệ và hành lang thể chế vốn song hành tương hỗ; sự hụt nhịp ở bất kỳ trụ cột nào cũng sẽ phơi bày những điểm nghẽn cấu trúc trong tiến trình phát triển.',
        analysisVi:
          'Thoát ly lối dịch máy móc "tấm ván ngắn" (短板 -> điểm nghẽn / hạn chế cốt lõi) và chuyển "相辅相成" thành cụm từ chính luận giàu nhạc điệu "song hành tương hỗ".',
      },
    ];
  }

  return [
    {
      direction: 'vi_to_zh',
      title: `Biên dịch Việt → Trung (Chuẩn HSK ${level})`,
      sourceText: `Trong chuyên đề "${lessonMeta.vi}", nếu chỉ nhìn nhận bề nổi mà thiếu sự phân tích vĩ mô thì khó có thể giải quyết triệt để vấn đề và thúc đẩy các yếu tố ${v1} phát triển bền vững.`,
      literalTrapVersion: `在“${lessonMeta.vi}”的话题里，如果只看表面而没有宏观分析，就很难彻底解决问题，也很难推动${v1}持续发展。(Mắc bẫy dịch khẩu ngữ "看表面", thiếu hư từ văn viết HSK ${level}).`,
      standardHsk7Version: `围绕“${lessonMeta.zh}”，倘若仅浮于表象而缺乏宏观审视，便难以从根本上破解难题并推动${v1}稳步${v2}。`,
      masterHsk9Version: `观照“${lessonMeta.zh}”之大局，若徒滞表象而寡宏观洞见，诚难竟其全功，亦无从促成${v1}与体系统筹${v3}。`,
      analysisVi: `Nâng cấp từ mẫu câu giao tiếp thông thường sang khung lập luận chuẩn "${lessonMeta.grammarPattern}" kết hợp thuật ngữ học thuật "${v1}", "${v2}", "${v3}".`,
    },
    {
      direction: 'zh_to_vi',
      title: `Biên dịch Trung → Việt (Phân tích diễn ngôn HSK ${level})`,
      sourceText: `围绕“${lessonMeta.zh}”，唯有坚持${v1}与系统治理${v3}，方能突破既有${v2}，在变局中赢得主动。`,
      literalTrapVersion: `Xoay quanh "${lessonMeta.zh}", chỉ có kiên trì ${v1} và quản lý hệ thống ${v3}, mới có thể đâm thủng cái ${v2} đã có sẵn, trong cục biến mà thắng được chủ động.`,
      standardHsk7Version: `Đối với vấn đề "${lessonMeta.vi}", chỉ khi kết hợp chặt chẽ giữa ${v1} và quản trị hệ thống, chúng ta mới có thể tháo gỡ các rào cản hiện hữu và giữ thế chủ động trước biến động.`,
      masterHsk9Version: `Trong bài toán "${lessonMeta.vi}", chỉ khi dung hòa được động lực từ ${v1} với quản trị hệ thống đồng bộ, ta mới có thể khơi thông điểm nghẽn cấu trúc và làm chủ cục diện giữa vòng xoáy biến động.`,
      analysisVi: `Hóa giải trật tự định ngữ tiếng Hán bằng cụm danh – động tiếng Việt mượt mà, xử lý trọn vẹn cặp từ hàn lâm "${v1}" và "${v3}".`,
    },
  ];
}

function buildEssayBlueprint(lessonMeta) {
  const vocabList = lessonMeta.keyVocab || ['转型', '赋能', '相辅相成', '未雨绸缪'];
  const wordTarget = lessonMeta.level === 9 ? '550–650 chữ Hán' : '450–550 chữ Hán';
  return {
    prompt: `Hãy viết một bài nghị luận học thuật (${wordTarget}) phân tích cơ hội, thách thức và giải pháp chiến lược cho chủ đề: "${lessonMeta.zh}" (${lessonMeta.vi}), bắt buộc lồng ghép cấu trúc "${lessonMeta.grammarPattern}".`,
    speakingDebatePrompt: `Khẩu ngữ Biện luận HSK ${lessonMeta.level} (3 phút): Bảo vệ quan điểm cá nhân về mối quan hệ giữa tốc độ đổi mới và tính bền vững trong chủ đề "${lessonMeta.vi}".`,
    targetWordCount: wordTarget,
    outline: [
      {
        part: 'Mở bài (起 · Khởi đề & Nêu bối cảnh)',
        guideVi: `Đặt vấn đề từ xu hướng thực tiễn liên quan đến "${lessonMeta.vi}", dẫn dắt trực tiếp vào luận điểm trung tâm bằng từ khóa "${vocabList[0] || ''}".`,
      },
      {
        part: 'Thân bài (承转 · Phân tích hai chiều & Phản biện)',
        guideVi: `Triển khai 2 đoạn: (1) Giá trị động lực của ${vocabList[0] || ''} & ${vocabList[1] || ''}; (2) Bóc tách nút thắt thực tiễn bằng cấu trúc "${lessonMeta.grammarPattern}" và thành ngữ "${vocabList[vocabList.length - 1] || ''}".`,
      },
      {
        part: 'Kết bài (合 · Chốt giải pháp & Tầm nhìn vĩ mô)',
        guideVi: 'Tổng hợp lại lập trường ("综上所述…"), nhấn mạnh yêu cầu cân bằng và mở ra tầm nhìn dài hạn.',
      },
    ],
    discourseMarkers: [
      lessonMeta.grammarPattern.split('/')[0].trim(),
      '不容忽视的是 (Điều không thể xem nhẹ là)',
      '诚然……然究其根本…… (Quả thực là... song xét tận gốc...)',
      '由此可见 (Từ đó có thể thấy)',
      '综上所述 (Tổng hợp những phân tích trên)',
    ],
  };
}

export function synthesizeHsk79Lesson(lessonOrId) {
  const lessonMeta =
    typeof lessonOrId === 'object' && lessonOrId !== null
      ? lessonOrId
      : getHsk79LessonMetaById(lessonOrId);

  if (!lessonMeta) return null;

  const stageCfg = HSK79_STAGE_CONFIGS[lessonMeta.level] || HSK79_STAGE_CONFIGS[7];
  const vocabEntries = (lessonMeta.keyVocab || ['转型', '赋能', '凸显', '相辅相成']).map((word, idx) => {
    const info = buildGlossaryEntry(word, lessonMeta);
    return {
      order: idx + 1,
      id: `v-${lessonMeta.id}-${idx + 1}`,
      hanzi: info.simplified,
      simplified: info.simplified,
      pinyin: info.pinyin,
      hanviet: info.hanViet,
      hanViet: info.hanViet,
      pos: info.pos,
      meaning: info.meaning,
      meaningVi: info.meaning,
      register: info.register,
      synonymComparison: info.synonymComparison,
      collocations: info.collocations,
      example: info.example,
      audioText: info.simplified,
    };
  });

  const modKey = `${lessonMeta.level}.${lessonMeta.moduleIndex}`;
  const passageTemplate =
    MODULE_PASSAGE_TEMPLATES[modKey] ||
    (lessonMeta.level === 9
      ? MODULE_PASSAGE_TEMPLATES['9.1']
      : lessonMeta.level === 8
      ? MODULE_PASSAGE_TEMPLATES['8.1']
      : MODULE_PASSAGE_TEMPLATES['7.1']);

  const academicPassage = {
    titleZh: lessonMeta.zh,
    titlePinyin: lessonMeta.pinyin,
    titleVi: lessonMeta.vi,
    style:
      lessonMeta.level === 9
        ? 'Văn phong Ngoại giao & Học thuật đỉnh cao (HSK 9)'
        : lessonMeta.level === 8
        ? 'Văn phong Pháp lý – Chuyên luận học thuật (HSK 8)'
        : 'Văn phong Báo chí chính luận (HSK 7)',
    paragraphsZh: passageTemplate.paragraphsZh,
    fullTextZh: passageTemplate.paragraphsZh.join('\n\n'),
    translationVi: passageTemplate.translationVi,
  };

  const translationDrills = buildTranslationDrills(lessonMeta);
  const essayBlueprint = buildEssayBlueprint(lessonMeta);

  const primaryWord = vocabEntries[0] || {
    hanzi: '赋能',
    pinyin: 'fù néng',
    meaning: 'Trao quyền / tiếp sức',
  };
  const secondWord = vocabEntries[1] || {
    hanzi: '转型',
    pinyin: 'zhuǎn xíng',
    meaning: 'Chuyển đổi cơ cấu',
  };
  const idiomWord = vocabEntries[vocabEntries.length - 1] || primaryWord;

  const coreHanziList = Array.from(
    new Set(
      vocabEntries
        .flatMap((v) => Array.from(v.hanzi))
        .filter((ch) => /[\u4e00-\u9fff]/.test(ch))
    )
  ).slice(0, 4);

  const step3Hanzi = coreHanziList.map((ch, idx) => ({
    hanzi: ch,
    pinyin: vocabEntries[idx]?.pinyin?.split(' ')[0] || 'zì',
    meaning: vocabEntries[idx]?.meaning || `Chữ Hán trọng điểm bài ${lessonMeta.id}`,
    strokesCount: 8 + (idx * 3) % 9,
    mnemonic: `Thuộc nhóm chữ Hán tần suất cao bậc ${stageCfg.code} — xuất hiện trong cụm "${vocabEntries[idx]?.hanzi || lessonMeta.zh}".`,
  }));

  const step7Words = [
    '围绕',
    lessonMeta.zh,
    '唯有',
    primaryWord.hanzi,
    '与',
    secondWord.hanzi,
    idiomWord.hanzi,
    '方能行稳致远',
  ];

  const quizQuestions = [
    {
      id: `q-${lessonMeta.id}-1`,
      question: `[Phân biệt ngữ vực HSK ${lessonMeta.level}] Thuật ngữ nào phù hợp nhất với sắc thái văn viết trang trọng trong chủ đề "${lessonMeta.vi}"?`,
      options: [
        `${primaryWord.hanzi} (${primaryWord.pinyin}) — ${primaryWord.meaning}`,
        '帮忙弄一下 — cách nói khẩu ngữ xuồng xã',
        '随便看看 — diễn đạt thiếu tính học thuật',
        '好吧就这样 — cảm thán giao tiếp hàng ngày',
      ],
      correctIndex: 0,
      explanation: `${primaryWord.hanzi}: ${primaryWord.synonymComparison}`,
    },
    {
      id: `q-${lessonMeta.id}-2`,
      question: `[Cấu trúc văn viết] Mẫu câu "${lessonMeta.grammarPattern}" đảm nhiệm chức năng gì trong văn bản chính luận?`,
      options: [
        'Chỉ dùng trong đối thoại mua bán ở chợ',
        lessonMeta.grammarTitleVi,
        'Dùng để biểu thị hành động vừa xảy ra tức thì',
        'Thay thế toàn bộ dấu câu trong văn ngôn',
      ],
      correctIndex: 1,
      explanation: `Cấu trúc "${lessonMeta.grammarPattern}" là khung diễn ngôn chuẩn HSK ${lessonMeta.level}: ${lessonMeta.grammarTitleVi}.`,
    },
    {
      id: `q-${lessonMeta.id}-3`,
      question: `[Phân biệt dịch thuật HSK 9] Điểm khác biệt cốt lõi giữa bản dịch "từng chữ" và bản dịch "đạt chuẩn HSK 9" là gì?`,
      options: [
        'Dịch word-by-word dài dòng hơn nên được điểm cao hơn',
        'Vận dụng cấu trúc Tứ tự cách (四字格), hư từ văn viết chính xác và thoát ly trật tự cú pháp ngoại ngữ',
        'Lược bỏ toàn bộ thành ngữ để câu đơn giản nhất',
        'Giữ nguyên âm Hán-Việt dù từ đó mang nghĩa khác trong tiếng Việt',
      ],
      correctIndex: 1,
      explanation: `Chuẩn Tín – Đạt – Nhã của HSK ${lessonMeta.level} yêu cầu đúng ngữ vực văn viết (书面语) và tránh bẫy dịch từng chữ.`,
    },
    {
      id: `q-${lessonMeta.id}-4`,
      question: `[Thành ngữ trọng tâm] Thành ngữ / cụm từ "${idiomWord.hanzi}" mang ý nghĩa chuẩn xác nào sau đây?`,
      options: [
        idiomWord.meaning,
        'Chỉ hành động tùy tiện không có kế hoạch',
        'Miêu tả phong cảnh thiên nhiên mùa thu',
        'Là thán từ biểu thị sự ngạc nhiên',
      ],
      correctIndex: 0,
      explanation: `${idiomWord.hanzi} (${idiomWord.hanViet}): ${idiomWord.meaning}. ${idiomWord.synonymComparison}`,
    },
  ];

  const targetSpeakSentence = `围绕${lessonMeta.zh}，唯有坚持${primaryWord.hanzi}与${secondWord.hanzi}${idiomWord.hanzi}，方能行稳致远。`;

  const grammarAst = getGrammarAstDetail(lessonMeta);
  const nextLessonMeta =
    lessonMeta.id < 180 ? getHsk79LessonMetaById(lessonMeta.id + 1) : null;

  return {
    id: lessonMeta.stringId,
    numericId: lessonMeta.id,
    lessonNumber: lessonMeta.id,
    levelId: `lvl-${lessonMeta.level}`,
    chapterId: `ch-79-${lessonMeta.level}-${lessonMeta.moduleIndex}`,
    hskLevel: stageCfg.code,
    level: lessonMeta.level,
    moduleIndex: lessonMeta.moduleIndex,
    moduleTitle: lessonMeta.moduleTitle,
    title: lessonMeta.vi,
    zh: lessonMeta.zh,
    pinyin: lessonMeta.pinyin,
    vi: lessonMeta.vi,
    chineseTitle: lessonMeta.zh,
    grammarCode: lessonMeta.grammarCode,
    grammarPattern: lessonMeta.grammarPattern,
    keyVocab: lessonMeta.keyVocab,
    focusTool: lessonMeta.focusTool,
    xpReward: lessonMeta.level === 9 ? 120 : lessonMeta.level === 8 ? 100 : 80,
    nextLessonId: nextLessonMeta ? nextLessonMeta.stringId : null,
    isHsk79: true,
    objective: `Làm chủ ${vocabEntries.length} từ vựng/thành ngữ cấp ${stageCfg.code}, cấu trúc "${lessonMeta.grammarPattern}" và dịch chuẩn 3 tầng Trung ↔ Việt về "${lessonMeta.vi}".`,
    prerequisite: `Hoàn thành nền tảng HSK 1–6 (5.456 từ) hoặc đạt bài ${Math.max(121, lessonMeta.id - 1)}.`,
    completionCriteria: `Hoàn tất 9 bước học thuật, phân biệt được 3 tầng biên dịch và vượt thử thách phản biện HSK ${lessonMeta.level}.`,

    // Dedicated HSK 7–9 Advanced Fields
    vocabularyList: vocabEntries,
    academicPassage,
    translationDrills,
    translationDrill: lessonMeta.level >= 7 ? buildHsk7to9TranslationDrill(lessonMeta, vocabEntries) : null,
    essayBlueprint,
    writingAndSpeakingPrompt: essayBlueprint,
    grammarDetail: {
      code: lessonMeta.grammarCode,
      pattern: lessonMeta.grammarPattern,
      titleVi: lessonMeta.grammarTitleVi,
      formula_tokens: grammarAst.formula_tokens,
      explanationVi: `Mẫu cấu trúc "${lessonMeta.grammarPattern}" (${lessonMeta.grammarTitleVi}) thuộc nhóm văn viết trang trọng (书面语) bậc ${stageCfg.code}. ${grammarAst.reason}`,
      commonMistakes: [
        {
          wrong: grammarAst.wrong,
          correct: grammarAst.correct,
          reason: grammarAst.reason,
        },
      ],
    },

    // Compatible 9-step structure for InteractiveLessonPlayer
    step1_learn: {
      topic: `Bài ${lessonMeta.id} (${stageCfg.code}): ${lessonMeta.zh} — ${lessonMeta.vi}`,
      summary: `${lessonMeta.moduleTitle}. Chuyên đề trọng tâm về ngữ pháp văn viết "${lessonMeta.grammarPattern}", đọc hiểu học thuật 3 đoạn và xưởng biên dịch 3 tầng Trung ↔ Việt.`,
      toneGuide: [
        {
          name: 'Cấu trúc trung tâm',
          symbol: lessonMeta.grammarPattern,
          desc: lessonMeta.grammarTitleVi,
          example: academicPassage.paragraphsZh[1] || academicPassage.paragraphsZh[0],
        },
        {
          name: 'Chuẩn khảo thí CTI',
          symbol: `${stageCfg.code} · ${stageCfg.vocabTarget.toLocaleString('vi-VN')} từ`,
          desc: `${HSK79_STAGE_CONFIGS[lessonMeta.level].cbtSummary}`,
          example: `${primaryWord.hanzi} · ${secondWord.hanzi} · ${idiomWord.hanzi}`,
        },
      ],
    },
    step2_vocabulary: vocabEntries,
    step3_hanzi: step3Hanzi,
    step4_grammar: {
      code: lessonMeta.grammarCode,
      title: `${lessonMeta.grammarPattern} — ${lessonMeta.grammarTitleVi}`,
      formula: lessonMeta.grammarPattern,
      formula_tokens: grammarAst.formula_tokens,
      explanation: `Cấu trúc chuẩn văn viết (书面语) cấp ${stageCfg.code}: ${lessonMeta.grammarTitleVi}. ${grammarAst.reason}`,
      examples: [
        {
          hanzi: academicPassage.paragraphsZh[0],
          pinyin: lessonMeta.pinyin,
          meaning: 'Mệnh đề mở đầu xác lập bối cảnh học thuật.',
        },
        {
          hanzi: grammarAst.correct,
          pinyin: `${primaryWord.pinyin} · ${secondWord.pinyin}`,
          meaning: `Câu chuẩn HSK ${lessonMeta.level} minh họa trực tiếp mẫu "${lessonMeta.grammarPattern}".`,
        },
      ],
      commonMistake: {
        wrong: grammarAst.wrong,
        correct: grammarAst.correct,
        explanation: grammarAst.reason,
      },
    },
    step5_listening: {
      situation: `Tọa đàm chuyên đề ${stageCfg.code}: ${lessonMeta.vi}`,
      context: `Hai chuyên gia phân tích sâu vấn đề "${lessonMeta.vi}" và trao đổi chiến lược chuyển hóa ngôn ngữ học thuật.`,
      participants: 'A (Chủ tọa hội thảo) & B (Chuyên gia phản biện)',
      targetGoal: `Nghe bắt trọn từ khóa "${primaryWord.hanzi}", "${secondWord.hanzi}" và cấu trúc "${lessonMeta.grammarPattern}".`,
      audioText: `${academicPassage.paragraphsZh[0]} ${academicPassage.paragraphsZh[1]}`,
      dialogue: [
        {
          speaker: 'A',
          hanzi: academicPassage.paragraphsZh[0],
          pinyin: lessonMeta.pinyin,
          meaning: 'Nhận định bối cảnh vĩ mô và vai trò động lực của chủ đề.',
        },
        {
          speaker: 'B',
          hanzi: academicPassage.paragraphsZh[1],
          pinyin: `${primaryWord.pinyin} — ${lessonMeta.grammarPattern}`,
          meaning: 'Phân tích nút thắt thực tiễn và lập luận phản biện sâu sắc.',
        },
      ],
      usageNotes: `Trong phần Nghe HSK 7–9 (tốc độ tự nhiên 220–260 chữ/phút), hãy chú ý các từ chuyển mạch lập luận như 诚然, 然, 与其说…毋宁说… để đoán ý đồ người nói.`,
      question: `Theo đoạn trao đổi chuyên đề "${lessonMeta.vi}", yếu tố nào được nhấn mạnh là điều kiện tiên quyết để tạo đột phá bền vững?`,
      options: [
        `Kết hợp đồng bộ giữa ${primaryWord.hanzi} và ${secondWord.hanzi} cùng hành lang thể chế vững chắc`,
        'Bỏ qua mọi quy chuẩn để tăng trưởng nóng ngắn hạn',
        'Chỉ sử dụng khẩu ngữ giao tiếp hàng ngày trong văn bản',
        'Trì hoãn chuyển đổi cho đến khi không còn cạnh tranh',
      ],
      correctIndex: 0,
      explanation: `Cả hai đoạn đều khẳng định phải kết hợp động lực nội tại (${primaryWord.hanzi}, ${secondWord.hanzi}) với quản trị hệ thống và tầm nhìn dài hạn.`,
    },
    step6_speaking: {
      prompt: essayBlueprint.speakingDebatePrompt,
      targetSentence: targetSpeakSentence,
      targetPinyin: `Wéirào ${lessonMeta.pinyin}, wéiyǒu jiānchí ${primaryWord.pinyin} yǔ ${secondWord.pinyin}, fāng néng xíngwěn zhìyuǎn.`,
      targetMeaning: `Xoay quanh ${lessonMeta.vi}, chỉ khi kiên trì kết hợp các trụ cột cốt lõi mới có thể phát triển vững bền.`,
    },
    step7_writing: {
      prompt: `Sắp xếp các cụm từ học thuật HSK ${lessonMeta.level} thành câu luận hoàn chỉnh cho chủ đề "${lessonMeta.vi}":`,
      words: step7Words,
      correctOrder: step7Words,
    },
    step8_quiz: quizQuestions,
    step9_challenge: {
      title: `Thử thách Biên – Phiên dịch & Biện luận ${stageCfg.code}`,
      taskDesc: `Đọc to mệnh đề học thuật chuẩn ${stageCfg.code} dưới đây (hoặc luyện nói phản xạ 10 giây), đồng thời đối chiếu 3 tầng dịch thuật trong bảng Xưởng Dịch ngay bên dưới!`,
      targetPhrase: targetSpeakSentence,
      badge: `Học giả ${stageCfg.code} · Bài ${lessonMeta.id}`,
    },
  };
}

export function getHsk79LessonWithContent(lessonId) {
  const meta = getHsk79LessonMetaById(lessonId);
  if (!meta) return null;
  return synthesizeHsk79Lesson(meta);
}
