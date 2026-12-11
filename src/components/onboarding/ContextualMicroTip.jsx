import React, { useEffect, useState } from 'react';
import { Lightbulb, X } from 'lucide-react';
import {
  CONTEXTUAL_MICRO_TIPS,
  dismissTip,
  isTipVisible,
} from '../../services/onboardingGuideService.js';
import { useUnifiedTools } from '../../core/ecosystem/UnifiedToolsContext.tsx';
import { playClickSound } from '../../utils/audio';

export default function ContextualMicroTip({
  tipId,
  user = null,
  text = null,
  disabled = false,
  className = '',
}) {
  const { isActiveExamSession } = useUnifiedTools() || {};
  const userKey = user?.id || user?.uid || 'guest';
  const [visible, setVisible] = useState(() =>
    !disabled && isTipVisible(user, tipId, { isActiveExamSession: Boolean(isActiveExamSession) })
  );

  useEffect(() => {
    setVisible(
      !disabled && isTipVisible(user, tipId, { isActiveExamSession: Boolean(isActiveExamSession) })
    );
  }, [user, userKey, tipId, disabled, isActiveExamSession]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const syncTip = () => {
      setVisible(
        !disabled && isTipVisible(user, tipId, { isActiveExamSession: Boolean(isActiveExamSession) })
      );
    };
    window.addEventListener('hanzigo_onboarding_updated', syncTip);
    return () => window.removeEventListener('hanzigo_onboarding_updated', syncTip);
  }, [user, userKey, tipId, disabled, isActiveExamSession]);

  const resolvedText = text || CONTEXTUAL_MICRO_TIPS[tipId];
  if (!visible || !resolvedText || disabled || isActiveExamSession) {
    return null;
  }

  return (
    <div
      role="status"
      className={`rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/90 dark:bg-amber-950/30 px-3.5 py-2 flex items-center justify-between gap-2 text-xs text-amber-950 dark:text-amber-100 ${className}`}
    >
      <div className="flex items-start sm:items-center gap-2 min-w-0">
        <Lightbulb size={15} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
        <p className="leading-snug break-words">{resolvedText}</p>
      </div>
      <button
        type="button"
        aria-label="Đóng mẹo"
        onClick={() => {
          playClickSound();
          dismissTip(user, tipId);
          setVisible(false);
        }}
        className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50 shrink-0 cursor-pointer"
      >
        <X size={15} />
      </button>
    </div>
  );
}
