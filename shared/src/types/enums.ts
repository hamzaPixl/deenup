/** Question themes — MVP: coran, prophetes, muhammad */
export enum QuestionTheme {
  CORAN = 'coran',
  PROPHETES = 'prophetes',
  MUHAMMAD = 'muhammad',
  // Post-MVP:
  // FIQH = 'fiqh',
  // HISTOIRE = 'histoire',
  // COMPAGNONS = 'compagnons',
  // CULTURE = 'culture',
}

export enum Difficulty {
  EASY = 'easy',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'multiple_choice',
  TRUE_FALSE = 'true_false',
}

/** Time limits in seconds per difficulty */
export const TIME_LIMITS: Record<Difficulty, number> = {
  [Difficulty.EASY]: 15,
  [Difficulty.INTERMEDIATE]: 20,
  [Difficulty.ADVANCED]: 30,
};

/** Base points per difficulty */
export const BASE_POINTS: Record<Difficulty, number> = {
  [Difficulty.EASY]: 100,
  [Difficulty.INTERMEDIATE]: 200,
  [Difficulty.ADVANCED]: 400,
};

export enum GameStatus {
  WAITING = 'waiting',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum GameMode {
  RANKED = 'ranked',
  UNRANKED = 'unranked',
}

export enum ChatRoomType {
  DIRECT = 'direct',
  COMMUNITY = 'community',
}