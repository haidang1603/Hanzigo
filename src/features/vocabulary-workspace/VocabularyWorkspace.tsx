import React, { useCallback, useEffect, useState } from 'react';
import { BookMarked, RefreshCw } from 'lucide-react';
import {
  buildReviewSessionItems,
  createVocabDeck,
  deleteWorkspaceVocabItem,
  listVocabDecks,
  listVocabItems,
  markVocabItemAsMastered,
  upsertWorkspaceVocabItem,
  type MultiModalReviewCard,
  type ReviewModalMode,
  type UpsertWorkspaceVocabInput,
  type UserVocabItem,
  type VocabDeck,
} from '../../services/vocabWorkspaceService.ts';
import { VocabWorkspaceDashboard } from './VocabWorkspaceDashboard.tsx';
import { SmartFlashcardSession } from './SmartFlashcardSession.tsx';

interface VocabularyWorkspaceProps {
  user?: { id?: string | null; uid?: string | null } | null;
}

export const VocabularyWorkspace: React.FC<VocabularyWorkspaceProps> = ({ user }) => {
  const [decks, setDecks] = useState<VocabDeck[]>([]);
  const [items, setItems] = useState<UserVocabItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCards, setActiveCards] = useState<MultiModalReviewCard[] | null>(null);

  const userKey = user?.id || user?.uid || null;

  const reloadWorkspace = useCallback(
    async (withSpinner = false) => {
      if (withSpinner) setIsLoading(true);
      try {
        const [loadedDecks, loadedItems] = await Promise.all([
          listVocabDecks(user),
          listVocabItems(user),
        ]);
        setDecks(loadedDecks);
        setItems(loadedItems);
      } finally {
        setIsLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [userKey]
  );

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    Promise.all([listVocabDecks(user), listVocabItems(user)])
      .then(([loadedDecks, loadedItems]) => {
        if (!active) return;
        setDecks(loadedDecks);
        setItems(loadedItems);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userKey]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handleSync = () => {
      void reloadWorkspace(false);
    };
    window.addEventListener('hanzigo_srs_updated', handleSync);
    window.addEventListener('hanzigo_vocab_saved', handleSync);
    window.addEventListener('hanzigo_workspace_updated', handleSync);
    return () => {
      window.removeEventListener('hanzigo_srs_updated', handleSync);
      window.removeEventListener('hanzigo_vocab_saved', handleSync);
      window.removeEventListener('hanzigo_workspace_updated', handleSync);
    };
  }, [reloadWorkspace]);

  const handleCreateDeck = async (name: string, description: string, colorHex: string) => {
    const created = await createVocabDeck({ name, description, color_hex: colorHex }, user);
    setDecks((prev) => [...prev, created]);
  };

  const handleAddItem = async (payload: UpsertWorkspaceVocabInput) => {
    const saved = await upsertWorkspaceVocabItem(payload, user);
    if (saved) {
      await reloadWorkspace(false);
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    const updatedList = await deleteWorkspaceVocabItem(itemId, user);
    setItems(updatedList);
  };

  const handleStartReview = (
    targetItems: UserVocabItem[],
    mode: 'mixed' | ReviewModalMode,
    includeMastered = false
  ) => {
    if (targetItems.length === 0) return;
    const cards = buildReviewSessionItems(targetItems, items, mode, includeMastered);
    if (cards.length > 0) {
      setActiveCards(cards);
    }
  };

  const handleItemUpdated = (updated: UserVocabItem) => {
    setItems((prev) => prev.map((it) => (it.id === updated.id ? updated : it)));
  };

  const handleMarkMastered = async (itemId: string) => {
    const updatedList = await markVocabItemAsMastered(itemId, user);
    setItems(updatedList);
  };

  return (
    <div className="max-w-5xl mx-auto px-2 sm:px-4 py-4 sm:py-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
            <BookMarked className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Workspace SRS — Sổ Từ Vựng Cá Nhân
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Quản lý Decks, ngữ cảnh đã lưu từ bài đọc / Lão Sư AI, ghi chú cá nhân &amp; ôn tập SRS đa chiều
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void reloadWorkspace(true)}
          disabled={isLoading}
          className="min-h-11 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Làm mới</span>
        </button>
      </div>

      {activeCards ? (
        <SmartFlashcardSession
          cards={activeCards}
          user={user}
          onItemUpdated={handleItemUpdated}
          onExit={() => {
            setActiveCards(null);
            void reloadWorkspace(false);
          }}
        />
      ) : (
        <VocabWorkspaceDashboard
          decks={decks}
          items={items}
          isLoading={isLoading}
          onCreateDeck={handleCreateDeck}
          onAddItem={handleAddItem}
          onDeleteItem={(id) => void handleDeleteItem(id)}
          onStartReview={handleStartReview}
          onMarkMastered={(id) => void handleMarkMastered(id)}
        />
      )}
    </div>
  );
};

