-- =========================================================================
-- HANZIGO — DATABASE-FIRST HSK MASTER LEXICON & KEYSET PAGINATION RPC
-- =========================================================================
-- Phục vụ mở rộng kho từ vựng lên 5.000 từ HSK 2.0 & 11.092 từ HSK 3.0
-- (GF 0025-2021) hoàn toàn trên Supabase PostgreSQL mà không làm phình
-- bundle phía client. 100% Idempotent (IF NOT EXISTS / CREATE OR REPLACE).
-- =========================================================================

CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- 1. Bảng kho từ vựng hợp nhất (1 bản ghi duy nhất gắn song song HSK 2.0 & HSK 3.0)
CREATE TABLE IF NOT EXISTS public.hsk_master_lexicon (
  id TEXT PRIMARY KEY,
  hanzi TEXT NOT NULL,
  traditional TEXT NOT NULL,
  pinyin TEXT NOT NULL,
  pinyin_plain TEXT NOT NULL,
  sino_vietnamese TEXT,
  meaning_vi TEXT NOT NULL,
  pos_tag TEXT,
  hsk2_level SMALLINT CHECK (hsk2_level BETWEEN 1 AND 6),
  hsk3_level SMALLINT CHECK (hsk3_level BETWEEN 1 AND 9),
  sort_rank INTEGER NOT NULL,
  example_hanzi TEXT,
  example_pinyin TEXT,
  example_vi TEXT,
  source_tier TEXT NOT NULL DEFAULT 'expansion_db'
    CHECK (source_tier IN ('core_verified', 'expansion_verified', 'expansion_draft')),
  is_published BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT hsk_master_lexicon_hanzi_pinyin_key UNIQUE (hanzi, pinyin)
);

-- 2. 4 Partial Indexes tối ưu cho truy vấn Keyset 11.092+ dòng & tra cứu tức thì
CREATE INDEX IF NOT EXISTS idx_lexicon_hsk2_keyset
  ON public.hsk_master_lexicon (hsk2_level, sort_rank, id)
  WHERE is_published = true AND hsk2_level IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_lexicon_hsk3_keyset
  ON public.hsk_master_lexicon (hsk3_level, sort_rank, id)
  WHERE is_published = true AND hsk3_level IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_lexicon_hanzi_exact
  ON public.hsk_master_lexicon (hanzi)
  WHERE is_published = true;

CREATE INDEX IF NOT EXISTS idx_lexicon_search_trgm
  ON public.hsk_master_lexicon
  USING gin ((hanzi || ' ' || pinyin_plain || ' ' || meaning_vi) gin_trgm_ops)
  WHERE is_published = true;

-- 3. Row-Level Security (RLS) chặt chẽ: Client chỉ đọc các mục đã xuất bản
ALTER TABLE public.hsk_master_lexicon ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "hsk_master_lexicon_public_read" ON public.hsk_master_lexicon;
CREATE POLICY "hsk_master_lexicon_public_read"
  ON public.hsk_master_lexicon
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

REVOKE ALL ON public.hsk_master_lexicon FROM PUBLIC;
REVOKE INSERT, UPDATE, DELETE ON public.hsk_master_lexicon FROM anon, authenticated;
GRANT SELECT ON public.hsk_master_lexicon TO anon, authenticated;

-- 4. RPC 1: Phân trang Keyset (40 từ/trang, trần an toàn 10..60, không COUNT(*) nặng)
CREATE OR REPLACE FUNCTION public.get_hsk_lexicon_page(
  p_system TEXT DEFAULT 'hsk_2_0',
  p_level SMALLINT DEFAULT NULL,
  p_query TEXT DEFAULT NULL,
  p_cursor_rank INTEGER DEFAULT NULL,
  p_cursor_id TEXT DEFAULT NULL,
  p_limit INTEGER DEFAULT 40
)
RETURNS TABLE (
  id TEXT,
  hanzi TEXT,
  traditional TEXT,
  pinyin TEXT,
  pinyin_plain TEXT,
  sino_vietnamese TEXT,
  meaning_vi TEXT,
  pos_tag TEXT,
  hsk2_level SMALLINT,
  hsk3_level SMALLINT,
  sort_rank INTEGER,
  example_hanzi TEXT,
  example_pinyin TEXT,
  example_vi TEXT,
  source_tier TEXT
)
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_limit INTEGER := LEAST(GREATEST(COALESCE(p_limit, 40), 10), 60);
  v_system TEXT := CASE WHEN p_system = 'hsk_3_0' THEN 'hsk_3_0' ELSE 'hsk_2_0' END;
  v_query TEXT := NULLIF(LEFT(BTRIM(COALESCE(p_query, '')), 64), '');
  v_query_plain TEXT := NULLIF(LOWER(REGEXP_REPLACE(COALESCE(v_query, ''), '\s+', '', 'g')), '');
BEGIN
  RETURN QUERY
  SELECT
    l.id,
    l.hanzi,
    l.traditional,
    l.pinyin,
    l.pinyin_plain,
    l.sino_vietnamese,
    l.meaning_vi,
    l.pos_tag,
    l.hsk2_level,
    l.hsk3_level,
    l.sort_rank,
    l.example_hanzi,
    l.example_pinyin,
    l.example_vi,
    l.source_tier
  FROM public.hsk_master_lexicon AS l
  WHERE l.is_published = true
    AND (
      (v_system = 'hsk_2_0' AND l.hsk2_level IS NOT NULL AND (p_level IS NULL OR l.hsk2_level = p_level))
      OR
      (v_system = 'hsk_3_0' AND l.hsk3_level IS NOT NULL AND (p_level IS NULL OR l.hsk3_level = p_level))
    )
    AND (
      p_cursor_rank IS NULL
      OR p_cursor_id IS NULL
      OR (l.sort_rank, l.id) > (p_cursor_rank, p_cursor_id)
    )
    AND (
      v_query IS NULL
      OR l.hanzi ILIKE ('%' || v_query || '%')
      OR l.pinyin_plain ILIKE ('%' || COALESCE(v_query_plain, v_query) || '%')
      OR l.meaning_vi ILIKE ('%' || v_query || '%')
      OR COALESCE(l.sino_vietnamese, '') ILIKE ('%' || v_query || '%')
    )
  ORDER BY l.sort_rank ASC, l.id ASC
  LIMIT v_limit + 1;
END;
$$;

-- 5. RPC 2: Tra từ theo lô (tối đa 20 từ/lần qua index hanzi)
CREATE OR REPLACE FUNCTION public.lookup_hsk_lexicon_terms(
  p_terms TEXT[]
)
RETURNS TABLE (
  id TEXT,
  hanzi TEXT,
  traditional TEXT,
  pinyin TEXT,
  pinyin_plain TEXT,
  sino_vietnamese TEXT,
  meaning_vi TEXT,
  pos_tag TEXT,
  hsk2_level SMALLINT,
  hsk3_level SMALLINT,
  sort_rank INTEGER,
  example_hanzi TEXT,
  example_pinyin TEXT,
  example_vi TEXT,
  source_tier TEXT
)
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_terms TEXT[] := COALESCE(p_terms[1:20], ARRAY[]::TEXT[]);
BEGIN
  IF ARRAY_LENGTH(v_terms, 1) IS NULL THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT
    l.id,
    l.hanzi,
    l.traditional,
    l.pinyin,
    l.pinyin_plain,
    l.sino_vietnamese,
    l.meaning_vi,
    l.pos_tag,
    l.hsk2_level,
    l.hsk3_level,
    l.sort_rank,
    l.example_hanzi,
    l.example_pinyin,
    l.example_vi,
    l.source_tier
  FROM public.hsk_master_lexicon AS l
  WHERE l.is_published = true
    AND l.hanzi = ANY(v_terms)
  ORDER BY l.sort_rank ASC, l.id ASC;
END;
$$;

-- 6. RPC 3: Thống kê số lượng từ đã xuất bản theo từng cấp (HSK 2.0 & HSK 3.0)
CREATE OR REPLACE FUNCTION public.get_hsk_lexicon_counts()
RETURNS JSONB
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
  WITH hsk2_counts AS (
    SELECT COALESCE(jsonb_object_agg(hsk2_level::TEXT, cnt), '{}'::jsonb) AS levels,
           COALESCE(SUM(cnt), 0)::INTEGER AS total
    FROM (
      SELECT hsk2_level, COUNT(*)::INTEGER AS cnt
      FROM public.hsk_master_lexicon
      WHERE is_published = true AND hsk2_level IS NOT NULL
      GROUP BY hsk2_level
    ) t2
  ),
  hsk3_counts AS (
    SELECT COALESCE(jsonb_object_agg(hsk3_level::TEXT, cnt), '{}'::jsonb) AS levels,
           COALESCE(SUM(cnt), 0)::INTEGER AS total
    FROM (
      SELECT hsk3_level, COUNT(*)::INTEGER AS cnt
      FROM public.hsk_master_lexicon
      WHERE is_published = true AND hsk3_level IS NOT NULL
      GROUP BY hsk3_level
    ) t3
  )
  SELECT jsonb_build_object(
    'totalPublished', (SELECT COUNT(*)::INTEGER FROM public.hsk_master_lexicon WHERE is_published = true),
    'hsk_2_0', jsonb_build_object('total', (SELECT total FROM hsk2_counts), 'byLevel', (SELECT levels FROM hsk2_counts)),
    'hsk_3_0', jsonb_build_object('total', (SELECT total FROM hsk3_counts), 'byLevel', (SELECT levels FROM hsk3_counts))
  );
$$;

REVOKE ALL ON FUNCTION public.get_hsk_lexicon_page(TEXT, SMALLINT, TEXT, INTEGER, TEXT, INTEGER) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.lookup_hsk_lexicon_terms(TEXT[]) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.get_hsk_lexicon_counts() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.get_hsk_lexicon_page(TEXT, SMALLINT, TEXT, INTEGER, TEXT, INTEGER) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.lookup_hsk_lexicon_terms(TEXT[]) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_hsk_lexicon_counts() TO anon, authenticated;
