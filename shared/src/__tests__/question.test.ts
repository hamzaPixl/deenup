import { describe, it, expect } from 'vitest';
import type { Question } from '../types/question';
import { QuestionTheme, Difficulty, QuestionType } from '../types/enums';

describe('Question type', () => {
  it('should represent a multiple choice question', () => {
    const q: Question = {
      id: 'uuid',
      theme: QuestionTheme.CORAN,
      difficulty: Difficulty.EASY,
      question_type: QuestionType.MULTIPLE_CHOICE,
      question_text: 'Combien de sourates dans le Coran?',
      options: ['112', '113', '114', '115'],
      correct_answer: '114',
      explanation: 'Le Coran contient 114 sourates.',
      source_type: 'quran',
      source_reference: 'Connaissance générale',
      is_validated: true,
      validator_id: null,
      language: 'fr',
      created_at: '2025-01-01T00:00:00Z',
      updated_at: '2025-01-01T00:00:00Z',
    };
    expect(q.options).toHaveLength(4);
    expect(q.theme).toBe('coran');
  });

  it('should represent a true/false question', () => {
    const q: Question = {
      id: 'uuid',
      theme: QuestionTheme.PROPHETES,
      difficulty: Difficulty.INTERMEDIATE,
      question_type: QuestionType.TRUE_FALSE,
      question_text: 'Ibrahim est le père de Ismaïl et Ishaq?',
      options: ['Vrai', 'Faux'],
      correct_answer: 'Vrai',
      explanation: 'Ibrahim (AS) est bien le père des deux.',
      source_type: 'quran',
      source_reference: 'Sourate As-Saffat 37:100-112',
      is_validated: true,
      validator_id: null,
      language: 'fr',
      created_at: '2025-01-01T00:00:00Z',
      updated_at: '2025-01-01T00:00:00Z',
    };
    expect(q.options).toHaveLength(2);
  });
});