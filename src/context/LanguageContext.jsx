import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const UI_LANG_STORAGE_KEY = 'hanzigo_ui_lang';

export const UI_TRANSLATIONS = {
  vi: {
    'header.continue': 'Tiếp tục học',
    'header.search': 'Tìm kiếm...',
    'header.suggest': 'Gợi ý:',
    'header.login': 'Đăng nhập',
    'header.start': 'Bắt đầu học',
    'header.profile': 'Hồ sơ cá nhân',
    'header.logout': 'Đăng xuất',
    'header.days': 'ngày',
    'header.guide': 'Hướng dẫn sử dụng HanziGo',
    'header.guide_title': 'Hướng dẫn nhanh & Mở lại mẹo',
    'header.sound_on': 'Âm thanh: Bật',
    'header.sound_off': 'Âm thanh: Tắt',
    'header.theme_dark': 'Giao diện: Tối',
    'header.theme_light': 'Giao diện: Sáng',
    'header.lang_switch': 'Chuyển sang tiếng Trung (中文)',
    'header.lang_badge': 'VI',
  },
  zh: {
    'header.continue': '继续学习',
    'header.search': '搜索...',
    'header.suggest': '推荐:',
    'header.login': '登录',
    'header.start': '开始学习',
    'header.profile': '个人资料',
    'header.logout': '退出登录',
    'header.days': '天',
    'header.guide': '使用指南',
    'header.guide_title': '快速指南与提示',
    'header.sound_on': '音效：开启',
    'header.sound_off': '音效：关闭',
    'header.theme_dark': '主题：深色',
    'header.theme_light': '主题：浅色',
    'header.lang_switch': 'Chuyển sang tiếng Việt (VI)',
    'header.lang_badge': '中',
  },
};

function readInitialLang() {
  if (typeof window === 'undefined') return 'vi';
  try {
    const saved = window.localStorage.getItem(UI_LANG_STORAGE_KEY);
    return saved === 'zh' ? 'zh' : 'vi';
  } catch {
    return 'vi';
  }
}

const LanguageContext = createContext({
  lang: 'vi',
  setLang: () => {},
  toggleLang: () => {},
  t: (key, fallback = '') => fallback || UI_TRANSLATIONS.vi[key] || key,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang);

  const setLang = useCallback((nextLang) => {
    const normalized = nextLang === 'zh' ? 'zh' : 'vi';
    setLangState(normalized);
    try {
      window.localStorage.setItem(UI_LANG_STORAGE_KEY, normalized);
    } catch {}
    if (typeof document !== 'undefined') {
      document.documentElement.lang = normalized === 'zh' ? 'zh-CN' : 'vi';
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('hanzigo:lang-changed', { detail: { lang: normalized } }));
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'zh' ? 'vi' : 'zh');
  }, [lang, setLang]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'vi';
    }
    let cancelled = false;
    if (lang === 'zh') {
      Promise.all([
        import('../data/i18n/viToZhUiDict.js'),
        import('./zhUiTranslator.js'),
      ])
        .then(([dictMod, transMod]) => {
          if (cancelled) return;
          transMod.applyZhUiTranslation(dictMod.VI_TO_ZH_EXACT, dictMod.VI_TO_ZH_SUBPHRASES);
        })
        .catch(() => {});
    } else {
      import('./zhUiTranslator.js')
        .then((transMod) => {
          if (cancelled) return;
          transMod.revertToVietnameseUi();
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const t = useCallback(
    (key, fallback = '') => {
      const table = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.vi;
      return table[key] ?? UI_TRANSLATIONS.vi[key] ?? fallback ?? key;
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t }),
    [lang, setLang, toggleLang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
