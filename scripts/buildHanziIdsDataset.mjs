#!/usr/bin/env node
/**
 * =========================================================================
 * HANZIGO — MAKE ME A HANZI ETL PIPELINE (`public/data/hanzi-ids-3000.json`)
 * =========================================================================
 * Tổng hợp tập hợp nhất (Union):
 *   1. 100% chữ Hán trong kho từ vựng, 180 bài học & ngân hàng đề thi HanziGo (1.356+ chữ từ vựng)
 *   2. Bộ 3.000 chữ Hán chuẩn HSK 3.0 (GF 0025-2021)
 * đối chiếu với Make Me a Hanzi (dictionary.txt, giấy phép LGPL / Arphic Public License)
 * và bảng âm Hán-Việt đã hiệu đính của HanziGo (không bê chuỗi tiếng Anh).
 *
 * Cách dùng:
 *   npm run data:build-ids
 *   node scripts/buildHanziIdsDataset.mjs --input <path-hsk30> --mmah <path-dictionary.txt>
 * =========================================================================
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';

import { VOCABULARY_LIST } from '../src/data/chineseData.js';
import { FUNCTION_WORDS_VOCAB_LIST } from '../src/data/functionWordsData.js';
import { HSK79_VOCABULARY_ENTRIES } from '../src/data/hsk79VocabularyEntries.js';
import { HSK3_EXPANSION_PACK } from '../src/data/vocab/hsk3ExpansionPack.js';
import { HSK4_EXPANSION_PART_A } from '../src/data/vocab/hsk4ExpansionPartA.js';
import { HSK4_EXPANSION_PART_B } from '../src/data/vocab/hsk4ExpansionPartB.js';
import { EXTENDED_COMMON_CHARS } from '../src/data/commonCharactersDict.js';
import { KANGXI_RADICALS } from '../src/data/radicalsData.js';
import { HANZI_DECOMPOSITION_DATABASE } from '../src/data/hanziDecomposition.js';
import { HSK_120_LESSONS } from '../src/features/curriculum/hsk120CurriculumData.js';
import { HSK_7_TO_9_LESSONS } from '../src/features/curriculum/hsk7to9CurriculumData.js';
import { RAW_LEXICON_ENTRIES } from '../src/features/curriculum/hsk120LexiconBank.js';
import { HSK_7_TO_9_RAW_LEXICON } from '../src/features/curriculum/hsk7to9LexiconAndGrammarBank.js';
import { HSK79_VOCAB_GLOSSARY } from '../src/features/curriculum/hsk79VocabGlossary.js';

const ROOT_DIR = process.cwd();
const OUTPUT_PATH = path.join(ROOT_DIR, 'public', 'data', 'hanzi-ids-3000.json');
const CACHE_DIR = path.join(os.tmpdir(), 'hanzigo-ids-etl-cache');

const MMAH_DICTIONARY_URL =
  'https://raw.githubusercontent.com/skishore/makemeahanzi/master/dictionary.txt';

const HSK30_HANZI_SOURCES = [
  { file: 'HSK 1.txt', level: 1 },
  { file: 'HSK 2.txt', level: 2 },
  { file: 'HSK 3.txt', level: 3 },
  { file: 'HSK 4.txt', level: 4 },
  { file: 'HSK 5.txt', level: 5 },
  { file: 'HSK 6.txt', level: 6 },
  { file: 'HSK 7-9.txt', level: 7 },
];

const CJK_CHAR_RE = /[\u4e00-\u9fff]/;
const CJK_GLOBAL_RE = /[\u4e00-\u9fff]/g;
const IDS_OPERATOR_RE = /[\u2ff0-\u2ffb]/g;

// Bổ sung ánh xạ bộ thủ mở rộng từ Make Me a Hanzi về bộ thủ Khang Hy chuẩn
const RADICAL_CANONICAL_FALLBACK = {
  '⺀': '冫',
  '⺈': '刀',
  '⺊': '卜',
  '⺼': '月',
  '㔾': '卩',
  '丬': '爿',
  '兀': '儿',
  '刁': '刀',
  '民': '氏',
  '炏': '火',
  '罓': '网',
  '羋': '羊',
  '肀': '聿',
  '虎': '虍',
  '訁': '言',
  '阝': '阝',
  '釒': '金',
  '龶': '生',
  '乀': '丶',
  '牜': '牛',
};

// Dữ liệu bổ sung thủ công cho các nét/bộ thủ đặc biệt không có trong dictionary.txt
const MANUAL_MMAH_SUPPLEMENTS = {
  '乀': {
    character: '乀',
    radical: '丶',
    decomposition: '乀',
    etymology: { type: 'pictographic' },
  },
  '牜': {
    character: '牜',
    radical: '牛',
    decomposition: '牜',
    etymology: { type: 'pictographic' },
  },
};

function parseCliArgs(argv) {
  const args = { input: null, mmah: null, noCache: false };
  for (let i = 2; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--input' && argv[i + 1]) {
      args.input = path.resolve(argv[i + 1]);
      i += 1;
    } else if (token === '--mmah' && argv[i + 1]) {
      args.mmah = path.resolve(argv[i + 1]);
      i += 1;
    } else if (token === '--no-cache') {
      args.noCache = true;
    }
  }
  return args;
}

async function fetchTextWithCache(url, cacheName, { noCache = false } = {}) {
  const cachePath = path.join(CACHE_DIR, cacheName);
  if (!noCache && fs.existsSync(cachePath)) {
    return fs.readFileSync(cachePath, 'utf8');
  }

  const res = await fetch(url, {
    headers: { 'User-Agent': 'HanziGo-IDS-ETL/1.0' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} khi tải ${url}`);
  }
  const text = await res.text();
  if (!noCache) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(cachePath, text, 'utf8');
  }
  return text;
}

function mapIdsFirstOpToCompactCode(decomposition) {
  const first = Array.from(String(decomposition || '').trim())[0] || '';
  if (first === '⿰') return 'lr';
  if (first === '⿱') return 'tb';
  if (first === '⿲') return 'lcr';
  if (first === '⿳') return 'tmb';
  if (first === '⿴') return 'full';
  if (first === '⿵' || first === '⿶' || first === '⿷' || first === '⿸' || first === '⿹' || first === '⿺') {
    return 'surround';
  }
  if (first === '⿻') return 'overlay';
  return 'single';
}

function extractDirectComponents(decomposition, radical, fallbackChar) {
  const clean = String(decomposition || '')
    .replace(IDS_OPERATOR_RE, '')
    .replace(/[？?\s\u0000-\u007f]/g, '');
  const seen = new Set();
  const list = [];
  for (const ch of Array.from(clean)) {
    if (!seen.has(ch)) {
      seen.add(ch);
      list.push(ch);
    }
  }
  if (list.length > 0) return list;
  if (radical && !seen.has(radical) && !/[？?\s\u0000-\u007f]/.test(radical)) {
    return [radical];
  }
  return [fallbackChar];
}

function cleanSingleComponentChar(value) {
  const arr = Array.from(String(value || '').trim()).filter(
    (ch) => ch !== '？' && ch !== '?' && !/[\u0000-\u007f]/.test(ch) && !IDS_OPERATOR_RE.test(ch)
  );
  return arr[0] || '';
}

function normalizeSinoVietnameseToken(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw
    .replace(/\([^)]*\)/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .trim();
  if (!cleaned || /[0-9a-z]*[/?,;]|·/.test(cleaned)) {
    return '';
  }
  // Bỏ qua các nhãn giải thích dài không phải âm Hán-Việt đơn âm tiết
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length !== 1) return '';
  const word = words[0];
  if (word.length > 14 || /[\u4e00-\u9fff]/.test(word)) return '';
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function buildAuditedSinoVietnameseMap() {
  const hvMap = new Map();

  // 1. Ưu tiên cao nhất: Bảng chữ đơn mở rộng đã hiệu đính của HanziGo
  for (const [ch, entry] of Object.entries(EXTENDED_COMMON_CHARS || {})) {
    if (!CJK_CHAR_RE.test(ch) || !entry?.hanviet) continue;
    const norm = normalizeSinoVietnameseToken(entry.hanviet);
    if (norm) hvMap.set(ch, norm);
  }

  // 2. 214 Bộ thủ Khang Hy chuẩn (đồng bộ 子 = Tử)
  for (const rad of KANGXI_RADICALS || []) {
    if (!rad?.radical || !rad?.hanviet) continue;
    if (CJK_CHAR_RE.test(rad.radical) && !hvMap.has(rad.radical)) {
      const norm = normalizeSinoVietnameseToken(rad.hanviet);
      if (norm) hvMap.set(rad.radical, norm);
    }
  }
  // Bảo đảm cứng 子 = Tử
  hvMap.set('子', 'Tử');

  // 3. Từ điển chiết tự thủ công (các thành phần có char đơn & hanviet)
  for (const [ch, item] of Object.entries(HANZI_DECOMPOSITION_DATABASE || {})) {
    if (!item?.components) continue;
    for (const comp of item.components) {
      if (comp?.char && Array.from(comp.char).length === 1 && CJK_CHAR_RE.test(comp.char)) {
        if (!hvMap.has(comp.char) && comp.hanviet) {
          const norm = normalizeSinoVietnameseToken(comp.hanviet);
          if (norm) hvMap.set(comp.char, norm);
        }
      }
    }
    if (item.components.length === 1 && item.components[0]?.char === ch && item.components[0]?.hanviet && !hvMap.has(ch)) {
      const norm = normalizeSinoVietnameseToken(item.components[0].hanviet);
      if (norm) hvMap.set(ch, norm);
    }
  }

  // 4. Kho từ vựng chính & gói mở rộng (ưu tiên mục từ đơn trước, sau đó tách từng âm tiết của từ ghép)
  const allVocab = [
    ...(VOCABULARY_LIST || []),
    ...(FUNCTION_WORDS_VOCAB_LIST || []),
    ...(HSK3_EXPANSION_PACK || []),
    ...(HSK4_EXPANSION_PART_A || []),
    ...(HSK4_EXPANSION_PART_B || []),
    ...(HSK79_VOCABULARY_ENTRIES || []),
  ];

  for (const item of allVocab) {
    const hanzi = String(item?.hanzi || '').trim();
    const chars = Array.from(hanzi);
    const hvRaw = String(item?.hanviet || '').replace(/\([^)]*\)/g, '').trim();
    if (chars.length === 1 && CJK_CHAR_RE.test(chars[0]) && !hvMap.has(chars[0])) {
      const norm = normalizeSinoVietnameseToken(hvRaw.split(/[/,;]/)[0]);
      if (norm) hvMap.set(chars[0], norm);
    }
  }

  for (const item of allVocab) {
    const hanzi = String(item?.hanzi || '').trim();
    const chars = Array.from(hanzi);
    if (chars.length < 2 || chars.some((c) => !CJK_CHAR_RE.test(c))) continue;
    const hvRaw = String(item?.hanviet || '').replace(/\([^)]*\)/g, '').trim();
    if (!hvRaw || /[/,;·]/.test(hvRaw)) continue;
    const hvParts = hvRaw.split(/\s+/).filter(Boolean);
    if (hvParts.length !== chars.length) continue;
    for (let i = 0; i < chars.length; i += 1) {
      if (!hvMap.has(chars[i])) {
        const norm = normalizeSinoVietnameseToken(hvParts[i]);
        if (norm) hvMap.set(chars[i], norm);
      }
    }
  }

  // 5. Từ điển bài học HSK 1-9
  for (const [word, raw] of Object.entries(HSK_7_TO_9_RAW_LEXICON || {})) {
    const chars = Array.from(word);
    if (chars.some((c) => !CJK_CHAR_RE.test(c))) continue;
    const hvRaw = String(raw || '').split('|')[1] || '';
    const hvParts = hvRaw.replace(/\([^)]*\)/g, '').trim().split(/\s+/).filter(Boolean);
    if (hvParts.length === chars.length) {
      for (let i = 0; i < chars.length; i += 1) {
        if (!hvMap.has(chars[i])) {
          const norm = normalizeSinoVietnameseToken(hvParts[i]);
          if (norm) hvMap.set(chars[i], norm);
        }
      }
    }
  }

  for (const [word, entry] of Object.entries(RAW_LEXICON_ENTRIES || {})) {
    const chars = Array.from(word);
    if (chars.some((c) => !CJK_CHAR_RE.test(c))) continue;
    const hvRaw = String(entry?.hanviet || '').replace(/\([^)]*\)/g, '').trim();
    const hvParts = hvRaw.split(/\s+/).filter(Boolean);
    if (hvParts.length === chars.length) {
      for (let i = 0; i < chars.length; i += 1) {
        if (!hvMap.has(chars[i])) {
          const norm = normalizeSinoVietnameseToken(hvParts[i]);
          if (norm) hvMap.set(chars[i], norm);
        }
      }
    }
  }

  return hvMap;
}

function collectRepoCharacters() {
  const repoVocabChars = new Set();
  const repoAllChars = new Set();

  const addText = (text, targetSet) => {
    for (const match of String(text || '').matchAll(CJK_GLOBAL_RE)) {
      targetSet.add(match[0]);
    }
  };

  const allVocab = [
    ...(VOCABULARY_LIST || []),
    ...(FUNCTION_WORDS_VOCAB_LIST || []),
    ...(HSK3_EXPANSION_PACK || []),
    ...(HSK4_EXPANSION_PART_A || []),
    ...(HSK4_EXPANSION_PART_B || []),
    ...(HSK79_VOCABULARY_ENTRIES || []),
  ];

  for (const item of allVocab) {
    addText(item?.hanzi, repoVocabChars);
    addText(item?.hanzi, repoAllChars);
    addText(item?.example?.hanzi, repoAllChars);
  }

  for (const lesson of [...(HSK_120_LESSONS || []), ...(HSK_7_TO_9_LESSONS || [])]) {
    addText(JSON.stringify(lesson), repoAllChars);
  }

  for (const key of Object.keys(HSK_7_TO_9_RAW_LEXICON || {})) addText(key, repoAllChars);
  for (const key of Object.keys(RAW_LEXICON_ENTRIES || {})) addText(key, repoAllChars);
  for (const key of Object.keys(HSK79_VOCAB_GLOSSARY || {})) addText(key, repoAllChars);

  const staticContentFiles = [
    'src/data/curriculum/hsk1Lessons.js',
    'src/data/curriculum/hsk2Lessons.js',
    'src/data/curriculum/hsk3Lessons.js',
    'src/data/curriculum/hsk4Lessons.js',
    'src/data/curriculum/hsk5Lessons.js',
    'src/data/curriculum/hsk6Lessons.js',
    'src/data/hskExamsData.js',
    'src/data/hskMockExamsExpanded.js',
    'src/data/hskOfficialPublicExams.js',
    'src/data/hsk6FullExamData.js',
    'src/data/hsk20FullExpansion.js',
    'src/data/hsk30/hsk30Level1.js',
    'src/data/hsk30/hsk30Level2.js',
    'src/data/hsk30/hsk30Level3.js',
    'src/data/hsk30/hsk30Level4.js',
    'src/data/hsk30/hsk30Level5.js',
    'src/data/hsk30/hsk30Level6.js',
    'src/data/hsk30/hsk30Level7to9.js',
  ];

  for (const relPath of staticContentFiles) {
    const absPath = path.join(ROOT_DIR, relPath);
    if (fs.existsSync(absPath)) {
      addText(fs.readFileSync(absPath, 'utf8'), repoAllChars);
    }
  }

  return { repoVocabChars, repoAllChars };
}

async function loadHsk30HanziMap(cliArgs) {
  const hsk3LevelMap = new Map();

  if (cliArgs.input) {
    const stat = fs.statSync(cliArgs.input);
    if (stat.isDirectory()) {
      for (const { file, level } of HSK30_HANZI_SOURCES) {
        const filePath = path.join(cliArgs.input, file);
        if (!fs.existsSync(filePath)) continue;
        const txt = fs.readFileSync(filePath, 'utf8');
        for (const match of txt.matchAll(CJK_GLOBAL_RE)) {
          if (!hsk3LevelMap.has(match[0])) hsk3LevelMap.set(match[0], level);
        }
      }
    } else {
      const txt = fs.readFileSync(cliArgs.input, 'utf8');
      for (const line of txt.split(/\r?\n/)) {
        const m = line.match(CJK_CHAR_RE);
        if (!m) continue;
        const lvMatch = line.match(/\b([1-9])\b/);
        const lv = lvMatch ? Number(lvMatch[1]) : 1;
        if (!hsk3LevelMap.has(m[0])) hsk3LevelMap.set(m[0], lv);
      }
    }
    return hsk3LevelMap;
  }

  for (const { file, level } of HSK30_HANZI_SOURCES) {
    const url =
      'https://raw.githubusercontent.com/krmanik/HSK-3.0/main/' +
      encodeURIComponent('New HSK (2021)') +
      '/' +
      encodeURIComponent('HSK Hanzi') +
      '/' +
      encodeURIComponent(file);
    const cacheName = `hsk30_${file.replace(/\s+/g, '_')}`;
    const txt = await fetchTextWithCache(url, cacheName, { noCache: cliArgs.noCache });
    for (const match of txt.matchAll(CJK_GLOBAL_RE)) {
      if (!hsk3LevelMap.has(match[0])) {
        hsk3LevelMap.set(match[0], level);
      }
    }
  }

  return hsk3LevelMap;
}

async function loadMakeMeAHanziMap(cliArgs) {
  const dictText = cliArgs.mmah
    ? fs.readFileSync(cliArgs.mmah, 'utf8')
    : await fetchTextWithCache(MMAH_DICTIONARY_URL, 'mmah_dictionary.txt', {
        noCache: cliArgs.noCache,
      });

  const mmahMap = new Map();
  for (const line of dictText.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const item = JSON.parse(line);
    if (item?.character) {
      mmahMap.set(item.character, item);
    }
  }
  return mmahMap;
}

function buildCompactEntry(char, mmah, hskLevel, hvMap) {
  const manual = HANZI_DECOMPOSITION_DATABASE[char];
  const rawRadical = cleanSingleComponentChar(mmah?.radical) || RADICAL_CANONICAL_FALLBACK[char] || char;
  let d = String(mmah?.decomposition || '').trim();
  if (!d || d === '？' || d === '?') {
    d = manual?.ids && manual.ids !== '？' ? manual.ids : char;
  }

  const s = mapIdsFirstOpToCompactCode(d);
  const c = extractDirectComponents(d, rawRadical, char);

  const etyTypeRaw = mmah?.etymology?.type;
  const t =
    etyTypeRaw === 'pictophonetic'
      ? 'ph'
      : etyTypeRaw === 'ideographic'
        ? 'i'
        : etyTypeRaw === 'pictographic'
          ? 'p'
          : undefined;

  const entry = {
    r: rawRadical,
    d,
    s,
    c,
  };

  if (t) {
    entry.t = t;
    if (t === 'ph') {
      const sem = cleanSingleComponentChar(mmah?.etymology?.semantic);
      const pho = cleanSingleComponentChar(mmah?.etymology?.phonetic);
      if (sem) entry.sem = sem;
      if (pho) entry.pho = pho;
    }
  }

  const hv = hvMap.get(char);
  if (hv) entry.hv = hv;
  if (hskLevel) entry.lv = hskLevel;

  return entry;
}

function runSelfAudit({ payload, repoVocabChars, repoAllChars, hsk3LevelMap, matchedMmahCount }) {
  const entries = payload.entries;
  const entryKeys = Object.keys(entries);

  const missingVocab = [...repoVocabChars].filter((ch) => !entries[ch]);
  const missingRepoAll = [...repoAllChars].filter((ch) => !entries[ch]);
  const missingHsk30 = [...hsk3LevelMap.keys()].filter((ch) => !entries[ch]);

  if (missingVocab.length > 0) {
    throw new Error(`Thiếu ${missingVocab.length} chữ từ vựng hiện có: ${missingVocab.slice(0, 10).join(', ')}`);
  }
  if (missingRepoAll.length > 0) {
    throw new Error(`Thiếu ${missingRepoAll.length} chữ bài học/đề thi: ${missingRepoAll.slice(0, 10).join(', ')}`);
  }
  if (missingHsk30.length > 0) {
    throw new Error(`Thiếu ${missingHsk30.length} chữ HSK 3.0: ${missingHsk30.slice(0, 10).join(', ')}`);
  }
  if (entryKeys.length < 3000) {
    throw new Error(`Tổng số chữ xuất ra (${entryKeys.length}) nhỏ hơn ngưỡng >= 3000`);
  }

  // Bảo đảm 0 chuỗi tiếng Anh lọt vào payload.entries
  const serializedEntries = JSON.stringify(entries);
  const englishLeakRe =
    /(?<![\p{L}\p{M}])(?:to|the|of|and|with|measure word|classifier|phonetic|semantic|pictograph|ideograph|abbr|lit\.)(?![\p{L}\p{M}])/iu;
  for (const ch of entryKeys) {
    const item = entries[ch];
    if (!item.r || !item.d || !item.s || !Array.isArray(item.c) || item.c.length === 0) {
      throw new Error(`Mục từ '${ch}' thiếu trường bắt buộc (r/d/s/c)`);
    }
    if (item.c.some((part) => part === '？' || part === '?' || /[A-Za-z]/.test(part))) {
      throw new Error(`Mục từ '${ch}' chứa thành phần không hợp lệ: ${JSON.stringify(item.c)}`);
    }
    if (item.hv && englishLeakRe.test(item.hv)) {
      throw new Error(`Mục từ '${ch}' có hv nghi ngờ tiếng Anh: ${item.hv}`);
    }
  }
  if (/\b(measure word|classifier|phonetic|semantic|pictograph)\b/i.test(serializedEntries)) {
    throw new Error('Phát hiện từ khóa tiếng Anh Make Me a Hanzi lọt vào entries JSON');
  }

  const rawJson = JSON.stringify(payload);
  const rawBytes = Buffer.byteLength(rawJson, 'utf8');
  const gzipBytes = zlib.gzipSync(rawJson).length;

  console.log('=== HANZIGO IDS 3000 ETL SELF-AUDIT ===');
  console.log(`- Tổng chữ mục tiêu (Union): ${entryKeys.length}`);
  console.log(`- Khớp trực tiếp Make Me a Hanzi: ${matchedMmahCount} / ${entryKeys.length}`);
  console.log(`- Phủ chữ từ vựng HanziGo hiện có: ${repoVocabChars.size} / ${repoVocabChars.size} (100%)`);
  console.log(`- Phủ toàn bộ kho chữ (Từ vựng + Bài học + Đề thi): ${repoAllChars.size} / ${repoAllChars.size} (100%)`);
  console.log(`- Phủ danh sách HSK 3.0 nguồn gốc: ${hsk3LevelMap.size} / ${hsk3LevelMap.size} (100%)`);
  console.log(`- Tiếng Anh lọt từ Make Me a Hanzi: 0`);
  console.log(`- Dung lượng raw: ${(rawBytes / 1024).toFixed(2)} KB`);
  console.log(`- Dung lượng gzip: ${(gzipBytes / 1024).toFixed(2)} KB (mục tiêu <= 90 KB)`);

  if (gzipBytes / 1024 > 90) {
    throw new Error(`Dung lượng gzip ${(gzipBytes / 1024).toFixed(2)} KB vượt trần 90 KB!`);
  }
}

async function main() {
  const cliArgs = parseCliArgs(process.argv);

  const [{ repoVocabChars, repoAllChars }, hsk3LevelMap, mmahMap, hvMap] = await Promise.all([
    Promise.resolve(collectRepoCharacters()),
    loadHsk30HanziMap(cliArgs),
    loadMakeMeAHanziMap(cliArgs),
    Promise.resolve(buildAuditedSinoVietnameseMap()),
  ]);

  const targetUnion = new Set([...repoAllChars, ...hsk3LevelMap.keys()]);
  const sortedChars = [...targetUnion].sort((a, b) => a.codePointAt(0) - b.codePointAt(0));

  const entries = {};
  let matchedMmahCount = 0;

  for (const ch of sortedChars) {
    const mmah = mmahMap.get(ch) || MANUAL_MMAH_SUPPLEMENTS[ch] || null;
    if (mmahMap.has(ch)) matchedMmahCount += 1;
    entries[ch] = buildCompactEntry(ch, mmah, hsk3LevelMap.get(ch) || null, hvMap);
  }

  const payload = {
    version: '1.0.0',
    license: 'Make Me a Hanzi / Arphic Public License',
    totalChars: sortedChars.length,
    generatedAt: new Date().toISOString(),
    entries,
  };

  runSelfAudit({
    payload,
    repoVocabChars,
    repoAllChars,
    hsk3LevelMap,
    matchedMmahCount,
  });

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload), 'utf8');
  console.log(`✅ Đã xuất tệp tĩnh: ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error('❌ ETL buildHanziIdsDataset thất bại:', err);
  process.exit(1);
});
