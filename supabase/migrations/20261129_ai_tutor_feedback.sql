-- =========================================================================
-- HANZIGO — AI TUTOR FEEDBACK LOOP (20261129_ai_tutor_feedback.sql)
-- =========================================================================
-- Lưu phản hồi chất lượng Lão Sư AI (👍 / 👎 + mã lý do) để rà soát & cải tiến.
-- Additive-only migration with strict RLS.

CREATE TABLE IF NOT EXISTS public.ai_tutor_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tutor_mode TEXT NOT NULL DEFAULT 'free_tutor'
    CHECK (tutor_mode IN ('free_tutor', 'roleplay', 'writing_coach', 'hskk_examiner')),
  hsk_level TEXT NOT NULL DEFAULT 'HSK 1',
  rating SMALLINT NOT NULL CHECK (rating IN (-1, 1)),
  reason_code TEXT NOT NULL DEFAULT 'helpful'
    CHECK (reason_code IN ('wrong_pinyin', 'wrong_meaning', 'too_hard', 'too_easy', 'off_topic', 'helpful')),
  sanitized_prompt_snippet TEXT NOT NULL DEFAULT '' CHECK (char_length(sanitized_prompt_snippet) <= 300),
  sanitized_reply_snippet TEXT NOT NULL DEFAULT '' CHECK (char_length(sanitized_reply_snippet) <= 500)
);

CREATE INDEX IF NOT EXISTS idx_ai_tutor_feedback_created_at
  ON public.ai_tutor_feedback (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_ai_tutor_feedback_rating_reason
  ON public.ai_tutor_feedback (rating, reason_code);

ALTER TABLE public.ai_tutor_feedback ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "ai_tutor_feedback_insert_own" ON public.ai_tutor_feedback;
CREATE POLICY "ai_tutor_feedback_insert_own"
  ON public.ai_tutor_feedback
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "ai_tutor_feedback_select_admin_only" ON public.ai_tutor_feedback;
CREATE POLICY "ai_tutor_feedback_select_admin_only"
  ON public.ai_tutor_feedback
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );
