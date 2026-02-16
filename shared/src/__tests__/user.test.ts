import { describe, it, expect } from 'vitest';
import type { Profile, EloAdjustment } from '../types/user';

describe('Profile type', () => {
  it('should have required fields', () => {
    const profile: Profile = {
      id: 'uuid-here',
      username: 'player1',
      display_name: 'Player One',
      avatar_url: null,
      elo_rating: 1200,
      deenup_points: 50,
      games_played: 0,
      games_won: 0,
      win_streak: 0,
      best_win_streak: 0,
      is_placement: true,
      placement_games_remaining: 2,
      preferred_language: 'fr',
      created_at: '2025-01-01T00:00:00Z',
      updated_at: '2025-01-01T00:00:00Z',
    };
    expect(profile.elo_rating).toBe(1200);
    expect(profile.deenup_points).toBe(50);
    expect(profile.is_placement).toBe(true);
  });
});