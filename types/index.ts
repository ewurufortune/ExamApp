export interface Question {
  id: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  discipline: Discipline;
  explanation?: string;
}

export type Discipline = 
  | 'Clinical Chemistry - Electrolytes & Acid-Base'
  | 'Clinical Chemistry - Glucose Metabolism'
  | 'Clinical Chemistry - Proteins & Enzymes'
  | 'Clinical Chemistry - Lipids & Lipoproteins'
  | 'Clinical Chemistry - Liver Function'
  | 'Clinical Chemistry - Renal Function'
  | 'Clinical Chemistry - Endocrinology'
  | 'Clinical Chemistry - Toxicology'
  | 'Clinical Chemistry - Tumor Markers'
  | 'Clinical Chemistry - General';

export interface UserProgress {
  discipline: Discipline;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  percentage: number;
  weakPoint: boolean;
}

export interface StudySession {
  id: string;
  mode: 'flashcard' | 'practice' | 'exam';
  disciplines: Discipline[];
  questions: Question[];
  answers: { [questionId: number]: 'A' | 'B' | 'C' | 'D' };
  startTime: Date;
  endTime?: Date;
  score?: number;
}

export interface UserStats {
  level: number;
  xp: number;
  totalCorrect: number;
  totalAnswered: number;
  streakCurrent: number;
  streakBest: number;
  disciplineProgress: UserProgress[];
}

export type StudyMode = 'flashcard' | 'practice' | 'exam' | 'review';