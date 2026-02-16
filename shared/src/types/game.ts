import { GameStatus, GameMode, QuestionTheme } from './enums';

export interface Game {
  id: string;
  mode: GameMode;
  status: GameStatus;
  theme: QuestionTheme | string;
  player1_id: string;
  player2_id: string | null;
  player1_score: number;
  player2_score: number;
  winner_id: string | null;
  questions_count: number;
  current_round: number;
  room_code: string | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface GameInsert {
  mode?: GameMode;
  theme: QuestionTheme | string;
  player1_id: string;
  room_code?: string;
}

export interface GameRound {
  id: string;
  game_id: string;
  round_number: number;
  question_id: string;
  player_id: string;
  selected_answer: string | null;
  is_correct: boolean;
  time_taken_ms: number | null;
  points_earned: number;
  used_power_up: string | null;
  created_at: string;
}

export interface GameQuestion {
  game_id: string;
  question_id: string;
  round_number: number;
}

/** Summary returned to clients after game completion */
export interface GameResult {
  game: Game;
  rounds: GameRound[];
  winner_id: string | null;
  player1_elo_change: number;
  player2_elo_change: number;
}

export interface GamePlayer {
  profile_id: string;
  username: string;
  elo_rating: number;
  score: number;
}