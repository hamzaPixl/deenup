import { QuestionTheme, Difficulty, QuestionType } from './enums';

export interface Question {
  id: string;
  theme: QuestionTheme;
  difficulty: Difficulty;
  question_type: QuestionType;
  question_text: string;
  options: string[];
  correct_answer: string;
  explanation: string;
  source_type: string;
  source_reference: string;
  is_validated: boolean;
  validator_id: string | null;
  language: string;
  created_at: string;
  updated_at: string;
}

export interface QuestionInsert {
  theme: QuestionTheme;
  difficulty: Difficulty;
  question_type?: QuestionType;
  question_text: string;
  options: string[];
  correct_answer: string;
  explanation: string;
  source_type: string;
  source_reference: string;
  language?: string;
}