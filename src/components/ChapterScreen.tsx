import React, { useState } from 'react';
import { Subject, Chapter, Question, QuizMode } from '../types';
import { questions } from '../data/questions';

interface ChapterScreenProps {
  levelId: '初级' | '中级';
  subject: Subject;
  onSelectChapter: (chapter: Chapter, chapterQuestions: Question[], mode: QuizMode) => void;
  onBack: () => void;
}

const ChapterScreen: React.FC<ChapterScreenProps> = ({ levelId, subject, onSelectChapter, onBack }) => {
  const [selectedMode, setSelectedMode] = useState<QuizMode>('sequential');

  // 统计每个章节的题目数量
  const getQuestionCount = (chapterId: string): number => {
    return questions.filter(
      q => q.level === levelId && q.subject === subject.id && q.chapter === chapterId
    ).length;
  };

  // 统计整个科目的总题数
  const totalQuestions = subject.chapters.reduce(
    (sum, chapter) => sum + getQuestionCount(chapter.id),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center">
            <button
              className="mr-4 p-2 -ml-2 hover:bg-blue-600 rounded"
              onClick={onBack}
            >
              ← 返回
            </button>
            <h1 className="text-xl font-semibold">{subject.name}</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* 刷题模式选择 */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h3 className="text-base font-semibold text-gray-800 mb-3">选择刷题模式</h3>
          <div className="flex space-x-3">
            <button
              className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-colors ${
                selectedMode === 'sequential'
                  ? 'bg-primary border-primary text-white'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300'
              }`}
              onClick={() => setSelectedMode('sequential')}
            >
              📝 顺序刷题
            </button>
            <button
              className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-colors ${
                selectedMode === 'random'
                  ? 'bg-primary border-primary text-white'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300'
              }`}
              onClick={() => setSelectedMode('random')}
            >
              🔀 随机刷题
            </button>
          </div>
          <div className="mt-3 text-sm text-gray-500">
            {selectedMode === 'sequential'
              ? '按章节顺序刷题，适合针对性练习'
              : '随机打乱题目顺序，适合模拟考试练习'
            }
          </div>
        </div>

        {/* 整科目刷题入口 */}
        {totalQuestions > 0 && (
          <div
            className="bg-green-50 border-2 border-green-300 rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow mb-6"
            onClick={() => {
              let allChapterQuestions = questions.filter(
                q => q.level === levelId && q.subject === subject.id
              );
              if (selectedMode === 'random') {
                allChapterQuestions = shuffleArray(allChapterQuestions);
              }
              onSelectChapter(
                { id: 'all', name: `${subject.name} - 全部题目` },
                allChapterQuestions,
                selectedMode
              );
            }}
          >
            <div className="p-4 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-green-800">
                  🎯 刷完整科目 {subject.name}
                </h3>
                <p className="text-sm text-green-600">共 {totalQuestions} 道题目</p>
              </div>
              <div className="text-green-500">→</div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {subject.chapters.map((chapter) => {
            const count = getQuestionCount(chapter.id);
            return (
              <div
                key={chapter.id}
                className={`bg-white rounded-lg shadow-md overflow-hidden ${
                  count === 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-lg transition-shadow'
                }`}
                onClick={() => {
                  if (count > 0) {
                    let chapterQuestions = questions.filter(
                      q => q.level === levelId && q.subject === subject.id && q.chapter === chapter.id
                    );
                    if (selectedMode === 'random') {
                      chapterQuestions = shuffleArray(chapterQuestions);
                    }
                    onSelectChapter(chapter, chapterQuestions, selectedMode);
                  }
                }}
              >
                <div className="p-4 flex justify-between items-center">
                  <h3 className="text-base font-medium text-gray-800">{chapter.name}</h3>
                  <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                    {count} 题
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// 洗牌算法 - 随机打乱数组
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export default ChapterScreen;
