export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  chapter: string;
  level: '初级' | '中级';
  subject: string;
}

export interface Progress {
  [questionId: number]: {
    correct: boolean;
    attempted: boolean;
    lastAttemptedAt?: number;
  };
}

export interface WrongQuestion {
  questionId: number;
  addedAt: number;
}

export interface Chapter {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  name: string;
  chapters: Chapter[];
}

export interface Level {
  id: '初级' | '中级';
  name: string;
  subjects: Subject[];
}

export type QuizMode = 'sequential' | 'random';
