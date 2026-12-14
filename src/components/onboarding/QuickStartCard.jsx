import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Compass, ArrowRight, X } from 'lucide-react';
import {
  ONBOARDING_GOAL_OPTIONS,
  ONBOARDING_LEVEL_OPTIONS,
  ONBOARDING_STEPS,
  dismissOnboardingChecklist,
  dismissRoleOnboardingChecklist,
  getOnboardingCompletionCount,
  getRecommendedStartAction,
  getRoleOnboardingCompletionCount,
  getRoleOnboardingProfile,
  markRoleOnboardingStepDone,
  readOnboardingState,
  updateOnboardingGoalProfile,
} from '../../services/onboardingGuideService.js';
import { useUnifiedTools } from '../../core/ecosystem/UnifiedToolsContext.tsx';
import { playClickSound } from '../../utils/audio';

export default function QuickStartCard({
  user = null,
  role = 'student',
  setActiveTab,
  onSelectLesson = null,
  onNavigate = null,
}) {
  const { isActiveExamSession } = useUnifiedTools() || {};
  const userKey = user?.id || user?.uid || 'guest';
  const normalizedRole = String(role || 'student').trim().toLowerCase();
  const roleProfile = getRoleOnboardingProfile(normalizedRole);
  const [guideState, setGuideState] = useState(() => readOnboardingState(user));

  useEffect(() => {
    setGuideState(readOnboardingState(user));
  }, [user, userKey]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const syncState = () => setGuideState(readOnboardingState(user));
    window.addEventListener('hanzigo_onboarding_updated', syncState);
    return () => window.removeEventListener('hanzigo_onboarding_updated', syncState);
  }, [user, userKey]);

  if (roleProfile) {
    const roleCompletedCount = getRoleOnboardingCompletionCount(guideState, roleProfile.role);
    const roleDismissed = Array.isArray(guideState.dismissedRoleChecklists)
      ? guideState.dismissedRoleChecklists.includes(roleProfile.role)
      : false;
    if (isActiveExamSession || roleDismissed || roleCompletedCount >= roleProfile.steps.length) {
      return null;
    }

    const handleRoleStepClick = (step) => {
      playClickSound();
      setGuideState(markRoleOnboardingStepDone(user, roleProfile.role, step.key));
      if (roleProfile.role === 'teacher' && onNavigate && step.teacherRoute) {
        onNavigate(step.teacherRoute);
      } else if (setActiveTab && step.targetTab) {
        setActiveTab(step.targetTab);
      }
      if (typeof window !== 'undefined' && step.targetHash) {
        window.location.hash = step.targetHash;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    return (
      <section
        aria-label={roleProfile.title}
        className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-sm space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#FDEEEB] dark:bg-[#2D1E1B] text-orange-800 dark:text-orange-300">
                <Compass size={13} />
                <span>{roleProfile.badge}</span>
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EBF8F2] dark:bg-[#162B21] text-emerald-700 dark:text-emerald-300">
                {roleCompletedCount}/{roleProfile.steps.length} bước
              </span>
            </div>
            <h2 className="text-sm sm:text-base font-black text-[#243447] dark:text-white">
              {roleProfile.title}
            </h2>
            <p className="text-[11px] text-slate-600 dark:text-[#94A3B8]">
              {roleProfile.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              setGuideState(dismissRoleOnboardingChecklist(user, roleProfile.role));
            }}
            aria-label="Ẩn hướng dẫn"
            className="min-h-11 px-3 py-2 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-slate-600 dark:text-[#94A3B8] hover:text-[#243447] dark:hover:text-white inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <X size={14} />
            <span>Ẩn</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {roleProfile.steps.map((step, idx) => {
            const done = Boolean(guideState.roleSteps?.[step.key]);
            return (
              <button
                key={step.key}
                type="button"
                onClick={() => handleRoleStepClick(step)}
                className={`min-h-11 p-3 rounded-2xl border text-left transition flex items-start gap-2.5 cursor-pointer ${
                  done
                    ? 'bg-[#EBF8F2]/70 dark:bg-[#162B21]/60 border-emerald-300 dark:border-emerald-800'
                    : 'bg-[#FFF9F2]/70 dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]/60'
                }`}
              >
                {done ? (
                  <CheckCircle2 size={16} className="text-[#45B97C] shrink-0 mt-0.5" />
                ) : (
                  <Circle size={16} className="text-slate-600 dark:text-[#94A3B8] shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p
                    className={`text-xs font-bold leading-snug ${
                      done ? 'text-emerald-800 dark:text-emerald-300' : 'text-[#243447] dark:text-white'
                    }`}
                  >
                    {idx + 1}. {step.title}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-[#94A3B8] mt-0.5">
                    {step.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  const completedCount = getOnboardingCompletionCount(guideState);
  if (isActiveExamSession || guideState.isChecklistDismissed || completedCount >= 3) {
    return null;
  }

  const recommendation = getRecommendedStartAction(guideState.goalProfile);

  const navigateTarget = (targetTab, targetHash) => {
    playClickSound();
    if (
      targetTab === 'roadmap' &&
      guideState.goalProfile.levelBand === 'beginner' &&
      typeof onSelectLesson === 'function' &&
      guideState.goalProfile.primaryGoal === 'roadmap'
    ) {
      if (setActiveTab) setActiveTab(targetTab);
      if (typeof window !== 'undefined' && targetHash) {
        window.location.hash = targetHash;
      }
      return;
    }
    if (setActiveTab && targetTab) {
      setActiveTab(targetTab);
    }
    if (typeof window !== 'undefined' && targetHash) {
      window.location.hash = targetHash;
    }
  };

  return (
    <section
      aria-label="Hướng dẫn khởi động nhanh 3 bước"
      className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-sm space-y-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#FDEEEB] dark:bg-[#2D1E1B] text-orange-800 dark:text-orange-300">
              <Compass size={13} />
              <span>Khởi động nhanh</span>
            </span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EBF8F2] dark:bg-[#162B21] text-emerald-700 dark:text-emerald-300">
              {completedCount}/3 bước
            </span>
          </div>
          <h2 className="text-sm sm:text-base font-black text-[#243447] dark:text-white">
            Chọn nhanh mục tiêu để bắt đầu đúng lộ trình
          </h2>
          <p className="text-[11px] text-slate-600 dark:text-[#94A3B8]">
            Có thể mở lại hướng dẫn bất cứ lúc nào ở nút &ldquo;?&rdquo; trên thanh đầu trang.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playClickSound();
            setGuideState(dismissOnboardingChecklist(user));
          }}
          aria-label="Ẩn hướng dẫn"
          className="min-h-11 px-3 py-2 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-slate-600 dark:text-[#94A3B8] hover:text-[#243447] dark:hover:text-white inline-flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <X size={14} />
          <span>Ẩn</span>
        </button>
      </div>

      {/* 2 Quick One-Tap Selectors + 1 Highlighted CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        <div className="lg:col-span-7 p-3 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-600 dark:text-[#94A3B8] mr-1">
              Trình độ:
            </span>
            {ONBOARDING_LEVEL_OPTIONS.map((opt) => {
              const active = guideState.goalProfile.levelBand === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setGuideState(updateOnboardingGoalProfile(user, { levelBand: opt.id }));
                  }}
                  className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-orange-700 border-transparent text-white shadow-xs'
                      : 'bg-white dark:bg-[#1E293B] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-[#CBD5E1]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-600 dark:text-[#94A3B8] mr-1">
              Mục tiêu:
            </span>
            {ONBOARDING_GOAL_OPTIONS.map((opt) => {
              const active = guideState.goalProfile.primaryGoal === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setGuideState(updateOnboardingGoalProfile(user, { primaryGoal: opt.id }));
                  }}
                  className={`min-h-11 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-emerald-700 border-emerald-700 text-white shadow-xs'
                      : 'bg-white dark:bg-[#1E293B] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-[#CBD5E1]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 p-3.5 rounded-2xl bg-[#FFF9F2] dark:bg-[#131B24] border border-[#E85D3F]/30 flex flex-col justify-between gap-2.5">
          <div className="space-y-1">
            <p className="text-xs font-black text-[#243447] dark:text-white">
              {recommendation.title}
            </p>
            <p className="text-[11px] text-slate-600 dark:text-[#94A3B8] leading-relaxed">
              {recommendation.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTarget(recommendation.targetTab, recommendation.targetHash)}
            className="min-h-11 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-orange-700 hover:bg-red-700 text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <span>{recommendation.ctaLabel}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* 3-Step Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {ONBOARDING_STEPS.map((step, idx) => {
          const done = Boolean(guideState.steps[step.key]);
          return (
            <button
              key={step.key}
              type="button"
              onClick={() => navigateTarget(step.targetTab, step.targetHash)}
              className={`min-h-11 p-3 rounded-2xl border text-left transition flex items-start gap-2.5 cursor-pointer ${
                done
                  ? 'bg-[#EBF8F2]/70 dark:bg-[#162B21]/60 border-emerald-300 dark:border-emerald-800'
                  : 'bg-[#FFF9F2]/70 dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]/60'
              }`}
            >
              {done ? (
                <CheckCircle2 size={16} className="text-[#45B97C] shrink-0 mt-0.5" />
              ) : (
                <Circle size={16} className="text-slate-600 dark:text-[#94A3B8] shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <p className={`text-xs font-bold leading-snug ${done ? 'text-emerald-800 dark:text-emerald-300' : 'text-[#243447] dark:text-white'}`}>
                  {idx + 1}. {step.title}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-[#94A3B8] mt-0.5">
                  {step.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
