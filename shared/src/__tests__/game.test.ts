import { describe, it, expect } from 'vitest';
import type { Game, GameRound, GamePlayer } from '../types/game';
import { GameStatus, GameMode, Difficulty } from '../types/enums';

describe('Game types', () => {
  it('should represent a game between two players', () => {
    const game: Game = {
      id: 'uuid',
      mode: GameMode.RANKED,
      status: GameStatus.COMPLETED,
      theme: 'coran',
      player1_id: 'p1-uuid',
      player2_id: 'p2-uuid',
      player1_score: 1500,
      player2_score: 1200,
      winner_id: 'p1-uuid',
      questions_count: 15,
      current_round: 15,
      room_code: null,
      created_at: '2025-01-01T00:00:00Z',
      updated_at: '2025-01-01T00:00:00Z',
      completed_at: '2025-01-01T00:05:00Z',
    };
    expect(game.questions_count).toBe(15);
    expect(game.winner_id).toBe('p1-uuid');
  });

  it('should represent a single round answer', () => {
    const round: GameRound = {
      id: 'uuid',
      game_id: 'game-uuid',
      round_number: 1,
      question_id: 'q-uuid',
      player_id: 'p1-uuid',
      selected_answer: 'option-2',
      is_correct: true,
      time_taken_ms: 8500,
      points_earned: 157,
      used_power_up: null,
      created_at: '2025-01-01T00:00:10Z',
    };
    expect(round.is_correct).toBe(true);
    expect(round.points_earned).toBe(157);
  });
});