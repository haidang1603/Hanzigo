import React, { createContext, useCallback, useContext, useState } from 'react';
import { supabase, isSupabaseConfigured, getClientAuthHeaders } from '../../supabase/config.js';
import { playChineseTts } from '../../services/ttsAudioService.js';
import {
  searchDictionaryMultimodal,
  segmentSentenceIntoTokens,
  type DictionaryEntry,
} from '../../services/dictionaryService.ts';
import { listVocabItems } from '../../services/vocabWorkspaceService.ts';
import {
  useUnifiedEcosystemStore,
  type UnifiedSourceContext,
} from './useUnifiedEcosystemStore.ts';
import type {
  DictionaryEntryRow,
  GrammarPointRow,
  SourceContextPayload,
  UnifiedToolTab,
  UserVocabItemRow,
} from '../../types/unifiedEcosystem.types.ts';

interface ToastBanner {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

type LegacyWordPayload = {
  simplified: string;
  pinyin?: string;
  han_viet?: string;
  meaning_vi?: string;
  hsk_level?: number;
};

type BaseStoreValue = ReturnType<typeof useUnifiedEcosystemStore>;

export interface UnifiedToolsContextValue
  extends Omit<
    BaseStoreValue,
    'quickSaveToVocabulary' | 'closeDrawer' | 'dismissToast' | 'sourceContext'
  > {
  isOpen: boolean;
  selectedText: string;
  sourceContext: (UnifiedSourceContext & Partial<SourceContextPayload>) | null;
  isLoading: boolean;
  dictionaryResults: DictionaryEntryRow[];
  activeDictionaryEntry: DictionaryEntryRow | null;
  grammarResults: GrammarPointRow[];
  savedVocabItem: UserVocabItemRow | null;
  toasts: ToastBanner[];
  openToolDrawer: (
    tab: UnifiedToolTab,
    hanziText: string,
    context?: SourceContextPayload
  ) => Promise<void>;
  closeDrawer: () => void;
  selectDictionaryEntry: (entry: DictionaryEntryRow) => void;
  quickSaveToVocabulary: (
    wordOrText: string | LegacyWordPayload,
    context?: SourceContextPayload | UnifiedSourceContext,
    explicitEntry?: DictionaryEntryRow
  ) => Promise<void>;
  recordDimensionScore: (
    simplified: string,
    dimension: 'meaning' | 'writing' | 'pronunciation',
    score: number
  ) => Promise<void>;
  speakChineseText: (text: string, rate?: number, voice?: string) => void;
  dismissToast: (id?: string) => void;
  isActiveExamSession: boolean;
  setActiveExamSession: (active: boolean) => void;
}

const GLOBAL_CTX_KEY = '__HANZIGO_UNIFIED_TOOLS_CONTEXT__';
const globalStore = globalThis as unknown as Record<string, unknown>;
const UnifiedToolsContext: React.Context<UnifiedToolsContextValue | null> =
  (globalStore[GLOBAL_CTX_KEY] as React.Context<UnifiedToolsContextValue | null> | undefined) ||
  ((globalStore[GLOBAL_CTX_KEY] = createContext<UnifiedToolsContextValue | null>(
    null
  )) as React.Context<UnifiedToolsContextValue | null>);

const mapDictEntryToRow = (entry: DictionaryEntry): DictionaryEntryRow => ({
  id: entry.id,
  simplified: entry.simplified,
  traditional: entry.traditional || entry.simplified,
  pinyin_numeric: entry.pinyin_numeric || entry.pinyin_display,
  pinyin_display: entry.pinyin_display,
  pinyin_clean: entry.pinyin_clean,
  han_viet: entry.han_viet || '',
  hsk_2_level: entry.hsk_2_level ?? null,
  hsk_3_level: entry.hsk_3_level ?? null,
  frequency_rank: entry.frequency_rank ?? 5000,
  pos_meanings: entry.pos_meanings || [],
  decomposition: entry.decomposition || null,
  measure_words: entry.measure_words || [],
  synonyms_antonyms: entry.synonyms_antonyms
    ? {
        synonyms: entry.synonyms_antonyms.synonyms,
        antonyms: entry.synonyms_antonyms.antonyms,
      }
    : undefined,
  examples: entry.examples || [],
});

interface UnifiedToolsProviderProps {
  user?: { id?: string | null } | null;
  children: React.ReactNode;
}

export const UnifiedToolsProvider: React.FC<UnifiedToolsProviderProps> = ({
  user,
  children,
}) => {
  const store = useUnifiedEcosystemStore(user);

  const [localIsOpen, setLocalIsOpen] = useState(false);
  const [localSelectedText, setLocalSelectedText] = useState('');
  const [localSourceContext, setLocalSourceContext] = useState<SourceContextPayload | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [dictionaryResults, setDictionaryResults] = useState<DictionaryEntryRow[]>([]);
  const [activeDictionaryEntry, setActiveDictionaryEntry] = useState<DictionaryEntryRow | null>(null);
  const [grammarResults, setGrammarResults] = useState<GrammarPointRow[]>([]);
  const [savedVocabItem, setSavedVocabItem] = useState<UserVocabItemRow | null>(null);
  const [toasts, setToasts] = useState<ToastBanner[]>([]);
  const [isActiveExamSession, setIsActiveExamSession] = useState(false);

  const setActiveExamSession = useCallback((active: boolean) => {
    const next = Boolean(active);
    setIsActiveExamSession(next);
    globalStore.__HANZIGO_ACTIVE_EXAM_SESSION__ = next;
  }, []);

  const pushToast = useCallback((message: string, type: ToastBanner['type'] = 'success') => {
    const id =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback(
    (id?: string) => {
      if (id) {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      } else {
        setToasts([]);
      }
      store.dismissToast();
    },
    [store]
  );

  const speakChineseText = useCallback((text: string, rate?: number, voice?: string) => {
    void playChineseTts(text, {
      ...(rate !== undefined ? { rate } : {}),
      ...(voice ? { voice } : {}),
    });
  }, []);

  const fetchUnifiedDataForText = useCallback(async (rawText: string, contextSentence?: string) => {
    const cleanText = rawText.trim();
    if (!cleanText) return;

    const hasSupabase = Boolean(supabase && isSupabaseConfigured);
    setIsLoading(true);
    try {
      let finalDictEntries: DictionaryEntryRow[] = [];

      if (hasSupabase && supabase) {
        const { data: exactDict } = await supabase
          .from('dictionary_entries')
          .select('*')
          .or(`simplified.eq.${cleanText},traditional.eq.${cleanText},pinyin_clean.ilike.${cleanText}`)
          .limit(5);

        finalDictEntries = (exactDict as DictionaryEntryRow[]) || [];

        if (finalDictEntries.length === 0) {
          const firstTwoChars = cleanText.slice(0, 2);
          const { data: fuzzyDict } = await supabase
            .from('dictionary_entries')
            .select('*')
            .ilike('simplified', `%${firstTwoChars}%`)
            .order('frequency_rank', { ascending: true })
            .limit(8);
          finalDictEntries = (fuzzyDict as DictionaryEntryRow[]) || [];
        }
      }

      // Fallback & sentence segmentation: tách từ trong câu dài + tra từ điển cục bộ + AI
      const hasExactMatch = finalDictEntries.some((e) => e.simplified === cleanText);
      if (!hasExactMatch) {
        const segmentedTokens = segmentSentenceIntoTokens(cleanText);
        const tokenEntries = segmentedTokens
          .map((t) => t.entry)
          .filter((e): e is DictionaryEntry => Boolean(e))
          .map(mapDictEntryToRow);

        const multimodal = await searchDictionaryMultimodal(cleanText, { limit: 8 });
        const multiRows = (multimodal.entries || []).map(mapDictEntryToRow);

        // Gọi AI giải thích toàn bộ từ/cụm/câu nếu chưa có mục từ chính xác (kèm cache localStorage)
        let aiEntry: DictionaryEntryRow | null = null;
        try {
          const cacheKey = 'hanzigo_ai_unified_dict_v1';
          const rawCache =
            typeof localStorage !== 'undefined' ? localStorage.getItem(cacheKey) : null;
          const cacheObj: Record<string, DictionaryEntryRow> = rawCache ? JSON.parse(rawCache) : {};

          if (cacheObj[cleanText]) {
            aiEntry = cacheObj[cleanText];
          } else if (typeof fetch !== 'undefined') {
            const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
            const timeoutId = controller ? setTimeout(() => controller.abort(), 9000) : null;
            let aiRes: Response;
            try {
              const authHeaders = await getClientAuthHeaders();
              aiRes = await fetch('/api/ai/grade', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...authHeaders },
                ...(controller ? { signal: controller.signal } : {}),
                body: JSON.stringify({
                  type: 'dictionary',
                  query: cleanText,
                  contextSentence: contextSentence || cleanText,
                }),
              });
            } finally {
              if (timeoutId !== null) clearTimeout(timeoutId);
            }
            if (aiRes.ok) {
              const payload = await aiRes.json();
              const r = payload?.result;
              if (r && r.simplified) {
                aiEntry = {
                  id: `ai-dict-${cleanText}-${Date.now()}`,
                  simplified: String(r.simplified || cleanText),
                  traditional: String(r.traditional || cleanText),
                  pinyin_display: String(r.pinyin_display || ''),
                  pinyin_numeric: String(r.pinyin_numeric || r.pinyin_display || ''),
                  pinyin_clean: String(r.pinyin_clean || ''),
                  han_viet: String(r.han_viet || ''),
                  hsk_2_level: typeof r.hsk_2_level === 'number' ? r.hsk_2_level : null,
                  hsk_3_level: typeof r.hsk_3_level === 'number' ? r.hsk_3_level : null,
                  frequency_rank: 9999,
                  pos_meanings: Array.isArray(r.pos_meanings) ? r.pos_meanings : [],
                  examples: Array.isArray(r.examples) ? r.examples : [],
                  decomposition:
                    r.decomposition && typeof r.decomposition === 'object' ? r.decomposition : null,
                  measure_words: Array.isArray(r.measure_words) ? r.measure_words : [],
                };
                if (typeof localStorage !== 'undefined') {
                  cacheObj[cleanText] = aiEntry;
                  localStorage.setItem(cacheKey, JSON.stringify(cacheObj));
                }
              }
            }
          }
        } catch {
          // ignore AI fallback errors
        }

        const seen = new Set<string>();
        const combined: DictionaryEntryRow[] = [];
        for (const row of [
          ...(aiEntry ? [aiEntry] : []),
          ...finalDictEntries,
          ...multiRows,
          ...tokenEntries,
        ]) {
          if (!seen.has(row.simplified)) {
            seen.add(row.simplified);
            combined.push(row);
          }
        }
        finalDictEntries = combined.slice(0, 12);
      }

      setDictionaryResults(finalDictEntries);
      const primaryEntry = finalDictEntries[0] || null;
      setActiveDictionaryEntry(primaryEntry);

      if (hasSupabase && supabase) {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser();

        const sentenceToAnalyze = contextSentence || cleanText;
        const { data: allGrammarPoints } = await supabase
          .from('grammar_points')
          .select('*')
          .order('hsk_level', { ascending: true })
          .limit(30);

        if (allGrammarPoints) {
          const matchedGrammar = (allGrammarPoints as GrammarPointRow[]).filter((gp) => {
            const coreTokens = gp.pattern_display
              .replace(/[SOV+……/\s()]/g, ' ')
              .split(' ')
              .filter((t) => t.length >= 1 && /[\u4e00-\u9fa5]/.test(t));

            return (
              coreTokens.some((kw) => sentenceToAnalyze.includes(kw)) ||
              gp.pattern_display.includes(cleanText)
            );
          });

          setGrammarResults(
            matchedGrammar.length > 0
              ? matchedGrammar
              : (allGrammarPoints as GrammarPointRow[]).slice(0, 3)
          );
        }

        if (authUser) {
          const targetWord = primaryEntry ? primaryEntry.simplified : cleanText;
          const { data: existingVocab } = await supabase
            .from('user_vocab_items')
            .select('*')
            .eq('user_id', authUser.id)
            .eq('simplified', targetWord)
            .maybeSingle();

          setSavedVocabItem((existingVocab as UserVocabItemRow) || null);
        } else {
          const targetWord = primaryEntry ? primaryEntry.simplified : cleanText;
          const localItems = await listVocabItems(null);
          const localMatch = localItems.find((it) => it.simplified === targetWord);
          setSavedVocabItem(
            localMatch
              ? {
                id: localMatch.id,
                user_id: 'guest',
                deck_id: localMatch.deck_id,
                simplified: localMatch.simplified,
                pinyin: localMatch.pinyin,
                han_viet: localMatch.han_viet,
                meaning_vi: localMatch.meaning_vi,
                hsk_level: localMatch.hsk_level,
                source_context: (localMatch.source_context || []) as SourceContextPayload[],
                meaning_mastery: localMatch.meaning_mastery,
                writing_mastery: localMatch.writing_mastery,
                pronunciation_mastery: localMatch.pronunciation_mastery,
              }
              : null
          );
        }
      } else {
        setGrammarResults([]);
        const localItems = await listVocabItems(null);
        const localMatch = localItems.find((it) => it.simplified === cleanText);
        setSavedVocabItem(
          localMatch
            ? {
              id: localMatch.id,
              user_id: 'guest',
              deck_id: localMatch.deck_id,
              simplified: localMatch.simplified,
              pinyin: localMatch.pinyin,
              han_viet: localMatch.han_viet,
              meaning_vi: localMatch.meaning_vi,
              hsk_level: localMatch.hsk_level,
              source_context: (localMatch.source_context || []) as SourceContextPayload[],
              meaning_mastery: localMatch.meaning_mastery,
              writing_mastery: localMatch.writing_mastery,
              pronunciation_mastery: localMatch.pronunciation_mastery,
            }
            : null
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const openToolDrawer = useCallback(
    async (tab: UnifiedToolTab, hanziText: string, context?: SourceContextPayload) => {
      const clean = hanziText.trim();
      if (!clean) return;
      setLocalSelectedText(clean);
      setLocalSourceContext(context || { source_type: 'selection', sentence_zh: clean });
      store.setActiveTab(tab);
      setLocalIsOpen(true);

      const mappedCtx: UnifiedSourceContext | undefined = context
        ? {
          sourceType:
            context.source_type === 'reading' ||
              context.source_type === 'listening' ||
              context.source_type === 'dictionary' ||
              context.source_type === 'grammar'
              ? context.source_type
              : 'dictionary',
          sourceId: context.source_id,
          sentenceZh: context.sentence_zh,
          sentencePinyin: context.sentence_pinyin,
          sentenceVi: context.sentence_vi,
        }
        : undefined;

      if (tab === 'dictionary') {
        store.openQuickDictionary(clean, mappedCtx ?? null);
      } else if (tab === 'grammar') {
        store.openQuickGrammarParser(clean);
      } else if (tab === 'writing') {
        store.openQuickWritingModal(clean, context?.source_id);
      } else if (tab === 'pronunciation') {
        store.openQuickPronunciationModal(clean, context?.sentence_pinyin || '');
      }

      await fetchUnifiedDataForText(clean, context?.sentence_zh);
    },
    [fetchUnifiedDataForText, store]
  );

  const closeDrawer = useCallback(() => {
    setLocalIsOpen(false);
    store.closeDrawer();
  }, [store]);

  const selectDictionaryEntry = useCallback((entry: DictionaryEntryRow) => {
    setActiveDictionaryEntry(entry);
    setLocalSelectedText(entry.simplified);
  }, []);

  const quickSaveToVocabulary = useCallback(
    async (
      wordOrText: string | LegacyWordPayload,
      context?: SourceContextPayload | UnifiedSourceContext,
      explicitEntry?: DictionaryEntryRow
    ) => {
      if (typeof wordOrText !== 'string') {
        await store.quickSaveToVocabulary(wordOrText, context as UnifiedSourceContext | undefined);
        return;
      }

      const cleanWord = wordOrText.trim();
      if (!cleanWord) return;

      let authUser: { id: string } | null = null;
      if (supabase && isSupabaseConfigured) {
        try {
          const { data } = await supabase.auth.getUser();
          authUser = data?.user || null;
        } catch {
          authUser = null;
        }
      }

      let entry = explicitEntry || activeDictionaryEntry;
      if ((!entry || entry.simplified !== cleanWord) && supabase && isSupabaseConfigured) {
        try {
          const { data } = await supabase
            .from('dictionary_entries')
            .select('*')
            .eq('simplified', cleanWord)
            .maybeSingle();
          if (data) entry = data as DictionaryEntryRow;
        } catch {
          // ignore
        }
      }

      const simplified = entry ? entry.simplified : cleanWord;
      const pinyin = entry ? entry.pinyin_display : '';
      const hanViet = entry ? entry.han_viet : '';
      const primaryMeaning =
        entry?.pos_meanings?.[0]?.definitions_vi?.[0] || '';
      const hskLevel = entry?.hsk_2_level || entry?.hsk_3_level || 3;

      const normalizedContext: SourceContextPayload =
        context && 'sentence_zh' in context
          ? context
          : localSourceContext || {
            source_type: 'selection',
            sentence_zh:
              (context as UnifiedSourceContext | undefined)?.sentenceZh || simplified,
            sentence_pinyin: (context as UnifiedSourceContext | undefined)?.sentencePinyin,
            sentence_vi: (context as UnifiedSourceContext | undefined)?.sentenceVi,
          };

      const persistLocalFallback = async (userIdLabel: string) => {
        await store.quickSaveToVocabulary(
          {
            simplified,
            pinyin,
            han_viet: hanViet,
            meaning_vi: primaryMeaning,
            hsk_level: hskLevel,
          },
          {
            sourceType:
              normalizedContext.source_type === 'reading' ||
                normalizedContext.source_type === 'listening' ||
                normalizedContext.source_type === 'grammar'
                ? normalizedContext.source_type
                : 'dictionary',
            sourceId: normalizedContext.source_id,
            sentenceZh: normalizedContext.sentence_zh,
            sentencePinyin: normalizedContext.sentence_pinyin,
            sentenceVi: normalizedContext.sentence_vi,
          }
        );

        try {
          const STORAGE_ITEMS_KEY = 'hanzigo_vocab_workspace_items_v1';
          const currentItems = await listVocabItems(null);
          const existingLocal = currentItems.find((it) => it.simplified === simplified);
          const existingContexts = Array.isArray(existingLocal?.source_context)
            ? existingLocal.source_context
            : [];
          const mappedCtx = {
            source_type: (
              normalizedContext.source_type === 'reading' ||
                normalizedContext.source_type === 'listening' ||
                normalizedContext.source_type === 'grammar'
                ? normalizedContext.source_type
                : 'dictionary'
            ) as 'reading' | 'listening' | 'dictionary' | 'grammar',
            source_id: normalizedContext.source_id,
            sentence_zh: normalizedContext.sentence_zh,
            sentence_pinyin: normalizedContext.sentence_pinyin || '',
            sentence_vi: normalizedContext.sentence_vi || '',
          };
          const mergedLocalContexts = [
            mappedCtx,
            ...existingContexts.filter((c) => c.sentence_zh !== mappedCtx.sentence_zh),
          ].slice(0, 5);

          const savedLocalRow = existingLocal
            ? {
              ...existingLocal,
              pinyin: existingLocal.pinyin || pinyin,
              han_viet: existingLocal.han_viet || hanViet,
              meaning_vi: existingLocal.meaning_vi || primaryMeaning,
              source_context: mergedLocalContexts,
            }
            : {
              id: `vitem-local-${Date.now()}`,
              deck_id: 'deck-default-core',
              simplified,
              pinyin,
              han_viet: hanViet,
              meaning_vi: primaryMeaning,
              hsk_level: hskLevel,
              personal_mnemonic: entry?.decomposition?.mnemonic_vi || '',
              tags: ['tra-nhanh'],
              source_context: mergedLocalContexts,
              srs_state: 'new',
              stability: 0,
              difficulty: 5.0,
              ease_factor: 2.5,
              interval_days: 0,
              repetitions: 0,
              lapses: 0,
              next_review_at: new Date().toISOString(),
              last_reviewed_at: null,
              meaning_mastery: 25,
              writing_mastery: 0,
              pronunciation_mastery: 0,
            };

          const updatedList = existingLocal
            ? currentItems.map((it) => (it.simplified === simplified ? savedLocalRow : it))
            : [savedLocalRow, ...currentItems];
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(updatedList));
          }

          setSavedVocabItem({
            id: savedLocalRow.id,
            user_id: userIdLabel,
            deck_id: savedLocalRow.deck_id,
            simplified: savedLocalRow.simplified,
            pinyin: savedLocalRow.pinyin,
            han_viet: savedLocalRow.han_viet,
            meaning_vi: savedLocalRow.meaning_vi,
            hsk_level: savedLocalRow.hsk_level,
            source_context: [normalizedContext],
            meaning_mastery: savedLocalRow.meaning_mastery,
            writing_mastery: savedLocalRow.writing_mastery,
            pronunciation_mastery: savedLocalRow.pronunciation_mastery,
          });
        } catch {
          // ignore localStorage failure
        }

        pushToast(
          `Đã lưu “${simplified}” (${pinyin}) kèm ngữ cảnh vào Sổ tay cục bộ!`
        );
      };

      if (!supabase || !isSupabaseConfigured || !authUser) {
        await persistLocalFallback(authUser?.id || 'guest');
        return;
      }

      const { data: existing } = await supabase
        .from('user_vocab_items')
        .select('*')
        .eq('user_id', authUser.id)
        .eq('simplified', simplified)
        .maybeSingle();

      const existingContexts: SourceContextPayload[] = Array.isArray(existing?.source_context)
        ? existing.source_context
        : [];

      const mergedContexts = [
        normalizedContext,
        ...existingContexts.filter((c) => c.sentence_zh !== normalizedContext.sentence_zh),
      ].slice(0, 5);

      const { data: upserted, error } = await supabase
        .from('user_vocab_items')
        .upsert(
          {
            user_id: authUser.id,
            simplified,
            pinyin,
            han_viet: hanViet,
            meaning_vi: primaryMeaning,
            hsk_level: hskLevel,
            source_context: mergedContexts,
            meaning_mastery: existing ? existing.meaning_mastery : 25,
          },
          { onConflict: 'user_id,simplified' }
        )
        .select()
        .single();

      if (error) {
        await persistLocalFallback(authUser.id);
        return;
      }

      setSavedVocabItem(upserted as UserVocabItemRow);
      pushToast(`Đã lưu “${simplified}” (${pinyin}) kèm câu ngữ cảnh vào Vocabulary Workspace!`);
    },
    [activeDictionaryEntry, localSourceContext, pushToast, store]
  );

  const recordDimensionScore = useCallback(
    async (
      simplified: string,
      dimension: 'meaning' | 'writing' | 'pronunciation',
      score: number
    ) => {
      if (!supabase || !isSupabaseConfigured) return;

      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();
      if (!authUser) return;

      const boundedScore = Math.max(0, Math.min(100, Math.round(score)));
      const { error } = await supabase.rpc('update_vocab_dimension_score', {
        p_user_id: authUser.id,
        p_simplified: simplified,
        p_dimension: dimension,
        p_score: boundedScore,
      });

      if (!error) {
        const { data: refreshed } = await supabase
          .from('user_vocab_items')
          .select('*')
          .eq('user_id', authUser.id)
          .eq('simplified', simplified)
          .maybeSingle();

        if (refreshed) {
          setSavedVocabItem(refreshed as UserVocabItemRow);
        }
        const labelMap = {
          meaning: 'Ghi nhớ nghĩa',
          writing: 'Viết chữ Hán',
          pronunciation: 'Phát âm',
        };
        pushToast(
          `Đã đồng bộ điểm ${labelMap[dimension]} (${boundedScore}%) cho “${simplified}”`,
          'info'
        );
      }
    },
    [pushToast]
  );

  return (
    <UnifiedToolsContext.Provider
      value={{
        ...store,
        isOpen: store.drawerOpen || localIsOpen,
        selectedText: localSelectedText || store.targetText,
        sourceContext: localSourceContext || store.sourceContext,
        isLoading,
        dictionaryResults,
        activeDictionaryEntry,
        grammarResults,
        savedVocabItem,
        toasts,
        openToolDrawer,
        closeDrawer,
        selectDictionaryEntry,
        quickSaveToVocabulary,
        recordDimensionScore,
        speakChineseText,
        dismissToast,
        isActiveExamSession,
        setActiveExamSession,
      }}
    >
      {children}

      {/* Hệ thống thông báo Toast nổi góc dưới phải */}
      <div className="fixed bottom-5 right-5 z-[110] flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            onClick={() => dismissToast(t.id)}
            className={`pointer-events-auto cursor-pointer px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl text-sm font-medium transition-all duration-300 flex items-center gap-2.5 ${t.type === 'error'
              ? 'bg-red-950/90 border-red-500/50 text-red-200'
              : t.type === 'info'
                ? 'bg-[#0a0a1f]/95 border-[#00D4FF]/50 text-[#00D4FF]'
                : 'bg-[#0a0a1f]/95 border-emerald-400/50 text-emerald-300'
              }`}
          >
            <span className="h-2 w-2 rounded-full bg-current shrink-0 animate-pulse" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </UnifiedToolsContext.Provider>
  );
};

export function useUnifiedTools(): UnifiedToolsContextValue {
  const ctx = useContext(UnifiedToolsContext);
  if (!ctx) {
    throw new Error('useUnifiedTools phải được đặt bên trong <UnifiedToolsProvider>');
  }
  return ctx;
}
