-- Custom enum types
CREATE TYPE question_theme AS ENUM ('coran', 'prophetes', 'muhammad', 'fiqh', 'histoire', 'compagnons', 'culture');
CREATE TYPE difficulty_level AS ENUM ('easy', 'intermediate', 'advanced');
CREATE TYPE question_type AS ENUM ('multiple_choice', 'true_false');

CREATE TABLE public.questions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  theme           question_theme NOT NULL,
  difficulty      difficulty_level NOT NULL,
  question_type   question_type NOT NULL DEFAULT 'multiple_choice',
  question_text   TEXT NOT NULL,
  options         JSONB NOT NULL,  -- array of strings: ["opt1","opt2","opt3","opt4"]
  correct_answer  TEXT NOT NULL,
  explanation     TEXT NOT NULL DEFAULT '',
  source_type     TEXT NOT NULL,       -- 'quran', 'hadith', 'fiqh', 'history'
  source_reference TEXT NOT NULL,      -- e.g. "Sourate 9:60", "Sahih Bukhari 2:123"
  is_validated    BOOLEAN NOT NULL DEFAULT FALSE,
  validator_id    UUID REFERENCES public.profiles(id),
  language        TEXT NOT NULL DEFAULT 'fr',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for question selection during game creation
CREATE INDEX idx_questions_theme_difficulty ON public.questions (theme, difficulty)
  WHERE is_validated = TRUE;
CREATE INDEX idx_questions_language ON public.questions (language)
  WHERE is_validated = TRUE;

-- Reuse the updated_at trigger
CREATE TRIGGER questions_updated_at
  BEFORE UPDATE ON public.questions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- RLS: anyone can read validated questions
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Validated questions are viewable by everyone"
  ON public.questions FOR SELECT
  USING (is_validated = TRUE);

-- Service role can insert/update (admin/seed operations)
CREATE POLICY "Service role can manage questions"
  ON public.questions FOR ALL
  USING (auth.role() = 'service_role');