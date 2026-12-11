import { getUserStorageKey } from '../utils/gamification.js';

export const ONBOARDING_STORAGE_KEY = 'hanzigo_onboarding_guide_v1';

export const ONBOARDING_LEVEL_OPTIONS = [
  { id: 'beginner', label: 'Mới bắt đầu' },
  { id: 'hsk1_6', label: 'Ôn HSK 1–6' },
  { id: 'hsk7_9', label: 'Nhắm HSK 7–9' },
];

export const ONBOARDING_GOAL_OPTIONS = [
  { id: 'roadmap', label: 'Lộ trình' },
  { id: 'exam', label: 'Thi HSK' },
  { id: 'skills', label: '5 Kỹ năng' },
];

export const ONBOARDING_STEPS = [
  {
    key: 'step_learn',
    title: 'Mở 1 bài học trên Lộ trình hoặc thử 1 đề HSK',
    desc: 'Làm quen giao diện bài giảng 9 bước hoặc phòng thi thử.',
    targetTab: 'roadmap',
    targetHash: '#roadmap',
  },
  {
    key: 'step_lookup_srs',
    title: 'Chạm/bôi đen 1 chữ Hán hoặc lưu 1 từ vào Sổ SRS',
    desc: 'Tra nghĩa Hán-Việt tức thì và đưa vào lịch ôn ngắt quãng.',
    targetTab: 'vocabulary',
    targetHash: '#vocabulary',
  },
  {
    key: 'step_ai_tutor',
    title: 'Hỏi Lão Sư AI 1 câu (hoặc mở tab Ngữ pháp AI)',
    desc: 'Nhận giải thích ngữ pháp & sửa câu chuẩn người Việt hay mắc.',
    targetTab: 'conversation',
    targetHash: '#conversation/tutor',
  },
];

export const CONTEXTUAL_MICRO_TIPS = {
  lesson_selection_ai:
    'Mẹo: Bôi đen bất kỳ chữ Hán nào trong bài để tra từ, phân tích ngữ pháp hoặc chấm phát âm bằng AI.',
  hsk_exam_modes:
    'Mẹo: Chọn Tự luyện để xem Pinyin & giải thích ngay; chọn Thi thật CBT để bấm giờ khóa từng phần chuẩn HSK 2.0 / 3.0.',
  materials_quick_view:
    'Mẹo: Chuyển sang dạng Danh sách để lọc nhanh tài liệu theo cấp HSK, phân biệt bài tự biên soạn HanziGo và nguồn chính thống.',
  ai_tutor_modes:
    'Mẹo: Chọn đúng chế độ (Hỏi đáp · Hội thoại · Chấm viết · HSKK) để Lão Sư AI dạy sát cấp độ HSK và tự lồng ghép từ bạn hay quên.',
  skills_practice_flow:
    'Mẹo: Mọi câu làm sai trong lúc luyện tập đều tự động gom về Sổ lỗi sai để bạn ôn lại đúng chỗ yếu.',
};

export const ROLE_ONBOARDING_PROFILES = {
  admin: {
    role: 'admin',
    badge: 'Khởi động Quản trị',
    title: '3 bước vận hành nhanh cho Quản trị viên',
    subtitle:
      'Quản trị tài khoản, học liệu và theo dõi sức khỏe AI / hệ thống — có thể mở lại bất cứ lúc nào ở nút "?" trên thanh đầu trang.',
    steps: [
      {
        key: 'admin_users',
        title: 'Rà soát Tài khoản & Phân quyền',
        desc: 'Quản lý học viên, giáo viên và kiểm tra trạng thái tài khoản.',
        targetTab: 'admin',
        targetHash: '#admin?tab=users',
      },
      {
        key: 'admin_content',
        title: 'Kiểm duyệt & Quản lý Tài liệu',
        desc: 'Xử lý báo cáo cộng đồng và đồng bộ kho tài liệu HSK 2.0 / 3.0.',
        targetTab: 'admin',
        targetHash: '#admin?tab=moderation',
      },
      {
        key: 'admin_health',
        title: 'Giám sát Hệ thống, AI & Log lỗi',
        desc: 'Theo dõi log lỗi client 24h và rà soát phản hồi Lão Sư AI để tinh chỉnh Few-Shot.',
        targetTab: 'admin',
        targetHash: '#admin?tab=ai_metrics',
      },
    ],
  },
  teacher: {
    role: 'teacher',
    badge: 'Khởi động Giáo viên',
    title: '3 bước giảng dạy nhanh cho Giáo viên',
    subtitle:
      'Mở lớp, soạn bài cùng AI Studio và chấm bài nộp học viên — có thể mở lại bất cứ lúc nào ở nút "?" trên thanh đầu trang.',
    steps: [
      {
        key: 'teacher_classes',
        title: 'Tạo hoặc quản lý Lớp học',
        desc: 'Mở lớp mới, lấy mã mời học viên và theo dõi sĩ số lớp.',
        targetTab: 'teacher',
        targetHash: '#teacher/classes',
        teacherRoute: 'classes',
      },
      {
        key: 'teacher_studio',
        title: 'Soạn giáo án & bài tập với AI Studio',
        desc: 'Sinh bài luyện HSK theo cấp độ và giao bài nhanh cho lớp.',
        targetTab: 'teacher',
        targetHash: '#teacher/ai-studio',
        teacherRoute: 'ai-studio',
      },
      {
        key: 'teacher_grading',
        title: 'Chấm bài nộp & hỗ trợ học viên yếu',
        desc: 'Duyệt các bài đang chờ chấm và nhận diện học viên cần nhắc ôn.',
        targetTab: 'teacher',
        targetHash: '#teacher/grading',
        teacherRoute: 'grading',
      },
    ],
  },
};

const VALID_LEVELS = new Set(['beginner', 'hsk1_6', 'hsk7_9']);
const VALID_GOALS = new Set(['roadmap', 'exam', 'skills']);
const VALID_STEP_KEYS = new Set(['step_learn', 'step_lookup_srs', 'step_ai_tutor']);
const VALID_MANAGED_ROLES = new Set(['admin', 'teacher']);
const DEFAULT_ROLE_STEPS = {
  admin_users: false,
  admin_content: false,
  admin_health: false,
  teacher_classes: false,
  teacher_studio: false,
  teacher_grading: false,
};

const DEFAULT_ONBOARDING_STATE = {
  goalProfile: {
    levelBand: 'beginner',
    primaryGoal: 'roadmap',
  },
  steps: {
    step_learn: false,
    step_lookup_srs: false,
    step_ai_tutor: false,
  },
  roleSteps: { ...DEFAULT_ROLE_STEPS },
  isChecklistDismissed: false,
  dismissedRoleChecklists: [],
  dismissedTips: [],
};

const RECOMMENDATION_MATRIX = {
  'beginner::roadmap': {
    title: 'Bắt đầu Bài 1: Thanh điệu & Pinyin nền tảng',
    description: 'Học chuẩn 21 thanh mẫu, vận mẫu, 4 thanh điệu và quy tắc biến điệu trước khi vào HSK 1.',
    ctaLabel: 'Vào Lộ trình Bài 1',
    targetTab: 'roadmap',
    targetHash: '#roadmap',
  },
  'beginner::exam': {
    title: 'Làm thử bài Tự luyện HSK 1 không áp lực',
    description: 'Bật sẵn Pinyin và xem giải thích tức thì cho từng câu nghe - đọc cơ bản.',
    ctaLabel: 'Mở Tự luyện HSK 1',
    targetTab: 'hsk',
    targetHash: '#hsk',
  },
  'beginner::skills': {
    title: 'Khởi động Phát âm chuẩn & Viết nét cơ bản',
    description: 'Kiểm tra khẩu hình 4 thanh điệu và luyện 7 nguyên tắc bút thuận ngay hôm nay.',
    ctaLabel: 'Luyện 5 Kỹ năng',
    targetTab: 'practice',
    targetHash: '#practice',
  },
  'hsk1_6::roadmap': {
    title: 'Học nối tiếp lộ trình HSK 1–6 theo bài 9 bước',
    description: 'Kết hợp từ vựng mở rộng P1, hội thoại thực tế và bài tập kỹ năng CTI từng cấp.',
    ctaLabel: 'Mở Lộ trình HSK 1–6',
    targetTab: 'roadmap',
    targetHash: '#roadmap',
  },
  'hsk1_6::exam': {
    title: 'Thi thử chuẩn CTI (HSK 2.0 & HSK 3.0)',
    description: 'Trải nghiệm phòng thi CBT khóa giờ từng phần, chấm điểm tức thì và gom lỗi sai.',
    ctaLabel: 'Vào Phòng thi HSK',
    targetTab: 'hsk',
    targetHash: '#hsk',
  },
  'hsk1_6::skills': {
    title: 'Luyện Nghe · Nói HSKK · Viết đoạn & Tóm tắt',
    description: 'Rèn tốc độ nghe 0.75x–1.5x, nói HSKK và viết 80 chữ / 缩写 theo cấp độ.',
    ctaLabel: 'Mở Trung tâm Kỹ năng',
    targetTab: 'practice',
    targetHash: '#practice',
  },
  'hsk7_9::roadmap': {
    title: 'Chinh phục Lộ trình Cao cấp HSK 7–9 (HSK 3.0)',
    description: '60 chuyên đề học thuật, thành ngữ văn viết và phân tích ngữ pháp nâng cao.',
    ctaLabel: 'Mở Lộ trình HSK 7–9',
    targetTab: 'roadmap',
    targetHash: '#roadmap',
  },
  'hsk7_9::exam': {
    title: 'Thử sức Đề Tích hợp HSK 7–9 chuẩn mới',
    description: 'Luyện tổ hợp Nghe - Đọc - Viết luận - Dịch - Nói trong cùng 1 phiên thi 200 phút.',
    ctaLabel: 'Mở Đề thi HSK 7–9',
    targetTab: 'hsk',
    targetHash: '#hsk',
  },
  'hsk7_9::skills': {
    title: 'Xưởng Dịch thuật Học thuật & Nói HSK 7–9',
    description: 'Thực hành dịch song ngữ Trung–Việt theo thuật ngữ chuyên ngành và chấm rubric AI.',
    ctaLabel: 'Vào Xưởng Dịch & Kỹ năng',
    targetTab: 'practice',
    targetHash: '#practice',
  },
};

function resolveOnboardingStorageKey(user = null) {
  return getUserStorageKey(ONBOARDING_STORAGE_KEY, user || null);
}

function normalizeState(raw) {
  const safe = raw && typeof raw === 'object' ? raw : {};
  const levelBand = VALID_LEVELS.has(safe.goalProfile?.levelBand)
    ? safe.goalProfile.levelBand
    : DEFAULT_ONBOARDING_STATE.goalProfile.levelBand;
  const primaryGoal = VALID_GOALS.has(safe.goalProfile?.primaryGoal)
    ? safe.goalProfile.primaryGoal
    : DEFAULT_ONBOARDING_STATE.goalProfile.primaryGoal;

  const rawSteps = safe.steps && typeof safe.steps === 'object' ? safe.steps : {};
  const steps = {
    step_learn: Boolean(rawSteps.step_learn),
    step_lookup_srs: Boolean(rawSteps.step_lookup_srs),
    step_ai_tutor: Boolean(rawSteps.step_ai_tutor),
  };

  const rawRoleSteps = safe.roleSteps && typeof safe.roleSteps === 'object' ? safe.roleSteps : {};
  const roleSteps = {
    admin_users: Boolean(rawRoleSteps.admin_users),
    admin_content: Boolean(rawRoleSteps.admin_content),
    admin_health: Boolean(rawRoleSteps.admin_health),
    teacher_classes: Boolean(rawRoleSteps.teacher_classes),
    teacher_studio: Boolean(rawRoleSteps.teacher_studio),
    teacher_grading: Boolean(rawRoleSteps.teacher_grading),
  };

  const dismissedRoleChecklists = Array.isArray(safe.dismissedRoleChecklists)
    ? Array.from(
        new Set(
          safe.dismissedRoleChecklists
            .map((r) => String(r).trim().toLowerCase())
            .filter((r) => VALID_MANAGED_ROLES.has(r))
        )
      )
    : [];

  const dismissedTips = Array.isArray(safe.dismissedTips)
    ? Array.from(new Set(safe.dismissedTips.map((t) => String(t).trim()).filter(Boolean)))
    : [];

  return {
    goalProfile: { levelBand, primaryGoal },
    steps,
    roleSteps,
    isChecklistDismissed: Boolean(safe.isChecklistDismissed),
    dismissedRoleChecklists,
    dismissedTips,
  };
}

function emitOnboardingUpdated(detail = {}) {
  if (typeof window === 'undefined' || typeof CustomEvent === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent('hanzigo_onboarding_updated', { detail }));
  } catch {
    // ignore event dispatch errors in restricted environments
  }
}

/**
 * @typedef {{ id?: string | null, uid?: string | null } | null | undefined} OnboardingUser
 * @typedef {Pick<Storage, 'getItem' | 'setItem'> | null} OnboardingStorage
 */

/**
 * @param {OnboardingUser} [user=null]
 * @param {OnboardingStorage} [storage]
 */
export function readOnboardingState(
  user = null,
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  if (!storage) return normalizeState(DEFAULT_ONBOARDING_STATE);
  try {
    const key = resolveOnboardingStorageKey(user);
    const raw = storage.getItem(key);
    if (!raw) return normalizeState(DEFAULT_ONBOARDING_STATE);
    return normalizeState(JSON.parse(raw));
  } catch {
    return normalizeState(DEFAULT_ONBOARDING_STATE);
  }
}

function writeOnboardingState(
  user = null,
  nextState,
  storage = typeof localStorage !== 'undefined' ? localStorage : null,
  detail = {}
) {
  const normalized = normalizeState(nextState);
  if (storage) {
    try {
      const key = resolveOnboardingStorageKey(user);
      storage.setItem(key, JSON.stringify(normalized));
    } catch {
      // ignore quota failures
    }
  }
  emitOnboardingUpdated(detail);
  return normalized;
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {{ levelBand?: string, primaryGoal?: string }} [patch]
 * @param {OnboardingStorage} [storage]
 */
export function updateOnboardingGoalProfile(
  user = null,
  patch = {},
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  const current = readOnboardingState(user, storage);
  const next = {
    ...current,
    goalProfile: {
      levelBand: VALID_LEVELS.has(patch?.levelBand)
        ? patch.levelBand
        : current.goalProfile.levelBand,
      primaryGoal: VALID_GOALS.has(patch?.primaryGoal)
        ? patch.primaryGoal
        : current.goalProfile.primaryGoal,
    },
  };
  return writeOnboardingState(user, next, storage, { action: 'goal_updated' });
}

export function getRecommendedStartAction(goalProfile = {}) {
  const levelBand = VALID_LEVELS.has(goalProfile?.levelBand)
    ? goalProfile.levelBand
    : 'beginner';
  const primaryGoal = VALID_GOALS.has(goalProfile?.primaryGoal)
    ? goalProfile.primaryGoal
    : 'roadmap';
  return (
    RECOMMENDATION_MATRIX[`${levelBand}::${primaryGoal}`] ||
    RECOMMENDATION_MATRIX['beginner::roadmap']
  );
}

export function getOnboardingCompletionCount(state) {
  const steps = state?.steps || DEFAULT_ONBOARDING_STATE.steps;
  return ['step_learn', 'step_lookup_srs', 'step_ai_tutor'].filter((k) => Boolean(steps[k])).length;
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {string} stepKey
 * @param {OnboardingStorage} [storage]
 */
export function markOnboardingStepDone(
  user = null,
  stepKey,
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  if (!VALID_STEP_KEYS.has(stepKey)) {
    return readOnboardingState(user, storage);
  }
  const current = readOnboardingState(user, storage);
  if (current.steps[stepKey]) {
    return current;
  }
  const nextSteps = {
    ...current.steps,
    [stepKey]: true,
  };
  const completedCount = getOnboardingCompletionCount({ steps: nextSteps });
  const next = {
    ...current,
    steps: nextSteps,
    isChecklistDismissed: completedCount >= 3 ? true : current.isChecklistDismissed,
  };
  return writeOnboardingState(user, next, storage, { action: 'step_done', stepKey });
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {OnboardingStorage} [storage]
 */
export function dismissOnboardingChecklist(
  user = null,
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  const current = readOnboardingState(user, storage);
  const next = {
    ...current,
    isChecklistDismissed: true,
  };
  return writeOnboardingState(user, next, storage, { action: 'checklist_dismissed' });
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {{ isActiveExamSession?: boolean, storage?: OnboardingStorage }} [options]
 */
export function isChecklistVisible(
  user = null,
  {
    isActiveExamSession = false,
    storage = typeof localStorage !== 'undefined' ? localStorage : null,
  } = {}
) {
  if (isActiveExamSession) return false;
  const state = readOnboardingState(user, storage);
  if (state.isChecklistDismissed) return false;
  return getOnboardingCompletionCount(state) < 3;
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {string} tipId
 * @param {{ isActiveExamSession?: boolean, storage?: OnboardingStorage }} [options]
 */
export function isTipVisible(
  user = null,
  tipId,
  {
    isActiveExamSession = false,
    storage = typeof localStorage !== 'undefined' ? localStorage : null,
  } = {}
) {
  if (isActiveExamSession || !tipId) return false;
  const state = readOnboardingState(user, storage);
  return !state.dismissedTips.includes(String(tipId));
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {string} tipId
 * @param {OnboardingStorage} [storage]
 */
export function dismissTip(
  user = null,
  tipId,
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  if (!tipId) return readOnboardingState(user, storage);
  const current = readOnboardingState(user, storage);
  const safeTipId = String(tipId).trim();
  if (current.dismissedTips.includes(safeTipId)) return current;
  const next = {
    ...current,
    dismissedTips: [...current.dismissedTips, safeTipId],
  };
  return writeOnboardingState(user, next, storage, { action: 'tip_dismissed', tipId: safeTipId });
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {OnboardingStorage} [storage]
 */
export function resetAllGuideTips(
  user = null,
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  const current = readOnboardingState(user, storage);
  const next = {
    ...current,
    steps: {
      step_learn: false,
      step_lookup_srs: false,
      step_ai_tutor: false,
    },
    roleSteps: { ...DEFAULT_ROLE_STEPS },
    isChecklistDismissed: false,
    dismissedRoleChecklists: [],
    dismissedTips: [],
  };
  return writeOnboardingState(user, next, storage, { action: 'tips_reset' });
}

/**
 * @param {string} role
 */
export function getRoleOnboardingProfile(role) {
  const normalizedRole = String(role || '').trim().toLowerCase();
  if (!VALID_MANAGED_ROLES.has(normalizedRole)) return null;
  return ROLE_ONBOARDING_PROFILES[normalizedRole] || null;
}

/**
 * @param {{ roleSteps?: Record<string, boolean> } | null | undefined} state
 * @param {string} role
 */
export function getRoleOnboardingCompletionCount(state, role) {
  const profile = getRoleOnboardingProfile(role);
  if (!profile) return 0;
  const roleSteps = state?.roleSteps || DEFAULT_ROLE_STEPS;
  return profile.steps.filter((step) => Boolean(roleSteps[step.key])).length;
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {string} role
 * @param {string} stepKey
 * @param {OnboardingStorage} [storage]
 */
export function markRoleOnboardingStepDone(
  user = null,
  role,
  stepKey,
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  const profile = getRoleOnboardingProfile(role);
  if (!profile) return readOnboardingState(user, storage);
  const validKeys = new Set(profile.steps.map((s) => s.key));
  if (!validKeys.has(stepKey)) {
    return readOnboardingState(user, storage);
  }
  const current = readOnboardingState(user, storage);
  if (current.roleSteps[stepKey]) {
    return current;
  }
  const nextRoleSteps = {
    ...current.roleSteps,
    [stepKey]: true,
  };
  const completedCount = getRoleOnboardingCompletionCount({ roleSteps: nextRoleSteps }, profile.role);
  const nextDismissedRoles =
    completedCount >= profile.steps.length
      ? Array.from(new Set([...current.dismissedRoleChecklists, profile.role]))
      : current.dismissedRoleChecklists;
  const next = {
    ...current,
    roleSteps: nextRoleSteps,
    dismissedRoleChecklists: nextDismissedRoles,
  };
  return writeOnboardingState(user, next, storage, {
    action: 'role_step_done',
    role: profile.role,
    stepKey,
  });
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {string} role
 * @param {OnboardingStorage} [storage]
 */
export function dismissRoleOnboardingChecklist(
  user = null,
  role,
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  const profile = getRoleOnboardingProfile(role);
  if (!profile) return readOnboardingState(user, storage);
  const current = readOnboardingState(user, storage);
  if (current.dismissedRoleChecklists.includes(profile.role)) {
    return current;
  }
  const next = {
    ...current,
    dismissedRoleChecklists: [...current.dismissedRoleChecklists, profile.role],
  };
  return writeOnboardingState(user, next, storage, {
    action: 'role_checklist_dismissed',
    role: profile.role,
  });
}

/**
 * @param {OnboardingUser} [user=null]
 * @param {string} role
 * @param {{ isActiveExamSession?: boolean, storage?: OnboardingStorage }} [options]
 */
export function isRoleChecklistVisible(
  user = null,
  role,
  {
    isActiveExamSession = false,
    storage = typeof localStorage !== 'undefined' ? localStorage : null,
  } = {}
) {
  if (isActiveExamSession) return false;
  const profile = getRoleOnboardingProfile(role);
  if (!profile) return false;
  const state = readOnboardingState(user, storage);
  if (state.dismissedRoleChecklists.includes(profile.role)) return false;
  return getRoleOnboardingCompletionCount(state, profile.role) < profile.steps.length;
}
