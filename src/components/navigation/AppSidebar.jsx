import React, { useState, useEffect, useMemo } from 'react';
import UserAvatar from '../common/UserAvatar.jsx';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Play,
  SlidersHorizontal,
  LogOut,
  Pin,
  Search,
} from 'lucide-react';
import { playClickSound } from '../../utils/audio';
import { prefetchRoute } from '../../core/routing/lazyWithRetry';
import { useUnifiedTools } from '../../core/ecosystem/UnifiedToolsContext.tsx';
import {
  getPinnedNavTabs,
  togglePinnedNavTab,
  recordNavigationVisit,
  SMART_NAV_CATALOG,
} from '../../utils/smartNavEngine';
import {
  CORE_TREE_ITEMS,
  SKILLS_TREE_ITEMS,
  ADVANCED_TOOLS_GROUP,
  ADVANCED_TOOL_IDS,
  EXPLORE_TREE_ITEMS,
  TEACHER_TREE_ITEMS,
  ADMIN_TREE_ITEMS,
  resolveActiveNavKey,
  isTreeNodeActive,
  filterTreeNodes,
} from './navTreeConfig';

const ACCENT_STYLES = {
  brand: {
    activeParent: 'bg-gradient-to-r from-[#E85D3F] to-[#CB4529] text-white shadow-md shadow-[#E85D3F]/25 font-black',
    hover: 'text-[#243447] dark:text-[#CBD5E1] hover:text-[#E85D3F] dark:hover:text-white hover:bg-white dark:hover:bg-[#1E293B]',
    icon: 'text-[#748092] dark:text-[#94A3B8]',
  },
  emerald: {
    activeParent: 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 font-black',
    hover: 'text-[#243447] dark:text-[#CBD5E1] hover:text-emerald-600 dark:hover:text-white hover:bg-white dark:hover:bg-[#1E293B]',
    icon: 'text-emerald-600 dark:text-emerald-400',
  },
  rose: {
    activeParent: 'bg-rose-600 text-white shadow-md shadow-rose-600/25 font-black',
    hover: 'text-[#243447] dark:text-[#CBD5E1] hover:text-rose-600 dark:hover:text-white hover:bg-white dark:hover:bg-[#1E293B]',
    icon: 'text-rose-600 dark:text-rose-400',
  },
};

/**
 * AppSidebar Component
 * Flat 1-level navigation sidebar with a collapsed-by-default Advanced Tools drawer.
 */
export default function AppSidebar({
  activeTab = 'home',
  setActiveTab,
  user = null,
  isCollapsed = false,
  onToggleCollapse,
  onContinueLearning = null,
  lastLesson = null,
  onOpenAuth = null,
  onLogout = null,
}) {
  const { isActiveExamSession } = useUnifiedTools() || {};
  const isAdmin = Boolean(user && user.role === 'admin' && user.status !== 'blocked');
  const isTeacher = Boolean(user && (user.role === 'teacher' || isAdmin) && user.status !== 'blocked');

  const [currentHash, setCurrentHash] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash);
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [menuFilter, setMenuFilter] = useState('');
  const [pinnedIds, setPinnedIds] = useState(() => getPinnedNavTabs());

  const resolvedNavKey = resolveActiveNavKey(activeTab, currentHash);
  const isAdvancedActive = ADVANCED_TOOL_IDS.includes(resolvedNavKey);

  // Kept for RBAC structural alignment & test introspection
  const navSections = useMemo(
    () => [
      { id: 'core', title: 'Học chính', items: CORE_TREE_ITEMS },
      { id: 'skills', title: 'Luyện kỹ năng & AI', items: SKILLS_TREE_ITEMS },
      { id: 'explore', title: 'Tài liệu & Cộng đồng', items: EXPLORE_TREE_ITEMS },
      ...(isTeacher ? [{
        id: 'teacher',
        title: 'Cổng Giáo viên',
        items: TEACHER_TREE_ITEMS,
      }] : []),
      ...(isAdmin ? [{
        id: 'admin',
        title: 'Quản trị hệ thống',
        items: ADMIN_TREE_ITEMS,
      }] : []),
    ],
    [isTeacher, isAdmin]
  );

  const handleItemClick = (id, hash = null) => {
    if (isActiveExamSession) return;
    playClickSound();
    recordNavigationVisit(id);
    if (hash && typeof window !== 'undefined') {
      window.location.hash = hash;
      setCurrentHash(hash);
    }
    setActiveTab(id);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTogglePin = (e, id) => {
    e.stopPropagation();
    playClickSound();
    setPinnedIds(togglePinnedNavTab(id));
  };

  const normalizedFilter = menuFilter.trim().toLowerCase();
  const filteredCore = useMemo(
    () => filterTreeNodes(CORE_TREE_ITEMS, normalizedFilter),
    [normalizedFilter]
  );
  const filteredSkills = useMemo(
    () => filterTreeNodes(SKILLS_TREE_ITEMS, normalizedFilter),
    [normalizedFilter]
  );
  const filteredAdvanced = useMemo(
    () => filterTreeNodes(ADVANCED_TOOLS_GROUP.items, normalizedFilter),
    [normalizedFilter]
  );
  const filteredExplore = useMemo(
    () => filterTreeNodes(EXPLORE_TREE_ITEMS, normalizedFilter),
    [normalizedFilter]
  );
  const filteredTeacher = useMemo(
    () => filterTreeNodes(TEACHER_TREE_ITEMS, normalizedFilter),
    [normalizedFilter]
  );
  const filteredAdmin = useMemo(
    () => filterTreeNodes(ADMIN_TREE_ITEMS, normalizedFilter),
    [normalizedFilter]
  );

  const showAdvancedItems =
    Boolean(normalizedFilter && filteredAdvanced.length > 0) ||
    isAdvancedActive ||
    advancedOpen;

  const renderFlatItems = (nodes, accent = 'brand', compactChild = false) => {
    const palette = ACCENT_STYLES[accent] || ACCENT_STYLES.brand;

    return nodes.map((node) => {
      const Icon = node.icon;
      const isActive = isTreeNodeActive(node, activeTab, currentHash);
      const badge = node.badge || null;
      const canPin =
        !isCollapsed &&
        !compactChild &&
        Boolean(SMART_NAV_CATALOG[node.id]);
      const isPinned = canPin && pinnedIds.includes(node.id);

      if (isCollapsed) {
        return (
          <button
            key={node.key}
            type="button"
            disabled={Boolean(isActiveExamSession)}
            onMouseEnter={() => prefetchRoute(node.id)}
            onTouchStart={() => prefetchRoute(node.id)}
            onClick={() => handleItemClick(node.id, node.hash || null)}
            title={isActiveExamSession ? 'Đang khóa điều hướng trong phiên thi CBT' : node.label}
            className={`w-full flex items-center justify-center p-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
              isActive ? palette.activeParent : palette.hover
            }`}
          >
            <Icon size={18} className={isActive ? 'text-white' : palette.icon} />
          </button>
        );
      }

      return (
        <div key={node.key} className="group flex items-center gap-1 min-w-0">
          <button
            type="button"
            disabled={Boolean(isActiveExamSession)}
            onMouseEnter={() => prefetchRoute(node.id)}
            onTouchStart={() => prefetchRoute(node.id)}
            onClick={() => handleItemClick(node.id, node.hash || null)}
            title={isActiveExamSession ? 'Đang khóa điều hướng trong phiên thi CBT' : undefined}
            className={`flex-1 min-w-0 flex items-center gap-2.5 ${
              compactChild ? 'px-2.5 py-2 rounded-xl text-xs' : 'px-3 py-2 rounded-2xl text-xs'
            } font-bold transition-all duration-150 cursor-pointer ${
              isActive ? palette.activeParent : palette.hover
            }`}
          >
            <Icon
              size={compactChild ? 15 : 17}
              className={`shrink-0 ${isActive ? 'text-white' : palette.icon}`}
            />
            <span className="truncate text-left">{node.label}</span>

            {badge && !isActive && (
              <span className="ml-auto text-[9px] font-black px-1.5 py-0.2 rounded bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 shrink-0">
                {badge}
              </span>
            )}

            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-white ml-auto shrink-0 animate-pulse" />
            )}
          </button>

          {canPin && (
            <button
              type="button"
              onClick={(e) => handleTogglePin(e, node.id)}
              aria-label={isPinned ? `Bỏ ghim ${node.label}` : `Ghim ${node.label} lên đầu`}
              title={isPinned ? 'Bỏ ghim' : 'Ghim lên đầu'}
              className={`w-7 h-7 shrink-0 flex items-center justify-center rounded-lg transition cursor-pointer ${
                isPinned
                  ? 'opacity-100 text-amber-700 dark:text-amber-400'
                  : 'opacity-0 group-hover:opacity-100 text-slate-600 dark:text-[#94A3B8] hover:text-orange-700'
              }`}
            >
              <Pin size={12} className={isPinned ? 'fill-amber-400' : ''} />
            </button>
          )}
        </div>
      );
    });
  };

  return (
    <aside
      aria-label="Sidebar điều hướng"
      data-sections={navSections.length}
      className={`hidden lg:flex flex-col border-r border-[#F1E5D8] dark:border-[#2B3A4F] bg-[#FFF9F2] dark:bg-[#131B24] transition-all duration-200 select-none z-40 sticky top-0 h-dvh ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-20 flex items-center justify-between px-4 border-b border-[#F1E5D8] dark:border-[#2B3A4F] shrink-0">
        <div
          onClick={() => handleItemClick('home', '#home')}
          className="flex items-center gap-3 cursor-pointer group min-w-0"
          title="HanziGo - Học tiếng Trung dễ hơn mỗi ngày"
        >
          <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-[#E85D3F] to-[#CB4529] flex items-center justify-center text-white font-bold shadow-md shadow-[#E85D3F]/25 group-hover:scale-105 transition-transform shrink-0">
            <span className="font-['Noto_Serif_SC'] text-2xl font-black">汉</span>
            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#F4B942] rounded-full border-2 border-[#FFF9F2] dark:border-[#131B24]" />
          </div>

          {!isCollapsed && (
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-[#243447] dark:text-white">
                  Hanzi<span className="text-[#E85D3F]">Go</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#FDEEEB] dark:bg-[#2D1E1B] text-orange-800 dark:text-orange-300">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-slate-600 dark:text-[#94A3B8] font-medium truncate">
                Nền tảng học tiếng Trung
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Action: Continue Learning CTA */}
      <div className={`border-b border-[#F1E5D8]/70 dark:border-[#2B3A4F]/70 shrink-0 ${isCollapsed ? 'py-2 px-2' : 'p-2.5'}`}>
        {isCollapsed ? (
          <button
            type="button"
            disabled={Boolean(isActiveExamSession)}
            onClick={() => {
              if (isActiveExamSession) return;
              playClickSound();
              if (onContinueLearning) onContinueLearning();
              else handleItemClick('roadmap', '#roadmap');
            }}
            title={lastLesson ? `Tiếp tục học: ${lastLesson.title}` : 'Tiếp tục học'}
            className="w-9 h-9 mx-auto rounded-xl bg-gradient-to-r from-[#E85D3F] to-[#CB4529] text-white flex items-center justify-center shadow-xs shadow-[#E85D3F]/25 hover:shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <Play size={13} className="fill-white ml-0.5" />
          </button>
        ) : (
          <button
            type="button"
            disabled={Boolean(isActiveExamSession)}
            onClick={() => {
              if (isActiveExamSession) return;
              playClickSound();
              if (onContinueLearning) onContinueLearning();
              else handleItemClick('roadmap', '#roadmap');
            }}
            className="w-full p-2 rounded-xl bg-gradient-to-r from-[#E85D3F] to-[#CB4529] hover:from-[#D44B2E] hover:to-[#B53B22] text-white shadow-xs shadow-[#E85D3F]/20 hover:shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-between group"
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                <Play size={12} className="fill-white ml-0.5" />
              </div>
              <div className="text-left min-w-0">
                <span className="block text-[9px] font-bold text-amber-200 uppercase tracking-wider leading-tight">
                  Tiếp tục học
                </span>
                <span className="block text-xs font-bold truncate text-white leading-tight">
                  {lastLesson ? lastLesson.title : 'Vào Lộ trình HSK'}
                </span>
              </div>
            </div>
            <ChevronRight size={13} className="text-white/80 group-hover:translate-x-0.5 transition-transform shrink-0 ml-1" />
          </button>
        )}
      </div>

      {/* Flat Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-2 space-y-3 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-800">
        {!isCollapsed && (
          <div className="space-y-2 pb-1">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#748092]" />
              <input
                type="text"
                value={menuFilter}
                onChange={(e) => setMenuFilter(e.target.value)}
                placeholder="Tìm nhanh mục học..."
                className="w-full rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-white/90 dark:bg-[#1E293B] pl-8 pr-3 py-1.5 text-[11px] font-medium text-[#243447] dark:text-white placeholder:text-[#94A3B8] focus:border-[#E85D3F] focus:outline-hidden"
              />
            </div>

            {!normalizedFilter && pinnedIds.length > 0 && (
              <div className="space-y-1">
                <p className="px-2 text-[9px] font-black uppercase tracking-wider text-slate-600 dark:text-[#94A3B8] flex items-center gap-1">
                  <Pin size={10} className="text-[#E85D3F]" />
                  Đã ghim nhanh
                </p>
                <div className="flex flex-wrap gap-1 px-1">
                  {pinnedIds.map((pid) => {
                    const meta = SMART_NAV_CATALOG[pid];
                    if (!meta) return null;
                    const isPinActive = activeTab === pid;
                    return (
                      <button
                        key={pid}
                        type="button"
                        disabled={Boolean(isActiveExamSession)}
                        onMouseEnter={() => prefetchRoute(pid)}
                        onTouchStart={() => prefetchRoute(pid)}
                        onClick={() => handleItemClick(pid, `#${pid}`)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                          isPinActive
                            ? 'bg-orange-700 text-white shadow-2xs'
                            : 'bg-white dark:bg-[#1E293B] text-[#243447] dark:text-[#CBD5E1] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] hover:text-[#E85D3F]'
                        }`}
                      >
                        {meta.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Nhóm 1: Học chính (4 mục phẳng) */}
        {filteredCore.length > 0 && (
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-[#94A3B8]">
                Học chính
              </p>
            )}
            {renderFlatItems(filteredCore, 'brand')}
          </div>
        )}

        {/* Nhóm 2: Luyện kỹ năng & AI (4 mục phẳng + nhóm Công cụ nâng cao thu gọn mặc định) */}
        {(filteredSkills.length > 0 || filteredAdvanced.length > 0) && (
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-[#94A3B8]">
                Luyện kỹ năng &amp; AI
              </p>
            )}
            {renderFlatItems(filteredSkills, 'brand')}

            {filteredAdvanced.length > 0 && !isCollapsed && (
              <div className="pt-0.5 space-y-1">
                <button
                  type="button"
                  aria-expanded={showAdvancedItems}
                  onClick={() => {
                    playClickSound();
                    setAdvancedOpen((prev) => !prev);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                    isAdvancedActive
                      ? 'text-orange-800 dark:text-orange-300 bg-[#FDEEEB]/70 dark:bg-[#2D1E1B]/40'
                      : 'text-slate-600 dark:text-[#94A3B8] hover:text-[#243447] dark:hover:text-white hover:bg-white dark:hover:bg-[#1E293B]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <SlidersHorizontal size={15} className="shrink-0" />
                    <span className="truncate">{ADVANCED_TOOLS_GROUP.label}</span>
                  </span>
                  <ChevronDown
                    size={14}
                    className={`shrink-0 transition-transform duration-200 ${
                      showAdvancedItems ? 'rotate-180' : '-rotate-90'
                    }`}
                  />
                </button>

                {showAdvancedItems && (
                  <div className="pl-2 ml-3 border-l-2 border-[#E9D8C6] dark:border-[#2B3A4F] space-y-0.5 animate-in fade-in duration-150">
                    {renderFlatItems(filteredAdvanced, 'brand', true)}
                  </div>
                )}
              </div>
            )}

            {filteredAdvanced.length > 0 && isCollapsed && (
              <button
                type="button"
                disabled={Boolean(isActiveExamSession)}
                onClick={() => handleItemClick('practice', '#practice')}
                title={ADVANCED_TOOLS_GROUP.label}
                className={`w-full flex items-center justify-center p-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                  isAdvancedActive
                    ? ACCENT_STYLES.brand.activeParent
                    : ACCENT_STYLES.brand.hover
                }`}
              >
                <SlidersHorizontal size={18} className={isAdvancedActive ? 'text-white' : ACCENT_STYLES.brand.icon} />
              </button>
            )}
          </div>
        )}

        {/* Nhóm 3: Tài liệu & Cộng đồng (3 mục phẳng) */}
        {filteredExplore.length > 0 && (
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-[#94A3B8]">
                Tài liệu &amp; Cộng đồng
              </p>
            )}
            {renderFlatItems(filteredExplore, 'brand')}
          </div>
        )}

        {/* Nhóm 4: Cổng vai trò (mỗi vai trò 1 dòng phẳng) */}
        {isTeacher && filteredTeacher.length > 0 && (
          <div className="space-y-1 pt-1 border-t border-[#F1E5D8]/70 dark:border-[#2B3A4F]/70">
            {!isCollapsed && (
              <p className="px-3 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Cổng Giáo viên
              </p>
            )}
            {renderFlatItems(filteredTeacher, 'emerald')}
          </div>
        )}

        {isAdmin && filteredAdmin.length > 0 && (
          <div className="space-y-1 pt-1 border-t border-[#F1E5D8]/70 dark:border-[#2B3A4F]/70">
            {!isCollapsed && (
              <p className="px-3 py-1 text-[10px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-400">
                Quản trị hệ thống
              </p>
            )}
            {renderFlatItems(filteredAdmin, 'rose')}
          </div>
        )}
      </nav>

      {/* Sidebar Footer: User Card & Collapse Toggle */}
      <div className="p-3 border-t border-[#F1E5D8] dark:border-[#2B3A4F] bg-white/50 dark:bg-[#1E293B]/40 shrink-0 space-y-2">
        {user ? (
          <div className={`flex items-center gap-2.5 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
            <div
              onClick={() => handleItemClick('profile', '#profile')}
              className="flex items-center gap-2.5 min-w-0 cursor-pointer group"
              title="Xem hồ sơ cá nhân"
            >
              <UserAvatar
                user={user}
                size="md"
                className="group-hover:scale-105 transition-transform"
              />
              {!isCollapsed && (
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#243447] dark:text-white truncate">
                    {user.name}
                  </p>
                  <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold truncate">
                    {isAdmin ? 'Quản trị viên' : user.role === 'teacher' ? 'Giáo viên' : user.level || 'HSK 1'}
                  </p>
                </div>
              )}
            </div>

            {!isCollapsed && onLogout && (
              <button
                type="button"
                onClick={onLogout}
                title="Đăng xuất"
                className="p-1.5 text-gray-400 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut size={15} />
              </button>
            )}
          </div>
        ) : (
          !isCollapsed && (
            <button
              type="button"
              onClick={() => onOpenAuth && onOpenAuth('login')}
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#E85D3F] to-[#CB4529] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              Đăng nhập / Đăng ký
            </button>
          )
        )}

        {/* Toggle Collapse Button */}
        <button
          type="button"
          onClick={() => {
            playClickSound();
            if (onToggleCollapse) onToggleCollapse();
          }}
          title={isCollapsed ? 'Mở rộng sidebar' : 'Thu gọn sidebar'}
          className="w-full py-1.5 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] text-slate-600 dark:text-[#94A3B8] hover:text-[#243447] dark:hover:text-white hover:bg-white dark:hover:bg-[#1E293B] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          {isCollapsed ? (
            <ChevronRight size={15} />
          ) : (
            <>
              <ChevronLeft size={15} />
              <span className="text-[11px]">Thu gọn</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
