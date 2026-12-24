import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CORE_TREE_ITEMS,
  SKILLS_TREE_ITEMS,
  ADVANCED_TOOLS_GROUP,
  EXPLORE_TREE_ITEMS,
  TEACHER_TREE_ITEMS,
  ADMIN_TREE_ITEMS,
  PRIMARY_NAV_SECTIONS,
  SECTION_SUB_NAV_GROUPS,
  resolveActiveNavKey,
  isTreeNodeActive,
  getSidebarNavigationForUser,
} from '../src/components/navigation/navTreeConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function readRel(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
}

test('1. Flat structure & item count: 11 primary flat items + 1 collapsed advanced group (3 items), zero nested children', () => {
  const navStudent = getSidebarNavigationForUser({ id: 'u1', role: 'student' });
  assert.equal(navStudent.primaryFlatCount, 11);
  assert.equal(navStudent.roleFlatCount, 0);
  assert.equal(navStudent.totalDefaultVisibleCount, 11);

  assert.equal(PRIMARY_NAV_SECTIONS.length, 3);
  assert.equal(CORE_TREE_ITEMS.length, 4);
  assert.equal(SKILLS_TREE_ITEMS.length, 4);
  assert.equal(EXPLORE_TREE_ITEMS.length, 3);

  assert.equal(ADVANCED_TOOLS_GROUP.defaultExpanded, false);
  assert.equal(ADVANCED_TOOLS_GROUP.label, 'Công cụ nâng cao');
  assert.equal(ADVANCED_TOOLS_GROUP.items.length, 3);

  const allFlatNodes = [
    ...CORE_TREE_ITEMS,
    ...SKILLS_TREE_ITEMS,
    ...ADVANCED_TOOLS_GROUP.items,
    ...EXPLORE_TREE_ITEMS,
    ...TEACHER_TREE_ITEMS,
    ...ADMIN_TREE_ITEMS,
  ];
  for (const node of allFlatNodes) {
    assert.equal(
      Array.isArray(node.children),
      false,
      `Flat menu item "${node.key}" must not have nested children`
    );
  }
});

test('2. Active parent matching: maps 100% of sub-routes and legacy aliases to their flat parent key', () => {
  const cases = [
    ['home', '#home', 'home'],
    ['dashboard', '#dashboard', 'home'],
    ['lesson', '#lesson?id=l-101', 'roadmap'],
    ['vocabulary', '#vocabulary', 'vocabulary'],
    ['grammar', '#grammar', 'vocabulary'],
    ['writing', '#writing', 'vocabulary'],
    ['constellation', '#constellation', 'vocabulary'],
    ['hsk', '#hsk/mistakes', 'hsk'],
    ['', '#hsk/hsk7_9_simulator', 'hsk'],
    ['conversation', '#conversation/tutor', 'conversation'],
    ['listening-studio', '#listening-studio', 'listening-studio'],
    ['listening', '#listening', 'listening-studio'],
    ['video-studio', '#video-studio', 'listening-studio'],
    ['reader', '#reader/ocr', 'reader'],
    ['pronunciation', '#pronunciation/lab', 'pronunciation'],
    ['community', '#community/leaderboard', 'community'],
    ['leaderboard', '#leaderboard', 'community'],
    ['teacher', '#teacher/grading', 'teacher'],
    ['admin', '#admin?tab=ai_metrics', 'admin'],
  ];

  for (const [tab, hash, expected] of cases) {
    assert.equal(
      resolveActiveNavKey(tab, hash),
      expected,
      `Expected (${tab}, ${hash}) to match parent "${expected}"`
    );
  }

  const vocabNode = CORE_TREE_ITEMS.find((n) => n.key === 'vocabulary');
  const listenNode = SKILLS_TREE_ITEMS.find((n) => n.key === 'listening-studio');
  const hskNode = CORE_TREE_ITEMS.find((n) => n.key === 'hsk');

  assert.equal(isTreeNodeActive(vocabNode, 'grammar', '#grammar'), true);
  assert.equal(isTreeNodeActive(vocabNode, 'writing', '#writing'), true);
  assert.equal(isTreeNodeActive(listenNode, 'listening', '#listening'), true);
  assert.equal(isTreeNodeActive(listenNode, 'video-studio', '#video-studio'), true);
  assert.equal(isTreeNodeActive(hskNode, 'hsk', '#hsk/mistakes'), true);
});

test('3. RBAC menu isolation: strict separation for guest, student, teacher, admin, and blocked accounts', () => {
  const guestNav = getSidebarNavigationForUser(null);
  assert.equal(guestNav.isTeacher, false);
  assert.equal(guestNav.isAdmin, false);
  assert.equal(guestNav.totalDefaultVisibleCount, 11);

  const studentNav = getSidebarNavigationForUser({ id: 's1', role: 'student', status: 'active' });
  assert.equal(studentNav.isTeacher, false);
  assert.equal(studentNav.isAdmin, false);
  assert.equal(studentNav.totalDefaultVisibleCount, 11);

  const teacherNav = getSidebarNavigationForUser({ id: 't1', role: 'teacher', status: 'active' });
  assert.equal(teacherNav.isTeacher, true);
  assert.equal(teacherNav.isAdmin, false);
  assert.equal(teacherNav.totalDefaultVisibleCount, 12);
  assert.equal(teacherNav.sections.some((s) => s.id === 'teacher'), true);
  assert.equal(teacherNav.sections.some((s) => s.id === 'admin'), false);

  const adminNav = getSidebarNavigationForUser({ id: 'a1', role: 'admin', status: 'active' });
  assert.equal(adminNav.isTeacher, true);
  assert.equal(adminNav.isAdmin, true);
  assert.equal(adminNav.totalDefaultVisibleCount, 13);
  assert.equal(adminNav.sections.some((s) => s.id === 'teacher'), true);
  assert.equal(adminNav.sections.some((s) => s.id === 'admin'), true);

  const blockedAdminNav = getSidebarNavigationForUser({ id: 'a2', role: 'admin', status: 'blocked' });
  assert.equal(blockedAdminNav.isTeacher, false);
  assert.equal(blockedAdminNav.isAdmin, false);
  assert.equal(blockedAdminNav.totalDefaultVisibleCount, 11);
});

test('4. Sub-nav reachability: zero orphan routes across merged pages and HSK/Reader/Community/Role tabs', () => {
  assert.deepEqual(
    SECTION_SUB_NAV_GROUPS.vocab_grammar.items.map((i) => i.id),
    ['vocabulary', 'grammar', 'writing', 'constellation']
  );
  assert.deepEqual(
    SECTION_SUB_NAV_GROUPS.listening.items.map((i) => i.id),
    ['listening-studio', 'listening', 'video-studio']
  );
  assert.deepEqual(
    SECTION_SUB_NAV_GROUPS.pronunciation.items.map((i) => i.id),
    ['record', 'lab', 'tones', 'initials', 'finals']
  );

  assert.ok(readRel('src/pages/VocabularyPage.jsx').includes('SectionSubNavTabs'));
  assert.ok(readRel('src/pages/WritingPage.jsx').includes('SectionSubNavTabs'));
  assert.ok(readRel('src/pages/PracticePage.jsx').includes('SectionSubNavTabs'));
  assert.ok(readRel('src/pages/PronunciationPage.jsx').includes('SectionSubNavTabs'));

  const hskHeaderSrc = readRel('src/components/hsk/HskSubNavHeader.jsx');
  for (const view of ['exams', 'hsk7_9_simulator', 'hskk_simulator', 'structure', 'resources', 'history', 'mistakes', 'analytics']) {
    assert.ok(hskHeaderSrc.includes(view), `HskSubNavHeader missing tab for ${view}`);
  }

  const readerSrc = readRel('src/pages/ReaderPage.jsx');
  for (const mode of ['graded', 'custom', 'studio', 'ocr', 'importer', 'immersion']) {
    assert.ok(readerSrc.includes(`'${mode}'`), `ReaderPage missing mode ${mode}`);
  }
});

test('5. Vietnamese friendly labels: no legacy technical jargon in primary navigation & sub-tabs', () => {
  const checkedFiles = [
    'src/components/navigation/navTreeConfig.js',
    'src/components/common/SectionSubNavTabs.jsx',
    'src/utils/smartNavEngine.js',
    'src/components/navigation/Breadcrumbs.jsx',
    'src/components/navigation/SmartCommandPalette.jsx',
    'src/components/Footer.jsx',
    'src/pages/ReaderPage.jsx',
  ];

  const legacyJargon = [
    'Listening & Dictation',
    'Listening Studio & Dictation',
    'Phân tích văn bản NLP',
    'NLP Analyzer',
    'Lab Cao độ & Sandhi',
    'Web Clipper & Báo chí',
    'Immersion Hub (i+1)',
    'Trung tâm AI Học tập',
    'Từ điển & Viết chữ',
  ];

  for (const relPath of checkedFiles) {
    const src = readRel(relPath);
    for (const bad of legacyJargon) {
      assert.equal(src.includes(bad), false, `${relPath} still contains legacy label: ${bad}`);
    }
  }

  const navConfigSrc = readRel('src/components/navigation/navTreeConfig.js');
  for (const friendly of [
    'Nghe & Chép chính tả',
    'Sửa thanh điệu & Biến điệu',
    'Từ điển & Tập viết Hán tự',
    'Phân tích học tập AI',
  ]) {
    assert.ok(navConfigSrc.includes(friendly), `navTreeConfig.js missing friendly label: ${friendly}`);
  }
});

test('6. CBT exam lock & Mobile Drawer usability: respects isActiveExamSession, closes on click, and uses min-h-11', () => {
  const sidebarSrc = readRel('src/components/navigation/AppSidebar.jsx');
  const mobileSrc = readRel('src/components/navigation/MobileNavigation.jsx');

  assert.ok(sidebarSrc.includes('isActiveExamSession'));
  assert.ok(sidebarSrc.includes('if (isActiveExamSession) return;'));
  assert.ok(sidebarSrc.includes('aria-expanded={showAdvancedItems}'));

  assert.ok(mobileSrc.includes('isActiveExamSession'));
  assert.ok(mobileSrc.includes('if (isActiveExamSession) return;'));
  assert.ok(mobileSrc.includes('aria-expanded={showAdvancedItems}'));
  assert.ok(mobileSrc.includes('min-h-11'));
  assert.ok(mobileSrc.includes('onClose();'));
});

test('7. LessonPage back-to-roadmap guard: no stale routeInfo.sub bounce-back or /lesson pathname lock', () => {
  const appSrc = readRel('src/App.jsx');
  const lessonSrc = readRel('src/pages/LessonPage.jsx');

  assert.ok(
    appSrc.includes("routeInfo.tab === 'roadmap' ? routeInfo.sub : null"),
    'App.jsx must guard RoadmapPage initialLessonId so stale lesson routeInfo.sub does not bounce back'
  );
  assert.ok(
    appSrc.includes("path === 'lesson' && !hasExplicitHashRoute"),
    'App.jsx parseCurrentRoute must allow explicit hash navigation to override /lesson pathname'
  );
  assert.equal(
    appSrc.includes("!(activeTab === 'roadmap' && parsed.tab === 'lesson')"),
    false,
    'App.jsx must not block hash sync when transitioning from lesson back to roadmap'
  );
  assert.ok(
    lessonSrc.includes('if (onClearInitialLesson) onClearInitialLesson();'),
    'LessonPage.jsx goBackToRoadmap must clear initialLessonId state before leaving'
  );
});
