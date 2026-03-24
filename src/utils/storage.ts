import { Progress, WrongQuestion, Question } from '../types';

const STORAGE_KEY = 'social-worker-progress';
const WRONG_QUESTIONS_KEY = 'social-worker-wrong-questions';

export function loadProgress(): Progress {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Failed to load progress', e);
  }
  return {};
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress', e);
  }
}

export function updateProgress(questionId: number, correct: boolean): Progress {
  const progress = loadProgress();
  progress[questionId] = {
    correct,
    attempted: true,
    lastAttemptedAt: Date.now()
  };
  saveProgress(progress);

  // 如果答错了，添加到错题本
  if (!correct) {
    addWrongQuestion(questionId);
  } else {
    // 如果答对了，从错题本移除
    removeWrongQuestion(questionId);
  }

  return progress;
}

// 错题本功能
export function loadWrongQuestions(): number[] {
  try {
    const data = localStorage.getItem(WRONG_QUESTIONS_KEY);
    if (data) {
      const wrongList: WrongQuestion[] = JSON.parse(data);
      return wrongList.map(w => w.questionId);
    }
  } catch (e) {
    console.error('Failed to load wrong questions', e);
  }
  return [];
}

export function saveWrongQuestions(wrongIds: number[]): void {
  try {
    const wrongList: WrongQuestion[] = wrongIds.map(questionId => ({
      questionId,
      addedAt: Date.now()
    }));
    localStorage.setItem(WRONG_QUESTIONS_KEY, JSON.stringify(wrongList));
  } catch (e) {
    console.error('Failed to save wrong questions', e);
  }
}

export function addWrongQuestion(questionId: number): void {
  const wrongIds = loadWrongQuestions();
  if (!wrongIds.includes(questionId)) {
    wrongIds.push(questionId);
    saveWrongQuestions(wrongIds);
  }
}

export function removeWrongQuestion(questionId: number): void {
  const wrongIds = loadWrongQuestions().filter(id => id !== questionId);
  saveWrongQuestions(wrongIds);
}

export function getWrongQuestions(allQuestions: Question[]): Question[] {
  const wrongIds = loadWrongQuestions();
  return allQuestions.filter(q => wrongIds.includes(q.id));
}
