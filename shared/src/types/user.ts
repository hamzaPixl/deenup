export interface Profile {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  elo_rating: number;
  deenup_points: number;
  games_played: number;
  games_won: number;
  win_streak: number;
  best_win_streak: number;
  is_placement: boolean;
  placement_games_remaining: number;
  preferred_language: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileInsert {
  id: string;
  username: string;
  display_name?: string;
  avatar_url?: string | null;
  preferred_language?: string;
}

export interface ProfileUpdate {
  display_name?: string;
  avatar_url?: string | null;
  preferred_language?: string;
}

/** ELO update payload after a game */
export interface EloAdjustment {
  profile_id: string;
  old_rating: number;
  new_rating: number;
  game_id: string;
}