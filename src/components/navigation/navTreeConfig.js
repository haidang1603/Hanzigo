import {
  BookOpen,
  Compass,
  Award,
  GraduationCap,
  Headphones,
  Layers,
  Mic,
  MessageSquare,
  FolderDown,
  Users,
  ShieldCheck,
  Languages,
  BarChart3,
  LayoutGrid,
  Home,
} from 'lucide-react';

/**
 * Parse current window.location.hash into { tab, sub, query }
 */
export function parseHashRoute(hashStr = '') {
  try {
    const rawSource = hashStr || (typeof window !== 'undefined' ? window.location.hash : '');
    const raw = String(rawSource || '').replace(/^#\/?/, '');
    if (!raw || raw.includes('access_token=') || raw.includes('error=')) {
      return { tab: '', sub: '', query: '' };
    }
    const [pathPart = '', query = ''] = raw.split('?');
    const [tab = '', sub = ''] = pathPart.split('/').filter(Boolean);
    return { tab: tab.toLowerCase(), sub: sub.toLowerCase(), query };
  } catch {
    return { tab: '', sub: '', query: '' };
  }
}

const ACTIVE_NAV_PARENT_MAP = {
  home: 'home',
  dashboard: 'home',
  roadmap: 'roadmap',
  lesson: 'roadmap',
  vocabulary: 'vocabulary',
  grammar: 'vocabulary',
  writing: 'vocabulary',
  constellation: 'vocabulary',
  dictionary: 'vocabulary',
  hsk: 'hsk',
  'hsk-practice': 'hsk',
  'exam-center': 'hsk',
  conversation: 'conversation',
  'listening-studio': 'listening-studio',
  listening: 'listening-studio',
  video: 'listening-studio',
  'video-studio': 'listening-studio',
  reader: 'reader',
  pronunciation: 'pronunciation',
  'hsk30-translation': 'hsk30-translation',
  intelligence: 'intelligence',
  practice: 'practice',
  materials: 'materials',
  classroom: 'classroom',
  community: 'community',
  leaderboard: 'community',
  teacher: 'teacher',
  admin: 'admin',
};

/**
 * Resolve the flat sidebar navigation key matching the current activeTab or hash.
 */
export function resolveActiveNavKey(activeTab = '', currentHash = '') {
  const firstArg = String(activeTab || '').trim();
  const hashCandidate = firstArg.startsWith('#') ? firstArg : currentHash;
  const parsed = parseHashRoute(hashCandidate);
  const candidateTab = firstArg.startsWith('#')
    ? parsed.tab
    : (firstArg || parsed.tab || 'home').toLowerCase();

  return ACTIVE_NAV_PARENT_MAP[candidateTab] || candidateTab || 'home';
}

export function isTreeNodeActive(node, activeTab, currentHash = '') {
  if (!node) return false;
  if (node.match) {
    const { sub } = parseHashRoute(currentHash);
    return node.match(activeTab, sub);
  }
  const resolvedKey = resolveActiveNavKey(activeTab, currentHash);
  if (resolvedKey === node.key || resolvedKey === node.id) {
    return true;
  }
  if (Array.isArray(node.activeAliases) && node.activeAliases.includes(String(activeTab || '').toLowerCase())) {
    return true;
  }
  return false;
}

export function filterTreeNodes(nodes, normalizedFilter) {
  if (!normalizedFilter) return nodes;
  return nodes
    .map((node) => {
      const labelMatches = node.label.toLowerCase().includes(normalizedFilter);
      const keywordMatches =
        Array.isArray(node.keywords) &&
        node.keywords.some((kw) => kw.toLowerCase().includes(normalizedFilter));
      return labelMatches || keywordMatches ? node : null;
    })
    .filter(Boolean);
}

// Nhóm 1 — HỌC CHÍNH (4 mục phẳng)
export const CORE_TREE_ITEMS = [
  { key: 'home', id: 'home', hash: '#home', label: 'Trang chủ', icon: Home },
  {
    key: 'roadmap',
    id: 'roadmap',
    hash: '#roadmap',
    label: 'Lộ trình HSK',
    icon: Compass,
    activeAliases: ['roadmap', 'lesson'],
    keywords: ['bài học', 'hsk 1', 'hsk 7-9'],
  },
  {
    key: 'vocabulary',
    id: 'vocabulary',
    hash: '#vocabulary',
    label: 'Từ vựng & Ngữ pháp',
    icon: Layers,
    activeAliases: ['vocabulary', 'grammar', 'writing', 'constellation', 'dictionary'],
    keywords: ['flashcard', 'srs', 'ngữ pháp', 'từ điển', 'viết chữ', 'hán tự', 'chòm sao'],
  },
  {
    key: 'hsk',
    id: 'hsk',
    hash: '#hsk',
    label: 'Thi thử HSK & HSKK',
    icon: Award,
    activeAliases: ['hsk', 'hsk-practice', 'exam-center'],
    keywords: ['đề thi', 'hskk', 'sổ lỗi sai', 'phân tích', 'cấu trúc'],
  },
];

// Nhóm 2 — LUYỆN KỸ NĂNG & AI (4 mục phẳng)
export const SKILLS_TREE_ITEMS = [
  {
    key: 'conversation',
    id: 'conversation',
    hash: '#conversation',
    label: 'Lão Sư AI',
    icon: MessageSquare,
    badge: 'AI',
    keywords: ['hội thoại', 'roleplay', 'gia sư'],
  },
  {
    key: 'listening-studio',
    id: 'listening-studio',
    hash: '#listening-studio',
    label: 'Luyện nghe',
    icon: Headphones,
    activeAliases: ['listening-studio', 'listening', 'video', 'video-studio'],
    keywords: ['chép chính tả', 'video song ngữ', 'nghe hsk'],
  },
  {
    key: 'reader',
    id: 'reader',
    hash: '#reader',
    label: 'Đọc hiểu',
    icon: BookOpen,
    keywords: ['bài đọc', 'tách từ', 'pinyin', 'ocr', 'đọc báo', 'i+1'],
  },
  {
    key: 'pronunciation',
    id: 'pronunciation',
    hash: '#pronunciation',
    label: 'Phát âm',
    icon: Mic,
    keywords: ['thanh điệu', 'biến điệu', 'thanh mẫu', 'vận mẫu'],
  },
];

// Nhóm thu gọn mặc định — Công cụ nâng cao (3 mục)
export const ADVANCED_TOOLS_GROUP = {
  key: 'advanced_tools',
  label: 'Công cụ nâng cao',
  defaultExpanded: false,
  items: [
    {
      key: 'hsk30-translation',
      id: 'hsk30-translation',
      hash: '#hsk30-translation',
      label: 'Xưởng Dịch HSK 7–9',
      icon: Languages,
      badge: '7–9',
    },
    {
      key: 'intelligence',
      id: 'intelligence',
      hash: '#intelligence',
      label: 'Phân tích học tập AI',
      icon: BarChart3,
      badge: 'AI',
    },
    {
      key: 'practice',
      id: 'practice',
      hash: '#practice',
      label: 'Luyện tập tổng hợp',
      icon: LayoutGrid,
    },
  ],
};

// Nhóm 3 — TÀI LIỆU & CỘNG ĐỒNG (3 mục phẳng)
export const EXPLORE_TREE_ITEMS = [
  {
    key: 'materials',
    id: 'materials',
    hash: '#materials',
    label: 'Thư viện tài liệu',
    icon: FolderDown,
  },
  {
    key: 'classroom',
    id: 'classroom',
    hash: '#classroom',
    label: 'Lớp học',
    icon: GraduationCap,
  },
  {
    key: 'community',
    id: 'community',
    hash: '#community',
    label: 'Cộng đồng & Bảng vàng',
    icon: Users,
    activeAliases: ['community', 'leaderboard'],
    keywords: ['diễn đàn', 'bảng vàng', 'xp', 'ghép đôi', '21 ngày'],
  },
];

// Nhóm 4 — CỔNG VAI TRÒ (1 mục phẳng mỗi vai trò)
export const TEACHER_TREE_ITEMS = [
  {
    key: 'teacher',
    id: 'teacher',
    hash: '#teacher',
    label: 'Quản lý giảng dạy',
    icon: GraduationCap,
    keywords: ['lớp học', 'học viên', 'chấm bài', 'ai studio'],
  },
];

export const ADMIN_TREE_ITEMS = [
  {
    key: 'admin',
    id: 'admin',
    hash: '#admin',
    label: 'Quản trị hệ thống',
    icon: ShieldCheck,
    keywords: ['phân quyền', 'kiểm duyệt', 'log lỗi'],
  },
];

export const PRIMARY_NAV_SECTIONS = [
  { id: 'core', title: 'Học chính', items: CORE_TREE_ITEMS },
  { id: 'skills', title: 'Luyện kỹ năng & AI', items: SKILLS_TREE_ITEMS, hasAdvancedGroup: true },
  { id: 'explore', title: 'Tài liệu & Cộng đồng', items: EXPLORE_TREE_ITEMS },
];

export const SECTION_SUB_NAV_GROUPS = {
  vocab_grammar: {
    ariaLabel: 'Chuyển nhanh Từ vựng, Ngữ pháp & Tập viết',
    items: [
      { id: 'vocabulary', hash: '#vocabulary', label: 'Flashcard SRS' },
      { id: 'grammar', hash: '#grammar', label: 'Ngữ pháp HSK' },
      { id: 'writing', hash: '#writing', label: 'Từ điển & Tập viết Hán tự' },
      { id: 'constellation', hash: '#constellation', label: 'Chòm sao Hán tự' },
    ],
  },
  listening: {
    ariaLabel: 'Chuyển nhanh Luyện nghe & Video song ngữ',
    items: [
      { id: 'listening-studio', hash: '#listening-studio', label: 'Nghe & Chép chính tả' },
      { id: 'listening', hash: '#listening', label: 'Luyện nghe HSK' },
      { id: 'video-studio', hash: '#video-studio', label: 'Video song ngữ' },
    ],
  },
  pronunciation: {
    ariaLabel: 'Chuyển nhanh các phân hệ Phát âm',
    items: [
      { id: 'record', hash: '#pronunciation/record', label: 'AI Chấm Phát Âm' },
      { id: 'lab', hash: '#pronunciation/lab', label: 'Sửa thanh điệu & Biến điệu' },
      { id: 'tones', hash: '#pronunciation/tones', label: '4 Thanh Điệu' },
      { id: 'initials', hash: '#pronunciation/initials', label: 'Thanh Mẫu (21 âm)' },
      { id: 'finals', hash: '#pronunciation/finals', label: 'Vận Mẫu (15 âm)' },
    ],
  },
};

export const ALL_PRACTICE_SKILL_IDS = [
  'listening',
  'listening-studio',
  'video-studio',
  'reader',
  'vocabulary',
  'grammar',
  'writing',
  'pronunciation',
  'conversation',
  'hsk30-translation',
  'practice',
];

export const ADVANCED_TOOL_IDS = ADVANCED_TOOLS_GROUP.items.map((item) => item.id);

export function getSidebarNavigationForUser(user = null) {
  const isAdmin = Boolean(user && user.role === 'admin' && user.status !== 'blocked');
  const isTeacher = Boolean(
    user && (user.role === 'teacher' || isAdmin) && user.status !== 'blocked'
  );

  const sections = [
    ...PRIMARY_NAV_SECTIONS,
    ...(isTeacher ? [{ id: 'teacher', title: 'Cổng Giáo viên', items: TEACHER_TREE_ITEMS }] : []),
    ...(isAdmin ? [{ id: 'admin', title: 'Quản trị hệ thống', items: ADMIN_TREE_ITEMS }] : []),
  ];

  const primaryFlatCount = PRIMARY_NAV_SECTIONS.reduce((sum, sec) => sum + sec.items.length, 0);
  const roleFlatCount = (isTeacher ? TEACHER_TREE_ITEMS.length : 0) + (isAdmin ? ADMIN_TREE_ITEMS.length : 0);

  return {
    sections,
    advancedGroup: ADVANCED_TOOLS_GROUP,
    primaryFlatCount,
    roleFlatCount,
    totalDefaultVisibleCount: primaryFlatCount + roleFlatCount,
    isTeacher,
    isAdmin,
  };
}
