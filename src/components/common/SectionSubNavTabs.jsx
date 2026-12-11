import React from 'react';
import { SECTION_SUB_NAV_GROUPS } from '../navigation/navTreeConfig';
import { playClickSound } from '../../utils/audio';

export default function SectionSubNavTabs({
  group,
  activeId,
  setActiveTab = null,
  onSelectTab = null,
  className = '',
}) {
  const config = SECTION_SUB_NAV_GROUPS[group];
  if (!config || !Array.isArray(config.items) || config.items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label={config.ariaLabel}
      className={`flex items-center gap-1.5 overflow-x-auto pb-1 ${className}`}
    >
      {config.items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playClickSound();
              if (typeof window !== 'undefined' && item.hash) {
                window.location.hash = item.hash;
              }
              if (onSelectTab) {
                onSelectTab(item.id);
              } else if (setActiveTab) {
                setActiveTab(item.id);
              }
            }}
            className={`min-h-11 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              isActive
                ? 'bg-[#E85D3F] text-white shadow-sm'
                : 'bg-white dark:bg-[#1E293B] text-[#243447] dark:text-[#CBD5E1] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]/60 hover:text-[#E85D3F]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
