import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  sanitizeInternalReturnHash,
  buildWritingPracticeHash,
  parseWritingPracticeHash,
} from '../src/utils/hanziWritingEngine.ts';
import {
  parseHashRoute,
  resolveActiveNavKey,
  CORE_TREE_ITEMS,
} from '../src/components/navigation/navTreeConfig.js';

const ROOT = process.cwd();

function readRel(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

describe('Writing Deep-Link Integration (LessonPage & VocabularyPage -> #writing?chars=...)', () => {
  it('1. round-trips buildWritingPracticeHash and parseWritingPracticeHash with compound words, junk filtering, and 30-char cap', () => {
    const hash1 = buildWritingPracticeHash({
      chars: '宾馆 abc 123 锻炼身体!',
      lessonId: 'l-301',
      source: 'lesson',
      returnTo: '#lesson?id=l-301',
    });
    assert.ok(hash1.startsWith('#writing?'));

    const parsed1 = parseWritingPracticeHash(hash1);
    assert.equal(parsed1.chars, '宾馆锻炼身体');
    assert.deepEqual(parsed1.charList, ['宾', '馆', '锻', '炼', '身', '体']);
    assert.equal(parsed1.lessonId, 'l-301');
    assert.equal(parsed1.source, 'lesson');
    assert.equal(parsed1.returnTo, '#lesson?id=l-301');

    // Empty chars + no lessonId returns clean #writing
    assert.equal(buildWritingPracticeHash({ chars: 'abc 123', returnTo: '#vocabulary' }), '#writing');

    // 30-character cap with repeated word-order preservation
    const longInput = '一二三四五六七八九十甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥';
    const longHash = buildWritingPracticeHash({
      chars: longInput,
      source: 'vocabulary',
      returnTo: '#vocabulary',
    });
    const parsedLong = parseWritingPracticeHash(longHash);
    assert.equal(parsedLong.charList.length, 30);
    assert.equal(parsedLong.source, 'vocabulary');
    assert.equal(parsedLong.returnTo, '#vocabulary');

    // Non-writing hash should return empty parsed result
    const nonWriting = parseWritingPracticeHash('#vocabulary?chars=你好');
    assert.deepEqual(nonWriting.charList, []);
    assert.equal(nonWriting.chars, '');
  });

  it('2. blocks open-redirect, XSS, and external URLs in sanitizeInternalReturnHash', () => {
    assert.equal(sanitizeInternalReturnHash('#lesson?id=l-301'), '#lesson?id=l-301');
    assert.equal(sanitizeInternalReturnHash('#vocabulary'), '#vocabulary');
    assert.equal(sanitizeInternalReturnHash('#roadmap'), '#roadmap');

    for (const evil of [
      'https://evil.com',
      'http://evil.com/#lesson',
      'javascript:alert(1)',
      '//evil.com',
      '#lesson<script>alert(1)</script>',
      '#lesson"onclick=alert(1)',
      '#lesson\nhttps://evil.com',
      '#unknown-external-route',
      '',
      null,
    ]) {
      assert.equal(sanitizeInternalReturnHash(evil), null, `Should reject unsafe returnTo: ${String(evil)}`);
    }
  });

  it('3. resolves #writing?chars=...&source=vocabulary to writing route and Từ vựng & Ngữ pháp parent nav', () => {
    const rawHash = '#writing?chars=%E5%AE%BE%E9%A6%86&source=vocabulary&returnTo=%23vocabulary';
    const parsedRoute = parseHashRoute(rawHash);
    assert.equal(parsedRoute.tab, 'writing');
    assert.ok(parsedRoute.query.includes('chars='));

    const parentKey = resolveActiveNavKey('writing', rawHash);
    assert.equal(parentKey, 'vocabulary');

    const parentNavItem = CORE_TREE_ITEMS.find((item) => item.key === parentKey);
    assert.ok(parentNavItem);
    assert.equal(parentNavItem.label, 'Từ vựng & Ngữ pháp');
  });

  it('4. wires Tập viết buttons with stopPropagation, min-h-11, and zero static HanziWritingStudio imports across LessonPage & VocabularyPage', () => {
    const touchpointFiles = [
      'src/components/learning/LessonVocabTab.jsx',
      'src/components/vocabulary/LexiconDatabaseExplorer.jsx',
      'src/components/vocabulary/VocabularyWordList.jsx',
      'src/components/vocabulary/SrsReviewSessionView.jsx',
      'src/features/vocabulary-workspace/SmartFlashcardSession.tsx',
    ];

    for (const file of touchpointFiles) {
      const src = readRel(file);
      assert.match(src, /buildWritingPracticeHash/, `${file} must call buildWritingPracticeHash`);
      assert.match(src, /stopPropagation\(\)/, `${file} must call stopPropagation on click`);
      assert.match(src, /min-h-11/, `${file} must preserve min-h-11 mobile touch targets`);
      assert.equal(
        /HanziWritingStudio/.test(src),
        false,
        `${file} must NOT import HanziWritingStudio statically`
      );
    }

    const lessonPageSrc = readRel('src/pages/LessonPage.jsx');
    assert.match(lessonPageSrc, /lessonId=/);
    assert.match(lessonPageSrc, /returnTo=/);
    assert.equal(/HanziWritingStudio/.test(lessonPageSrc), false);
  });

  it('5. mounts HanziWritingStudio lazily in WritingPage and receives deep-links + returnTo safely in HanziWritingStudio', () => {
    const writingPageSrc = readRel('src/pages/WritingPage.jsx');
    assert.match(writingPageSrc, /React\.lazy\([\s\S]*HanziWritingStudio\.tsx/);
    assert.match(writingPageSrc, /parseWritingPracticeHash/);
    assert.match(writingPageSrc, /hasStudioDeepLink/);

    const studioSrc = readRel('src/features/writing-studio/HanziWritingStudio.tsx');
    assert.match(studioSrc, /parseWritingPracticeHash/);
    assert.match(studioSrc, /addEventListener\(['"]hashchange['"]/);
    assert.match(studioSrc, /Quay lại bài học/);
    assert.match(studioSrc, /Quay lại Kho từ vựng/);
    assert.match(studioSrc, /Đang luyện viết từ/);
    assert.equal(/dangerouslySetInnerHTML/.test(studioSrc), false);
  });

  it('6. keeps Vercel Serverless Functions count at 9/12', () => {
    const apiFiles = [];
    const walkApi = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name.startsWith('_')) continue;
          walkApi(full);
        } else if (entry.name.endsWith('.js') || entry.name.endsWith('.ts')) {
          apiFiles.push(full);
        }
      }
    };
    walkApi(path.join(ROOT, 'api'));
    assert.equal(apiFiles.length, 9);
  });
});
