import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ONBOARDING_LEVEL_OPTIONS,
  ONBOARDING_GOAL_OPTIONS,
  ONBOARDING_STEPS,
  CONTEXTUAL_MICRO_TIPS,
  readOnboardingState,
  updateOnboardingGoalProfile,
  getRecommendedStartAction,
  getOnboardingCompletionCount,
  markOnboardingStepDone,
  dismissOnboardingChecklist,
  isChecklistVisible,
  isTipVisible,
  dismissTip,
  resetAllGuideTips,
  getRoleOnboardingProfile,
  getRoleOnboardingCompletionCount,
  markRoleOnboardingStepDone,
  dismissRoleOnboardingChecklist,
  isRoleChecklistVisible,
} from '../src/services/onboardingGuideService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    },
    clear() {
      map.clear();
    },
    keys() {
      return Array.from(map.keys());
    },
  };
}

test('onboarding recommendation engine handles full 3x3 levelBand x primaryGoal matrix', () => {
  assert.equal(ONBOARDING_LEVEL_OPTIONS.length, 3);
  assert.equal(ONBOARDING_GOAL_OPTIONS.length, 3);
  assert.equal(ONBOARDING_STEPS.length, 3);

  const seenTitles = new Set();
  for (const level of ONBOARDING_LEVEL_OPTIONS) {
    for (const goal of ONBOARDING_GOAL_OPTIONS) {
      const action = getRecommendedStartAction({
        levelBand: level.id,
        primaryGoal: goal.id,
      });
      assert.ok(action?.title && action.title.length > 5);
      assert.ok(action?.ctaLabel && action.ctaLabel.length > 3);
      assert.ok(action?.targetTab);
      assert.ok(action?.targetHash?.startsWith('#'));
      seenTitles.add(action.title);
    }
  }
  assert.equal(seenTitles.size, 9);

  // Safe fallback for invalid values
  const fallback = getRecommendedStartAction({ levelBand: 'unknown', primaryGoal: 'bad' });
  assert.equal(fallback.targetTab, 'roadmap');
});

test('onboarding state, dismissed tips & resetAllGuideTips are isolated per userId', () => {
  const storage = createMemoryStorage();
  const userA = { id: 'user-alpha-001' };
  const userB = { id: 'user-beta-002' };

  updateOnboardingGoalProfile(userA, { levelBand: 'hsk7_9', primaryGoal: 'exam' }, storage);
  markOnboardingStepDone(userA, 'step_learn', storage);
  dismissTip(userA, 'lesson_selection_ai', storage);

  const stateA = readOnboardingState(userA, storage);
  const stateB = readOnboardingState(userB, storage);
  const stateGuest = readOnboardingState(null, storage);

  assert.equal(stateA.goalProfile.levelBand, 'hsk7_9');
  assert.equal(stateA.goalProfile.primaryGoal, 'exam');
  assert.equal(stateA.steps.step_learn, true);
  assert.equal(isTipVisible(userA, 'lesson_selection_ai', { storage }), false);

  // User B and Guest remain completely untouched
  assert.equal(stateB.goalProfile.levelBand, 'beginner');
  assert.equal(stateB.steps.step_learn, false);
  assert.equal(isTipVisible(userB, 'lesson_selection_ai', { storage }), true);
  assert.equal(stateGuest.steps.step_learn, false);
  assert.equal(isTipVisible(null, 'lesson_selection_ai', { storage }), true);

  // Dismissing checklist for userB does not dismiss userA or guest
  dismissOnboardingChecklist(userB, storage);
  assert.equal(isChecklistVisible(userB, { storage }), false);
  assert.equal(isChecklistVisible(userA, { storage }), true);

  // Resetting User A restores tips and checklist without mutating User B
  resetAllGuideTips(userA, storage);
  assert.equal(isTipVisible(userA, 'lesson_selection_ai', { storage }), true);
  assert.equal(getOnboardingCompletionCount(readOnboardingState(userA, storage)), 0);
  assert.equal(isChecklistVisible(userA, { storage }), true);
  assert.equal(isChecklistVisible(userB, { storage }), false);
});

test('checklist automatically marks itself dismissed once all 3 steps are done', () => {
  const storage = createMemoryStorage();
  const user = { id: 'user-progress-99' };

  assert.equal(isChecklistVisible(user, { storage }), true);
  markOnboardingStepDone(user, 'step_learn', storage);
  assert.equal(getOnboardingCompletionCount(readOnboardingState(user, storage)), 1);
  assert.equal(isChecklistVisible(user, { storage }), true);

  markOnboardingStepDone(user, 'step_lookup_srs', storage);
  assert.equal(getOnboardingCompletionCount(readOnboardingState(user, storage)), 2);
  assert.equal(isChecklistVisible(user, { storage }), true);

  const completedState = markOnboardingStepDone(user, 'step_ai_tutor', storage);
  assert.equal(getOnboardingCompletionCount(completedState), 3);
  assert.equal(completedState.isChecklistDismissed, true);
  assert.equal(isChecklistVisible(user, { storage }), false);
});

test('CBT active exam session lock strictly hides checklist, micro-tips, header ? button & QuickGuideModal', () => {
  const storage = createMemoryStorage();
  const user = { id: 'user-exam-lock' };

  assert.equal(isChecklistVisible(user, { isActiveExamSession: true, storage }), false);
  for (const tipId of Object.keys(CONTEXTUAL_MICRO_TIPS)) {
    assert.equal(isTipVisible(user, tipId, { isActiveExamSession: true, storage }), false);
  }

  const headerSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/navigation/AppHeader.jsx'),
    'utf8'
  );
  const quickCardSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/onboarding/QuickStartCard.jsx'),
    'utf8'
  );
  const tipSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/onboarding/ContextualMicroTip.jsx'),
    'utf8'
  );
  const modalSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/onboarding/QuickGuideModal.jsx'),
    'utf8'
  );
  const hskPageSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/pages/HskPracticePage.jsx'),
    'utf8'
  );

  assert.ok(headerSrc.includes('isActiveExamSession'));
  assert.ok(quickCardSrc.includes('isActiveExamSession'));
  assert.ok(tipSrc.includes('isActiveExamSession'));
  assert.ok(modalSrc.includes('isActiveExamSession'));
  assert.ok(hskPageSrc.includes("currentView !== 'exam_taking'"));
});

test('zero external tour libraries, zero dangerouslySetInnerHTML, and QuickGuideModal stays React.lazy', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
  const allDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };

  for (const forbidden of ['driver.js', 'intro.js', 'react-joyride', 'shepherd.js']) {
    assert.equal(allDeps[forbidden], undefined, `Unexpected external tour library: ${forbidden}`);
  }

  const headerSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/navigation/AppHeader.jsx'),
    'utf8'
  );
  assert.match(
    headerSrc,
    /const\s+QuickGuideModal\s*=\s*lazy\(\s*\(\)\s*=>\s*import\(['"]\.\.\/onboarding\/QuickGuideModal\.jsx['"]\)\s*\)/
  );

  const onboardingFiles = [
    'src/services/onboardingGuideService.js',
    'src/components/onboarding/QuickStartCard.jsx',
    'src/components/onboarding/ContextualMicroTip.jsx',
    'src/components/onboarding/QuickGuideModal.jsx',
  ];
  for (const relPath of onboardingFiles) {
    const src = fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
    assert.equal(
      src.includes('dangerouslySetInnerHTML'),
      false,
      `${relPath} must never use dangerouslySetInnerHTML`
    );
  }
});

test('all 5 contextual micro-tips and real completion triggers are wired across pages & services', () => {
  const expectations = [
    ['src/pages/LessonPage.jsx', 'lesson_selection_ai'],
    ['src/pages/LessonPage.jsx', 'step_learn'],
    ['src/pages/HskPracticePage.jsx', 'hsk_exam_modes'],
    ['src/pages/HskPracticePage.jsx', 'step_learn'],
    ['src/pages/MaterialsPage.jsx', 'materials_quick_view'],
    ['src/pages/ConversationPage.jsx', 'ai_tutor_modes'],
    ['src/pages/PracticePage.jsx', 'skills_practice_flow'],
    ['src/components/depth/AiTutorChatView.jsx', 'step_ai_tutor'],
    ['src/features/unified-ecosystem/SelectionAiPopover.jsx', 'step_lookup_srs'],
    ['src/features/unified-ecosystem/SelectionAiPopover.jsx', 'step_ai_tutor'],
    ['src/services/vocabWorkspaceService.ts', 'step_lookup_srs'],
  ];

  for (const [relPath, token] of expectations) {
    const src = fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
    assert.ok(src.includes(token), `Expected ${relPath} to include ${token}`);
  }
});

test('admin & teacher role checklists keep 3 separate role homepages and isolate userId + CBT lock', () => {
  const storage = createMemoryStorage();
  const adminUser = { id: 'admin-001', role: 'admin' };
  const teacherUser = { id: 'teacher-002', role: 'teacher' };

  const adminProfile = getRoleOnboardingProfile('admin');
  const teacherProfile = getRoleOnboardingProfile('teacher');
  assert.equal(adminProfile?.steps.length, 3);
  assert.deepEqual(
    adminProfile.steps.map((s) => s.targetHash),
    ['#admin?tab=users', '#admin?tab=moderation', '#admin?tab=ai_metrics']
  );
  assert.equal(teacherProfile?.steps.length, 3);
  assert.deepEqual(
    teacherProfile.steps.map((s) => s.targetHash),
    ['#teacher/classes', '#teacher/ai-studio', '#teacher/grading']
  );
  assert.equal(getRoleOnboardingProfile('student'), null);

  // CBT lock hides role checklists
  assert.equal(isRoleChecklistVisible(adminUser, 'admin', { isActiveExamSession: true, storage }), false);
  assert.equal(isRoleChecklistVisible(teacherUser, 'teacher', { isActiveExamSession: true, storage }), false);

  // User isolation + auto-hide at 3/3
  assert.equal(isRoleChecklistVisible(adminUser, 'admin', { storage }), true);
  markRoleOnboardingStepDone(adminUser, 'admin', 'admin_users', storage);
  assert.equal(getRoleOnboardingCompletionCount(readOnboardingState(adminUser, storage), 'admin'), 1);
  assert.equal(getRoleOnboardingCompletionCount(readOnboardingState(teacherUser, storage), 'admin'), 0);

  markRoleOnboardingStepDone(adminUser, 'admin', 'admin_content', storage);
  markRoleOnboardingStepDone(adminUser, 'admin', 'admin_health', storage);
  assert.equal(getRoleOnboardingCompletionCount(readOnboardingState(adminUser, storage), 'admin'), 3);
  assert.equal(isRoleChecklistVisible(adminUser, 'admin', { storage }), false);

  // Teacher dismiss & reset
  assert.equal(isRoleChecklistVisible(teacherUser, 'teacher', { storage }), true);
  dismissRoleOnboardingChecklist(teacherUser, 'teacher', storage);
  assert.equal(isRoleChecklistVisible(teacherUser, 'teacher', { storage }), false);

  resetAllGuideTips(adminUser, storage);
  assert.equal(isRoleChecklistVisible(adminUser, 'admin', { storage }), true);
  assert.equal(isRoleChecklistVisible(teacherUser, 'teacher', { storage }), false);

  // Verify UnifiedDashboard preserves the 3 role homepages & Admin/Teacher dashboards embed QuickStartCard
  const unifiedSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/dashboard/UnifiedDashboard.jsx'),
    'utf8'
  );
  assert.ok(unifiedSrc.includes('<AdminDashboard'));
  assert.ok(unifiedSrc.includes('<TeacherDashboard'));
  assert.ok(unifiedSrc.includes('<DashboardPage'));

  const adminDashSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/dashboard/AdminDashboard.jsx'),
    'utf8'
  );
  const teacherDashSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/dashboard/TeacherDashboard.jsx'),
    'utf8'
  );
  const modalSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/components/onboarding/QuickGuideModal.jsx'),
    'utf8'
  );

  assert.ok(adminDashSrc.includes('QuickStartCard'));
  assert.ok(adminDashSrc.includes('role="admin"'));
  assert.ok(teacherDashSrc.includes('QuickStartCard'));
  assert.ok(teacherDashSrc.includes('role="teacher"'));
  assert.ok(modalSrc.includes('ADMIN_GUIDE_SCENARIO'));
  assert.ok(modalSrc.includes('TEACHER_GUIDE_SCENARIO'));
});
