import React from 'react';
import { Question } from '../types';

interface WrongBookScreenProps {
  questions: Question[];
  onStartQuiz: (questions: Question[]) => void;
  onBack: () => void;
  onClearWrong: () => void;
}

const WrongBookScreen: React.FC<WrongBookScreenProps> = ({
  questions,
  onStartQuiz,
  onBack,
  onClearWrong,
}) => {
  if (questions.length === 0) {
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
              <h1 className="text-xl font-semibold">错题本</h1>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-gray-500 text-lg">暂无错题，太棒了！🎉</p>
          <button
            className="mt-6 px-6 py-3 bg-primary text-white rounded-[24px]"
            onClick={onBack}
          >
            返回主页
          </button>
        </div>
      </div>
    );
  }

  // 按级别和科目统计错题
  const stats = {
    total: questions.length,
    primary: questions.filter(q => q.level === '初级').length,
    intermediate: questions.filter(q => q.level === '中级').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center">
            <button
              className="mr-4 p-2 -ml-2 hover:bg-blue-600 rounded-[54px]"
              onClick={onBack}
            >
              ← 返回
            </button>
            <h1 className="text-xl font-semibold">错题本</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* 统计信息 */}
        <div className="bg-white rounded-[24px] shadow-md p-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">错题统计</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-red-600">{stats.total}</div>
              <div className="text-sm text-gray-500">总错题</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{stats.primary}</div>
              <div className="text-sm text-gray-500">初级</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{stats.intermediate}</div>
              <div className="text-sm text-gray-500">中级</div>
            </div>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="space-y-3 mb-6">
          <button
            className="w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white rounded-[24px] font-medium"
            onClick={() => onStartQuiz(questions)}
          >
            📝 开始复习所有错题
          </button>
          <button
            className="w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white rounded-[24px] font-medium"
            onClick={onClearWrong}
          >
            🗑️ 清空错题本
          </button>
        </div>

        {/* 按科目分组显示 */}
        <div className="space-y-4">
          {(['初级', '中级'] as const).map(level => {
            const levelQuestions = questions.filter(q => q.level === level);
            if (levelQuestions.length === 0) return null;

            const subjects = [...new Set(levelQuestions.map(q => q.subject))];
            return (
              <div key={level} className="bg-white rounded-[24px] shadow-md overflow-hidden">
                <div className="bg-gray-50 px-4 py-3 border-b">
                  <h3 className="font-semibold text-gray-800">
                    {level} ({levelQuestions.length}题)
                  </h3>
                </div>
                <div className="divide-y">
                  {subjects.map(subject => {
                    const count = levelQuestions.filter(q => q.subject === subject).length;
                    return (
                      <div key={subject} className="px-4 py-3 flex justify-between items-center">
                        <span className="text-gray-700">{subject}</span>
                        <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-600">
                          {count} 题
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WrongBookScreen;
