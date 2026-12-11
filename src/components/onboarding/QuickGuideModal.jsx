import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  GraduationCap,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { resetAllGuideTips } from '../../services/onboardingGuideService.js';
import { useUnifiedTools } from '../../core/ecosystem/UnifiedToolsContext.tsx';
import { playClickSound } from '../../utils/audio';

const GUIDE_SCENARIOS = [
  {
    id: 'zero_start',
    label: 'Mới học từ 0',
    title: 'Mới học tiếng Trung từ con số 0',
    icon: Compass,
    targetTab: 'roadmap',
    targetHash: '#roadmap',
    ctaLabel: 'Đi tới Lộ trình ngay',
    steps: [
      'Mở Lộ trình → học Bài 1–5 để nắm chắc Pinyin, 4 thanh điệu và biến điệu.',
      'Mở Từ điển & Tập viết Hán tự (hoặc tab Tập viết nét) để luyện 7 nguyên tắc bút thuận.',
      'Chạm vào từ khóa và lưu về Workspace SRS để ôn Flashcard hằng ngày.',
    ],
  },
  {
    id: 'hsk_exam',
    label: 'Ôn thi HSK',
    title: 'Ôn thi HSK 2.0 (1–6) & HSK 3.0 (1–9)',
    icon: Award,
    targetTab: 'hsk',
    targetHash: '#hsk',
    ctaLabel: 'Đi tới Phòng thi HSK',
    steps: [
      'Chọn đúng hệ mục tiêu: HSK 2.0 (6 cấp) hoặc HSK 3.0 (9 cấp, thêm kỹ năng Dịch & Nói).',
      'Khởi động bằng chế độ Tự luyện (xem Pinyin & giải thích ngay sau mỗi câu).',
      'Khi vững hãy bật Thi thật CBT (tính giờ khóa từng phần) và ôn lại câu sai ở Sổ lỗi sai.',
    ],
  },
  {
    id: 'five_skills',
    label: '5 Kỹ năng',
    title: 'Luyện 5 Kỹ năng chuyên sâu',
    icon: Target,
    targetTab: 'practice',
    targetHash: '#practice',
    ctaLabel: 'Đi tới Trung tâm Kỹ năng',
    steps: [
      'Nghe & Chép chính tả: điều chỉnh tốc độ audio 0.75x–1.5x và luyện nghe theo cấp HSK.',
      'Nói & Tập viết: thu âm chấm thanh điệu HSKK hoặc rèn bài viết theo cấp (看图写话 / 80字 / 缩写).',
      'Bôi đen bất kỳ chữ Hán nào khi đọc để tra Hán-Việt, hoặc luyện Dịch HSK 7–9.',
    ],
  },
  {
    id: 'ai_and_library',
    label: 'AI & Tài liệu',
    title: 'Khai thác Lão Sư AI & Thư viện Tài liệu',
    icon: Sparkles,
    targetTab: 'conversation',
    targetHash: '#conversation/tutor',
    ctaLabel: 'Đi tới Lão Sư AI',
    steps: [
      'Mở Lão Sư AI và chọn đúng chế độ: Hỏi đáp · Hội thoại · Chấm viết · Luyện HSKK.',
      'Bôi đen cụm chữ Hán ở bài học / bài đọc để hỏi ngữ pháp hoặc đẩy thẳng sang Lão Sư AI.',
      'Vào Thư viện Tài liệu, chuyển chế độ Danh sách để lọc nhanh tài liệu HanziGo và nguồn mở.',
    ],
  },
];

const ADMIN_GUIDE_SCENARIO = {
  id: 'admin_ops',
  label: 'Quản trị viên',
  title: '3 bước vận hành nhanh cho Quản trị viên',
  icon: ShieldCheck,
  targetTab: 'admin',
  targetHash: '#admin?tab=overview',
  ctaLabel: 'Mở Trung Tâm Quản Trị',
  steps: [
    'Mở Quản trị → Người dùng & Phân quyền (#admin?tab=users) để duyệt vai trò Student / Teacher / Admin.',
    'Vào Kiểm duyệt & Kho đề (#admin?tab=moderation) hoặc Kho Tài liệu để xử lý báo cáo và đồng bộ học liệu.',
    'Kiểm tra Hệ thống, AI & Log lỗi (#admin?tab=ai_metrics) để theo dõi lỗi client 24h và phản hồi Lão Sư AI.',
  ],
};

const TEACHER_GUIDE_SCENARIO = {
  id: 'teacher_ops',
  label: 'Giáo viên',
  title: '3 bước giảng dạy nhanh cho Giáo viên',
  icon: GraduationCap,
  targetTab: 'teacher',
  targetHash: '#teacher/classes',
  ctaLabel: 'Quản lý Lớp học ngay',
  steps: [
    'Mở Cổng Giáo viên → Quản lý Lớp (#teacher/classes) để tạo lớp mới và chia sẻ mã tham gia cho học viên.',
    'Dùng AI Lesson Studio (#teacher/ai-studio) để soạn nhanh giáo án và bài luyện theo cấp HSK 1–9.',
    'Theo dõi bài nộp tại Chấm bài tập (#teacher/grading) và nhắc ôn kịp thời học viên tụt tiến độ.',
  ],
};

export default function QuickGuideModal({
  isOpen = false,
  onClose,
  user = null,
  setActiveTab,
}) {
  const { isActiveExamSession } = useUnifiedTools() || {};
  const [selectedId, setSelectedId] = useState(null);
  const [resetNotice, setResetNotice] = useState(false);

  const normalizedRole =
    user && user.status !== 'blocked' ? String(user.role || 'student').trim().toLowerCase() : 'student';
  const scenarios =
    normalizedRole === 'admin'
      ? [ADMIN_GUIDE_SCENARIO, ...GUIDE_SCENARIOS]
      : normalizedRole === 'teacher'
        ? [TEACHER_GUIDE_SCENARIO, ...GUIDE_SCENARIOS]
        : GUIDE_SCENARIOS;

  useEffect(() => {
    if (!isOpen || isActiveExamSession || typeof window === 'undefined') return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isActiveExamSession, onClose]);

  if (!isOpen || isActiveExamSession) return null;

  const activeScenario =
    scenarios.find((s) => s.id === selectedId) || scenarios[0];
  const ScenarioIcon = activeScenario.icon || BookOpen;

  const handleNavigate = (tab, hash) => {
    playClickSound();
    if (setActiveTab && tab) setActiveTab(tab);
    if (typeof window !== 'undefined' && hash) {
      window.location.hash = hash;
    }
    onClose?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-guide-modal-title"
        className="bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] rounded-3xl max-w-2xl w-full shadow-2xl p-4 sm:p-6 space-y-4 max-h-screen overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#F1E5D8] dark:border-[#2B3A4F]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FDEEEB] dark:bg-[#2D1E1B] text-[#E85D3F] flex items-center justify-center shrink-0">
              <HelpCircle size={20} />
            </div>
            <div className="min-w-0">
              <h2
                id="quick-guide-modal-title"
                className="text-base sm:text-lg font-black text-[#243447] dark:text-white"
              >
                Hướng dẫn sử dụng nhanh HanziGo
              </h2>
              <p className="text-xs text-[#748092] dark:text-[#94A3B8]">
                Chọn đúng kịch bản bạn đang cần (mỗi kịch bản 3 bước gọn)
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Đóng hướng dẫn"
            onClick={() => {
              playClickSound();
              onClose?.();
            }}
            className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-[#748092] hover:text-[#E85D3F] shrink-0 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Compact Scenario Tabs */}
        <div
          className={
            scenarios.length <= 4
              ? 'grid grid-cols-2 sm:grid-cols-4 gap-2'
              : 'flex flex-wrap gap-2'
          }
        >
          {scenarios.map((sc) => {
            const Icon = sc.icon;
            const active = sc.id === activeScenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  playClickSound();
                  setSelectedId(sc.id);
                }}
                className={`min-h-11 px-3 py-2 rounded-2xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  active
                    ? 'bg-[#E85D3F] border-[#E85D3F] text-white shadow-xs'
                    : 'bg-[#FFF9F2] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-[#CBD5E1] hover:border-[#E85D3F]/60'
                }`}
              >
                <Icon size={14} className="shrink-0" />
                <span className="truncate">{sc.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Scenario 3-Bullet Guide */}
        <div className="p-4 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-3">
          <div className="flex items-center gap-2">
            <ScenarioIcon size={16} className="text-[#E85D3F] shrink-0" />
            <h3 className="text-sm font-black text-[#243447] dark:text-white">
              {activeScenario.title}
            </h3>
          </div>

          <ul className="space-y-2 text-xs text-[#243447] dark:text-[#CBD5E1]">
            {activeScenario.steps.map((text, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-[#E85D3F]/15 text-[#E85D3F] font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed break-words">{text}</span>
              </li>
            ))}
          </ul>

          <div className="pt-1">
            <button
              type="button"
              onClick={() =>
                handleNavigate(activeScenario.targetTab, activeScenario.targetHash)
              }
              className="min-h-11 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#E85D3F] hover:bg-[#CB4529] text-white text-xs font-bold shadow-sm cursor-pointer"
            >
              <span>{activeScenario.ctaLabel}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Footer: Restore Dismissed Checklist & Micro-Tips */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F1E5D8] dark:border-[#2B3A4F]">
          <button
            type="button"
            onClick={() => {
              playClickSound();
              resetAllGuideTips(user);
              setResetNotice(true);
              setTimeout(() => setResetNotice(false), 3000);
            }}
            className="min-h-11 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#748092] dark:text-[#94A3B8] hover:text-[#E85D3F] cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Hiện lại các mẹo hướng dẫn</span>
          </button>

          {resetNotice && (
            <span className="text-xs font-bold text-[#45B97C]">
              ✓ Đã bật lại Checklist khởi động &amp; 5 mẹo ngữ cảnh!
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
