/**
 * =========================================================================
 * HANZIGO — GROUNDED RAG NHẸ TỪ CHÍNH GIÁO TRÌNH HANZIGO
 * =========================================================================
 * Bộ truy xuất tri thức cục bộ (< 20ms, 0 chi phí API ngoài):
 * 1. Tách cụm chữ Hán (1–4 ký tự) & từ khóa chủ đề HSK / ngữ pháp.
 * 2. Tra cứu trực tiếp từ:
 *    - `lookupUnifiedChineseWord` (VOCABULARY_LIST + EXTENDED_COMMON_CHARS + IDS)
 *    - `GRAMMAR_COMPENDIUM_PACK` (điểm ngữ pháp & bẫy người Việt trong src/data/materials)
 *    - `HSK_2_0_BLUEPRINTS` & `HSK_3_0_BLUEPRINTS` (quy chuẩn đề thi & thang điểm HSK 1–9)
 * 3. Giới hạn tối đa 5 mục và <= 450 tokens gắn vào `<grounding_context>`.
 */

import { lookupUnifiedChineseWord } from '../../src/services/unifiedLookupService.js';
import { getHanziDecomposition } from '../../src/data/hanziDecomposition.js';
import { GRAMMAR_COMPENDIUM_PACK } from '../../src/data/materials/grammarCompendium.js';
import { HSK_2_0_BLUEPRINTS, HSK_3_0_BLUEPRINTS } from '../../src/data/hskExamBlueprints.js';

export const MAX_GROUNDING_ITEMS = 5;
export const MAX_GROUNDING_TOKENS = 450;

/**
 * Ước lượng số tokens gọn nhẹ (1 token ~ 3.2 ký tự cho hỗn hợp Việt/Trung/Anh)
 */
export function estimateTokenCount(text) {
  const str = String(text || '');
  if (!str) return 0;
  return Math.ceil(str.length / 3.2);
}

/**
 * Tách các cụm chữ Hán (1–4 ký tự) và từ khóa chủ đề
 */
export function extractGroundingTokens(userMessage = '', selectedContext = '') {
  const combined = `${String(selectedContext || '')} ${String(userMessage || '')}`.trim();
  const hanziRaw = combined.match(/[\u4e00-\u9fa5]{1,4}/g) || [];
  const hanziClusters = [];
  const seen = new Set();

  for (const cluster of hanziRaw) {
    if (!seen.has(cluster)) {
      seen.add(cluster);
      hanziClusters.push(cluster);
    }
    if (cluster.length > 1) {
      for (const ch of Array.from(cluster)) {
        if (!seen.has(ch)) {
          seen.add(ch);
          hanziClusters.push(ch);
        }
      }
    }
  }

  const lower = combined.toLowerCase();
  const isExamBlueprintQuery =
    /hsk\s*(?:2\.0|3\.0|[1-9]|7\s*[-–]\s*9)/i.test(combined) &&
    /(thời gian|bao nhiêu phút|số câu|cấu trúc|thang điểm|điểm đỗ|quy chuẩn|kỳ thi|thi)/i.test(lower);

  const topicKeywords = [];
  const keywordCandidates = [
    '把', '被', '的', '地', '得', '了', '过', '吗', '呢', '吧', '二', '两',
    '还是', '或者', '一点儿', '有点儿', '子',
    'bổ ngữ', 'lượng từ', 'trật tự câu', 'câu chữ把', 'câu chữ被',
    'hsk 3.0', 'hsk 2.0', 'thời gian thi', 'ngữ pháp', 'gần nghĩa',
  ];
  for (const kw of keywordCandidates) {
    if (lower.includes(kw) || combined.includes(kw)) {
      topicKeywords.push(kw);
    }
  }

  return {
    hanziClusters: hanziClusters.slice(0, 6),
    topicKeywords,
    isExamBlueprintQuery,
  };
}

function formatBlueprintFact(bp, systemLabel) {
  if (!bp) return null;
  const skillParts = Object.entries(bp.skills || {})
    .filter(([, v]) => v && v.count > 0)
    .map(([k, v]) => `${k}:${v.count}câu${v.durationMinutes ? `(${v.durationMinutes}p)` : ''}`)
    .join(', ');
  return `[Quy chuẩn ${systemLabel} - ${bp.label}] Tổng ${bp.totalQuestions} câu, Thời gian ${bp.durationMinutes} phút, Thang điểm ${bp.maxScore} (Đỗ >= ${bp.passingScore}), Kỹ năng: ${skillParts}.`;
}

function lookupExamBlueprintFacts(combinedText = '', hskLevel = 'HSK 1') {
  const facts = [];
  const lower = combinedText.toLowerCase();
  const wants30 = lower.includes('3.0') || /7\s*[-–]\s*9|hsk\s*[789]/i.test(combinedText);
  const wants20 = lower.includes('2.0');

  const levelMatch = combinedText.match(/hsk\s*(7\s*[-–]\s*9|[1-9])/i);
  let targetKey = levelMatch ? `HSK ${levelMatch[1].replace(/\s+/g, '')}` : hskLevel;
  if (/HSK [789]$/.test(targetKey)) targetKey = 'HSK 7-9';

  if (wants30 || !wants20) {
    const bp30 = HSK_3_0_BLUEPRINTS[targetKey];
    if (bp30) {
      facts.push({
        sourceType: 'hsk_blueprint',
        sourceId: `hsk30:${targetKey}`,
        text: formatBlueprintFact(bp30, 'HSK 3.0'),
      });
    }
  }
  if (wants20 || (!wants30 && HSK_2_0_BLUEPRINTS[targetKey])) {
    const bp20 = HSK_2_0_BLUEPRINTS[targetKey];
    if (bp20) {
      facts.push({
        sourceType: 'hsk_blueprint',
        sourceId: `hsk20:${targetKey}`,
        text: formatBlueprintFact(bp20, 'HSK 2.0'),
      });
    }
  }
  return facts;
}

function lookupGrammarFacts(tokens) {
  const results = [];
  const needles = [...tokens.hanziClusters, ...tokens.topicKeywords].map((s) => s.toLowerCase());
  if (needles.length === 0) return results;

  for (const pack of GRAMMAR_COMPENDIUM_PACK || []) {
    const haystack = [
      pack.title,
      pack.summary,
      pack.description,
      ...(pack.tags || []),
      ...(pack.contentBlocks || []).map((b) => `${b.heading || ''} ${b.formula || ''} ${b.explanation || ''}`),
    ]
      .join(' ')
      .toLowerCase();

    const matched = needles.some((n) => haystack.includes(n));
    if (!matched) continue;

    const firstBlock = (pack.contentBlocks || []).find((b) =>
      needles.some((n) => `${b.heading || ''} ${b.formula || ''} ${b.explanation || ''}`.toLowerCase().includes(n))
    ) || pack.contentBlocks?.[0];

    const snippet = firstBlock
      ? `${firstBlock.heading || pack.title}: ${firstBlock.formula ? `${firstBlock.formula} — ` : ''}${String(firstBlock.explanation || pack.summary || '').slice(0, 160)}`
      : String(pack.summary || '').slice(0, 180);

    results.push({
      sourceType: 'grammar_compendium',
      sourceId: pack.id,
      text: `[Ngữ pháp ${pack.level}] ${snippet}`,
    });
    if (results.length >= 2) break;
  }
  return results;
}

/**
 * Truy xuất Grounded RAG nhẹ từ kho dữ liệu HanziGo (< 20ms, <= 5 mục, <= 450 tokens)
 */
export function retrieveCurriculumGrounding({
  userMessage = '',
  selectedContext = '',
  hskLevel = 'HSK 1',
} = {}) {
  const startedAt = Date.now();
  const combined = `${String(selectedContext || '')} ${String(userMessage || '')}`.trim();
  const tokens = extractGroundingTokens(userMessage, selectedContext);
  const items = [];
  const seenIds = new Set();

  const pushItem = (item) => {
    if (!item || !item.text || seenIds.has(item.sourceId) || items.length >= MAX_GROUNDING_ITEMS) return;
    seenIds.add(item.sourceId);
    items.push(item);
  };

  // 1. Quy chuẩn đề thi HSK (nếu hỏi về cấu trúc/thời gian/thang điểm)
  if (tokens.isExamBlueprintQuery) {
    for (const bpFact of lookupExamBlueprintFacts(combined, hskLevel)) {
      pushItem(bpFact);
    }
  }

  // 2. Tra từ điển & Hán-Việt chuẩn hóa (`VOCABULARY_LIST`, `EXTENDED_COMMON_CHARS`, `IDS`)
  for (const cluster of tokens.hanziClusters) {
    if (items.length >= MAX_GROUNDING_ITEMS) break;
    const entry = lookupUnifiedChineseWord(cluster);
    if (entry && entry.hanzi) {
      const hv = entry.sinoVietnamese ? ` | Âm Hán-Việt: ${entry.sinoVietnamese}` : '';
      const decomp = Array.from(cluster).length === 1 ? getHanziDecomposition(cluster) : null;
      const decompNote = decomp?.components?.length
        ? ` | Chiết tự: ${decomp.components.map((c) => `${c.char}(${c.meaningVi || c.pinyin || ''})`).join(' + ')}`
        : '';
      pushItem({
        sourceType: 'unified_dictionary',
        sourceId: `dict:${entry.hanzi}`,
        text: `[Từ điển] ${entry.hanzi} (${entry.pinyin || '—'})${hv} — Nghĩa: ${entry.meaning || ''}${decompNote}`,
      });
    }
  }

  // 3. Điểm ngữ pháp trong src/data/materials/grammarCompendium.js
  for (const gramFact of lookupGrammarFacts(tokens)) {
    pushItem(gramFact);
  }

  // Cắt gọn đảm bảo <= 450 tokens
  const acceptedLines = [];
  const header = '<grounding_context>\nChỉ thị: Ưu tiên tuyệt đối sử dụng dữ liệu trong <grounding_context> làm chuẩn; không tự bịa số liệu trái ngược.';
  const footer = '</grounding_context>';
  let runningTokens = estimateTokenCount(`${header}\n${footer}`);

  for (const item of items) {
    const line = `- ${item.text}`;
    const lineTokens = estimateTokenCount(line);
    if (runningTokens + lineTokens > MAX_GROUNDING_TOKENS) break;
    acceptedLines.push(line);
    runningTokens += lineTokens;
  }

  const groundingXml =
    acceptedLines.length > 0 ? `${header}\n${acceptedLines.join('\n')}\n${footer}` : '';

  return {
    items: items.slice(0, acceptedLines.length),
    groundingXml,
    tokenEstimate: acceptedLines.length > 0 ? runningTokens : 0,
    latencyMs: Date.now() - startedAt,
    hasGrounding: acceptedLines.length > 0,
  };
}
