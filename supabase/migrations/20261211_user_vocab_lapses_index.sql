-- =========================================================================
-- HANZIGO — PARTIAL INDEX FOR AI TUTOR LEARNER PROFILE (TOP LAPSED VOCAB)
-- =========================================================================
-- Accelerates api/_utils/tutorLearnerProfile.js query on user_vocab_items
-- (WHERE user_id = $1 AND lapses > 0 ORDER BY lapses DESC LIMIT 5)
-- to stay well under the 1.5s serverless timeout.

CREATE INDEX IF NOT EXISTS idx_user_vocab_items_user_lapses
  ON public.user_vocab_items (user_id, lapses DESC)
  WHERE lapses > 0;
