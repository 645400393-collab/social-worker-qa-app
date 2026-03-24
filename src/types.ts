export type QuestionType = '单选题' | '多选题' | '判断题';
export type Difficulty = 1 | 2 | 3 | 4 | 5;

export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  chapter: string;
  level: '初级' | '中级';
  subject: string;
  type?: QuestionType;
  difficulty?: Difficulty;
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

export interface Paper {
  id: string;
  name: string;
  year?: string;
  subjectId: string;
  questionCount: number;
}

export interface MockPaper extends Paper {
  setNumber: number; // 第X套
}

export interface PastPaper extends Paper {
  year: string;
}
