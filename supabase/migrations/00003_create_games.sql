CREATE TYPE game_status AS ENUM ('waiting', 'in_progress', 'completed', 'cancelled');
CREATE TYPE game_mode AS ENUM ('ranked', 'unranked');

CREATE TABLE public.games (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mode            game_mode NOT NULL DEFAULT 'ranked',
  status          game_status NOT NULL DEFAULT 'waiting',
  theme           question_theme NOT NULL,
  player1_id      UUID NOT NULL REFERENCES public.profiles(id),
  player2_id      UUID REFERENCES public.profiles(id),  -- null while waiting
  player1_score   INTEGER NOT NULL DEFAULT 0,
  player2_score   INTEGER NOT NULL DEFAULT 0,
  winner_id       UUID REFERENCES public.profiles(id),
  questions_count INTEGER NOT NULL DEFAULT 15,
  current_round   INTEGER NOT NULL DEFAULT 0,
  room_code       TEXT UNIQUE,  -- for local/friend games
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at    TIMESTAMPTZ
);

-- Find active games for a player
CREATE INDEX idx_games_player1 ON public.games (player1_id, status);
CREATE INDEX idx_games_player2 ON public.games (player2_id, status);
-- Matchmaking: find waiting games by theme
CREATE INDEX idx_games_waiting ON public.games (theme, status) WHERE status = 'waiting';
-- Room code lookup
CREATE INDEX idx_games_room_code ON public.games (room_code) WHERE room_code IS NOT NULL;

CREATE TRIGGER games_updated_at
  BEFORE UPDATE ON public.games
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Game rounds: each player's answer to each question in a game
CREATE TABLE public.game_rounds (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id         UUID NOT NULL REFERENCES public.games(id) ON DELETE CASCADE,
  round_number    INTEGER NOT NULL,
  question_id     UUID NOT NULL REFERENCES public.questions(id),
  player_id       UUID NOT NULL REFERENCES public.profiles(id),
  selected_answer TEXT,           -- null if timed out
  is_correct      BOOLEAN NOT NULL DEFAULT FALSE,
  time_taken_ms   INTEGER,       -- milliseconds to answer
  points_earned   INTEGER NOT NULL DEFAULT 0,
  used_power_up   TEXT,           -- null or power-up type used
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Lookup rounds for post-game review
CREATE INDEX idx_game_rounds_game ON public.game_rounds (game_id, round_number);
-- Unique constraint: one answer per player per round per game
CREATE UNIQUE INDEX idx_game_rounds_unique
  ON public.game_rounds (game_id, round_number, player_id);

-- Game questions junction: which questions assigned to a game
CREATE TABLE public.game_questions (
  game_id       UUID NOT NULL REFERENCES public.games(id) ON DELETE CASCADE,
  question_id   UUID NOT NULL REFERENCES public.questions(id),
  round_number  INTEGER NOT NULL,
  PRIMARY KEY (game_id, round_number)
);

-- RLS
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_rounds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_questions ENABLE ROW LEVEL SECURITY;

-- Players can see their own games
CREATE POLICY "Players can view own games"
  ON public.games FOR SELECT
  USING (auth.uid() = player1_id OR auth.uid() = player2_id);

-- Players can see rounds for their games
CREATE POLICY "Players can view own game rounds"
  ON public.game_rounds FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.games g
      WHERE g.id = game_id
        AND (g.player1_id = auth.uid() OR g.player2_id = auth.uid())
    )
  );

-- Players can see questions for their games
CREATE POLICY "Players can view own game questions"
  ON public.game_questions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.games g
      WHERE g.id = game_id
        AND (g.player1_id = auth.uid() OR g.player2_id = auth.uid())
    )
  );

-- Service role full access for game engine
CREATE POLICY "Service role manages games"
  ON public.games FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role manages rounds"
  ON public.game_rounds FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role manages game questions"
  ON public.game_questions FOR ALL USING (auth.role() = 'service_role');