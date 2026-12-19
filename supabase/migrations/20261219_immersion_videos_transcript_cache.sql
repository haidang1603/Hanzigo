-- Cache synchronized YouTube lyrics (hanzi + pinyin + vi) on immersion_videos
-- 100% idempotent, safe to re-run.

ALTER TABLE public.immersion_videos
  ADD COLUMN IF NOT EXISTS transcript_lines JSONB NOT NULL DEFAULT '[]'::jsonb;

CREATE INDEX IF NOT EXISTS idx_immersion_videos_youtube_id
  ON public.immersion_videos (external_video_id)
  WHERE source_type = 'youtube';
