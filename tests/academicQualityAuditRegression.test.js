import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ALL_180_LESSONS,
  buildSynthesizedLessonDetail,
} from '../src/features/curriculum/lessonContentSynthesizer.js';
import { HSK6_DRILLS } from '../src/data/curriculum/drills/hsk56Drills.js';
import { countCjkCharacters } from '../src/data/curriculum/lessonSkillDrillsPack.js';
import { VOCABULARY_LIST } from '../src/data/chineseData.js';
import { HSK3_EXPANSION_PACK } from '../src/data/vocab/hsk3ExpansionPack.js';
import { HSK4_EXPANSION_PART_A } from '../src/data/vocab/hsk4ExpansionPartA.js';
import { HSK4_EXPANSION_PART_B } from '../src/data/vocab/hsk4ExpansionPartB.js';
import { HSK79_VOCABULARY_ENTRIES } from '../src/data/hsk79VocabularyEntries.js';
import { HSK_7_TO_9_RAW_LEXICON } from '../src/features/curriculum/hsk7to9LexiconAndGrammarBank.js';
import { HSK_7_TO_9_LESSONS } from '../src/features/curriculum/hsk7to9CurriculumData.js';

import { HSK_1_LESSONS } from '../src/data/curriculum/hsk1Lessons.js';
import { HSK_2_LESSONS } from '../src/data/curriculum/hsk2Lessons.js';
import { HSK_3_LESSONS } from '../src/data/curriculum/hsk3Lessons.js';
import { HSK_4_LESSONS } from '../src/data/curriculum/hsk4Lessons.js';
import { HSK_5_LESSONS } from '../src/data/curriculum/hsk5Lessons.js';
import { HSK_6_LESSONS } from '../src/data/curriculum/hsk6Lessons.js';

import * as hskOfficialMod from '../src/data/hskOfficialPublicExams.js';
import * as hskMockExpMod from '../src/data/hskMockExamsExpanded.js';
import * as hskRealMod from '../src/data/hskRealExamQuestions.js';
import * as hsk6FullMod from '../src/data/hsk6FullExamData.js';
import * as hskExamsMod from '../src/data/hskExamsData.js';
import { HSK30_LEVEL1_QUESTIONS } from '../src/data/hsk30/hsk30Level1.js';
import { HSK30_LEVEL6_QUESTIONS } from '../src/data/hsk30/hsk30Level6.js';

function collectQuestions(root, seen = new Set(), out = []) {
  if (!root || typeof root !== 'object') return out;
  if (seen.has(root)) return out;
  seen.add(root);
  if (Array.isArray(root)) {
    for (const item of root) {
      if (
        item &&
        typeof item === 'object' &&
        ('options' in item || 'correctAnswer' in item || 'correct_option_index' in item) &&
        !('questions' in item) &&
        !('sections' in item)
      ) {
        out.push(item);
      } else {
        collectQuestions(item, seen, out);
      }
    }
  } else {
    for (const val of Object.values(root)) {
      if (typeof val !== 'function') collectQuestions(val, seen, out);
    }
  }
  return out;
}

test('1. Zero Internal Code & Non-CJK Leak in Dialogue zh across 180/180 lessons', () => {
  assert.equal(ALL_180_LESSONS.length, 180);

  const INTERNAL_CODE_RE = /\b(?:G-L-\d+|HSK\d-[A-Z0-9-]+)\b/i;
  const VI_DIACRITIC_RE = /[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]/i;
  const BAD_ZH_PHRASE_RE = /(?:怎么说句子|Chủ ngữ|Check-in|Check-out|\bVisa\b)/i;

  for (const lesson of ALL_180_LESSONS) {
    const det = buildSynthesizedLessonDetail(lesson.id);
    assert.ok(Array.isArray(det.dialogueLines) && det.dialogueLines.length > 0, `Missing dialogueLines for lesson ${lesson.id}`);

    for (const line of det.dialogueLines) {
      const zh = String(line.zh || '');
      const py = String(line.pinyin || '');
      const vi = String(line.vi || '');

      assert.equal(INTERNAL_CODE_RE.test(zh), false, `Internal code leaked in zh of lesson ${lesson.id}: ${zh}`);
      assert.equal(VI_DIACRITIC_RE.test(zh), false, `Vietnamese diacritics leaked in zh of lesson ${lesson.id}: ${zh}`);
      assert.equal(BAD_ZH_PHRASE_RE.test(zh), false, `Bad phrase leaked in zh of lesson ${lesson.id}: ${zh}`);
      assert.equal(INTERNAL_CODE_RE.test(py), false, `Internal code leaked in pinyin of lesson ${lesson.id}: ${py}`);
      assert.equal(INTERNAL_CODE_RE.test(vi), false, `Internal code leaked in vi of lesson ${lesson.id}: ${vi}`);
    }
  }
});

test('2. Zero Spoiled Hints in HSK 6 Options & P0 Exam Answer/Explanation Consistency', () => {
  const hsk6Sources = [
    ...collectQuestions(hskOfficialMod),
    ...collectQuestions(hskMockExpMod),
    ...collectQuestions(hskRealMod),
    ...collectQuestions(hsk6FullMod),
    ...collectQuestions(hskExamsMod),
    ...HSK30_LEVEL6_QUESTIONS,
  ].filter((q) => {
    const marker = `${q.id || ''} ${q.exam_id || ''} ${q.level || ''}`.toLowerCase();
    return marker.includes('hsk6') || marker.includes('hsk-6') || marker.includes('hsk30-l6');
  });

  assert.ok(hsk6Sources.length >= 100, 'Expected at least 100 HSK 6 questions');

  const SPOILED_HINT_RE =
    /(?:Lỗi\s+(?:thiếu|phủ định|sai|kết hợp|định ngữ|logic|hai mặt|đối ứng|khuyết|triệt tiêu|ngữ pháp|xáo trộn)|\(Lỗi\s|\(Chuẩn\)|^Thiếu chủ ngữ|^Câu đúng chuẩn|^Câu chuẩn xác|^Câu mắc lỗi|^Dễ phạm lỗi|^Sai trật tự|^Đảo ngược|^Lộn vế)/i;

  for (const q of hsk6Sources) {
    for (const opt of q.options || []) {
      if (opt && typeof opt === 'object') {
        const py = String(opt.pinyin || '');
        const tr = String(opt.translation || '');
        assert.equal(SPOILED_HINT_RE.test(py), false, `Spoiled hint in HSK 6 pinyin (${q.id}): ${py}`);
        assert.equal(SPOILED_HINT_RE.test(tr), false, `Spoiled hint in HSK 6 translation (${q.id}): ${tr}`);
      }
    }
  }

  // Verify the 6 P0 fixes explicitly
  const allExamQs = [
    ...collectQuestions(hskOfficialMod),
    ...collectQuestions(hskMockExpMod),
    ...HSK30_LEVEL1_QUESTIONS,
  ];
  const byId = new Map(allExamQs.map((q) => [q.id, q]));

  const q6Ref03 = byId.get('q-hsk6-ref-03');
  assert.ok(q6Ref03, 'q-hsk6-ref-03 must exist');
  assert.equal(q6Ref03.correct_option_index, 2);
  assert.ok(q6Ref03.options[2].pinyin.includes('yúnjìsuàn'));
  assert.equal(q6Ref03.options[2].pinyin.includes('yúnjiùsuàn'), false);
  assert.ok(q6Ref03.options[3].text.endsWith('取得成功的关键。'), 'Option D must end with 取得成功的关键。');
  assert.ok(q6Ref03.explanation.includes('Câu D'));

  const q30L1P101 = byId.get('hsk30-l1-lis-p1-01');
  assert.ok(q30L1P101.explanationVi.includes('đáp án B'));
  assert.equal(q30L1P101.explanationVi.includes('đáp án A'), false);

  const q10203 = byId.get('q-hsk1-02-03');
  assert.equal(q10203.correct_option_index, 0);
  assert.ok(q10203.explanation.includes('đáp án là A'));

  const q10204 = byId.get('q-hsk1-02-04');
  assert.equal(q10204.correct_option_index, 1);
  assert.ok(q10204.explanation.includes('Phương án đúng là B'));

  const q20204 = byId.get('q-hsk2-02-04');
  assert.equal(q20204.correct_option_index, 1);
  assert.ok(q20204.explanation.includes('đáp án là B'));

  const q20205 = byId.get('q-hsk2-02-05');
  assert.equal(q20205.correct_option_index, 1);
  assert.equal(q20205.options[1].pinyin, 'Duō hē shuǐ, xiūxi');
  assert.ok(q20205.explanation.includes('Phương án đúng là B'));
});

test('3. Zero Known Typo Regression (Pinyin, Sino-Vietnamese, Idioms)', () => {
  const bingguan = HSK3_EXPANSION_PACK.filter((w) => JSON.stringify(w).includes('bīngguǎn'));
  assert.equal(bingguan.length, 0, 'bīngguǎn typo must not exist');
  const binEntry = HSK3_EXPANSION_PACK.find((w) => w.id === 'v-hsk3-exp-001');
  assert.equal(binEntry?.pinyin, 'bīnguǎn');

  const gouEntry = HSK4_EXPANSION_PART_A.find((w) => w.id === 'v-hsk4-exp-137');
  assert.ok(gouEntry?.examplePinyin.includes("yú'é"), 'yú\'é apostrophe must be present');

  assert.equal(HSK_7_TO_9_RAW_LEXICON['韧性'].startsWith('rènxìng|'), true);
  const l122 = HSK_7_TO_9_LESSONS.find((l) => l.id === 122);
  assert.ok(l122?.pinyin.includes('rènxìng'));
  assert.equal(l122?.pinyin.includes('rìnxìng'), false);

  const guiju = VOCABULARY_LIST.find((w) => w.id === 575);
  assert.equal(guiju?.example?.pinyin, 'Cānzhuō shang de guīju suīrán duō, dàn yě tǐxiàn le chuántǒng lǐyí.');

  const buyilehuVocab = HSK79_VOCABULARY_ENTRIES.find((w) => w.id === 984);
  assert.equal(buyilehuVocab?.hanviet, 'BẤT DIỆC LẠC HỒ');
  assert.equal(buyilehuVocab?.mnemonic.includes('BẤT DIỆC LẠC HỒ'), true);
  assert.equal(HSK_7_TO_9_RAW_LEXICON['不亦乐乎'].includes('BẤT DIỆC LẠC HỒ'), true);

  assert.equal(HSK6_DRILLS['l-604'].faultySentence.options[3].includes('塞翁失马'), true);
  assert.equal(HSK6_DRILLS['l-604'].faultySentence.options[3].includes('赛翁失马'), false);
  assert.equal(HSK6_DRILLS['l-604'].faultySentence.options[3].includes('切忌不要'), true);
  assert.equal(HSK6_DRILLS['l-620'].faultySentence.options[1].includes('也巩固了学术思辨能力。'), true);
});

test('4. HSK 6 Summary Drill Passage (>= 250 CJK) & Model Summary (100..150 CJK) Guard', () => {
  const entries = Object.entries(HSK6_DRILLS);
  assert.equal(entries.length, 20);

  for (const [lid, drill] of entries) {
    const srcCjk = countCjkCharacters(drill.summaryDrill.sourcePassageZh);
    const modCjk = countCjkCharacters(drill.summaryDrill.modelSummaryZh);
    assert.ok(srcCjk >= 250, `${lid} sourcePassageZh CJK (${srcCjk}) must be >= 250`);
    assert.ok(modCjk >= 100 && modCjk <= 150, `${lid} modelSummaryZh CJK (${modCjk}) must be in 100..150`);
  }
});

test('5. Balanced step8_quiz Distribution across all 240 HSK 1-6 Questions', () => {
  const allLessons = [
    ...HSK_1_LESSONS,
    ...HSK_2_LESSONS,
    ...HSK_3_LESSONS,
    ...HSK_4_LESSONS,
    ...HSK_5_LESSONS,
    ...HSK_6_LESSONS,
  ];
  const dist = { 0: 0, 1: 0, 2: 0, 3: 0 };
  let total = 0;

  for (const lesson of allLessons) {
    for (const q of lesson.step8_quiz || []) {
      total += 1;
      assert.equal(Array.isArray(q.options) && q.options.length, 4, `${q.id} must have 4 options`);
      assert.equal(new Set(q.options).size, 4, `${q.id} options must be unique`);
      assert.ok([0, 1, 2, 3].includes(q.correctIndex), `${q.id} must have valid correctIndex`);
      dist[q.correctIndex] += 1;
    }
  }

  assert.equal(total, 240);
  for (const idx of [0, 1, 2, 3]) {
    const pct = (dist[idx] / total) * 100;
    assert.ok(pct >= 20 && pct <= 30, `Option ${idx} percentage (${pct.toFixed(1)}%) out of 20%-30% band`);
  }
  assert.deepEqual(dist, { 0: 60, 1: 60, 2: 60, 3: 60 });
});

test('6. Zero Boilerplate HSK 7-9 Examples & Full Target/Pinyin/Prefix Quality', () => {
  assert.equal(HSK79_VOCABULARY_ENTRIES.length, 196);

  const BOILERPLATE_RE =
    /(本报告重点分析了|在专业实践中，我们需要不断|这句话精准地诠释了|在正式论述中|这种观点表达得十分)/;
  const RAW_PINYIN_RE =
    /\b(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ang|eng|ing|ong|ian|iao|uai|uan|ai|ei|ao|ou|an|en|in|un|ia|ie|iu|ua|uo|ui|er|[aeiouv])[1-5]\b/i;
  const EN_LEAK_RE =
    /(?<![\p{L}\p{M}])(?:the|of|and|with|measure word|classifier|abbr\.?|lit\.|from|into|about|which|that|this)(?![\p{L}\p{M}])/iu;

  const prefixCounts = new Map();

  for (const entry of HSK79_VOCABULARY_ENTRIES) {
    const exHz = String(entry.example?.hanzi || '');
    const exPy = String(entry.example?.pinyin || '');
    const exVi = String(entry.example?.meaning || '');

    assert.equal(BOILERPLATE_RE.test(exHz), false, `Boilerplate remains on ${entry.id} (${entry.hanzi}): ${exHz}`);
    assert.equal(exHz.includes(entry.hanzi), true, `Example missing target hanzi on ${entry.id} (${entry.hanzi})`);
    assert.equal(RAW_PINYIN_RE.test(exPy), false, `Raw numbered pinyin on ${entry.id}: ${exPy}`);
    assert.equal(EN_LEAK_RE.test(exVi), false, `English leak on ${entry.id}: ${exVi}`);
    assert.ok(exPy.length >= 6 && exVi.length >= 10, `Incomplete example on ${entry.id}`);

    const prefix = exHz.replace(/[“”《》、，。：？！\s]/g, '').slice(0, 10);
    prefixCounts.set(prefix, (prefixCounts.get(prefix) || 0) + 1);
  }

  for (const [prefix, count] of prefixCounts.entries()) {
    assert.ok(count <= 3, `Example opening prefix "${prefix}" repeated ${count} times (> 3)`);
  }
});

test('7. P1, HSK 7-9 & Core Traditional Chinese Accuracy & Context Guard', () => {
  const p1All = [...HSK3_EXPANSION_PACK, ...HSK4_EXPANSION_PART_A, ...HSK4_EXPANSION_PART_B];
  assert.equal(p1All.length, 667);

  const p1Converted = p1All.filter((w) => w.traditional && w.traditional !== w.hanzi);
  const p1Pct = (p1Converted.length / p1All.length) * 100;
  assert.ok(p1Pct >= 53, `Expected P1 natural traditional conversion >= 53%, got ${p1Pct.toFixed(2)}%`);

  const h79Converted = HSK79_VOCABULARY_ENTRIES.filter((w) => w.traditional && w.traditional !== w.hanzi);
  const h79Pct = (h79Converted.length / HSK79_VOCABULARY_ENTRIES.length) * 100;
  assert.ok(h79Pct >= 64, `Expected HSK 7-9 traditional conversion >= 64%, got ${h79Pct.toFixed(2)}%`);

  const UNCONVERTED_SIMP_ONLY_RE =
    /[万业东严为举么乐书乱于产亲仅从价众优伙会传伤体儿养册农况减几则刚别剧办务动励劲区单卫却厅厕厨参发变叶员响园围图坏声处够头奋学实宾对将尝尽层师带帮广应开弹当彻忆怀怜总恼戏户扫扬护担挂换据断无旧时暂术机杂条来极标样桥楼欢气污济浓温满灯点炼烟烦热爱爷环现电盐盘码硕确礼积签红约级纪线细经结绝继续绿网联肃脚脱脸艺节获蓝补衬袜见观规视觉认讨记讲许论证评识词诚话该详语误说请调谅谈谊谢败账货质购贷费赚赛赢赶较车转轻达过运还进远连适选遗邮采释针钢钥钱键锻镜长间闻队阳际陆险随难静页顺须顾饱饼饿馆马验骗鲜黄齐龄兴种国边丢础]/;

  for (const entry of [...p1All, ...HSK79_VOCABULARY_ENTRIES]) {
    assert.ok(entry.traditional && entry.traditional.length === entry.hanzi.length, `Missing/mismatched traditional on ${entry.id}`);
    assert.equal(
      UNCONVERTED_SIMP_ONLY_RE.test(entry.traditional),
      false,
      `Unconverted simplified character found in traditional for ${entry.id} (${entry.hanzi} -> ${entry.traditional})`
    );
  }

  const allLookup = new Map([...VOCABULARY_LIST, ...p1All].map((w) => [w.hanzi, w.traditional]));
  const expectedTrad = {
    头发: '頭髮',
    理发: '理髮',
    出发: '出發',
    发现: '發現',
    面包: '麵包',
    见面: '見面',
    对面: '對面',
    方面: '方面',
    干净: '乾淨',
    饼干: '餅乾',
    以后: '以後',
    后来: '後來',
    复习: '複習',
    复杂: '複雜',
    关系: '關係',
    宾馆: '賓館',
    历史: '歷史',
    轻松: '輕鬆',
    准备: '準備',
    标准: '標準',
    爱护: '愛護',
    环境: '環境',
    锻炼: '鍛鍊',
    照相机: '照相機',
    周末: '週末',
    周围: '周圍',
    占线: '佔線',
    占比: '占比',
    因地制宜: '因地制宜',
  };

  for (const [hz, expected] of Object.entries(expectedTrad)) {
    assert.equal(allLookup.get(hz) ?? HSK79_VOCABULARY_ENTRIES.find((e) => e.hanzi === hz)?.traditional, expected, `Context traditional mismatch for ${hz}`);
  }
});

test('8. Zero ID Drift across P1 Expansion Packs and HSK 7-9 Vocabulary Entries', () => {
  assert.equal(HSK3_EXPANSION_PACK.length, 187);
  HSK3_EXPANSION_PACK.forEach((w, idx) => {
    assert.equal(w.id, `v-hsk3-exp-${String(idx + 1).padStart(3, '0')}`);
  });

  assert.equal(HSK4_EXPANSION_PART_A.length, 240);
  HSK4_EXPANSION_PART_A.forEach((w, idx) => {
    assert.equal(w.id, `v-hsk4-exp-${String(idx + 1).padStart(3, '0')}`);
  });

  assert.equal(HSK4_EXPANSION_PART_B.length, 240);
  HSK4_EXPANSION_PART_B.forEach((w, idx) => {
    assert.equal(w.id, `v-hsk4-exp-${String(idx + 241).padStart(3, '0')}`);
  });

  assert.equal(HSK79_VOCABULARY_ENTRIES.length, 196);
  const ids = HSK79_VOCABULARY_ENTRIES.map((w) => w.id);
  assert.equal(ids[0], 845);
  assert.equal(ids[ids.length - 1], 1041);
  assert.equal(new Set(ids).size, 196);
  assert.equal(ids.includes(1018), false);
});
