import React from 'react';
import { loadProgress, getWrongQuestions } from '../utils/storage';
import { questions } from '../data/questions';

interface StatsScreenProps {
  onBack: () => void;
}

const StatsScreen: React.FC<StatsScreenProps> = ({ onBack }) => {
  const progress = loadProgress();

  // 计算统计数据
  const calculateStats = () => {
    const total = questions.length;
    let attempted = 0;
    let correct = 0;
    const wrongCount = getWrongQuestions(questions).length;

    Object.values(progress).forEach(p => {
      if (p.attempted) {
        attempted++;
        if (p.correct) correct++;
      }
    });

    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const progressPercent = total > 0 ? Math.round((attempted / total) * 100) : 0;

    return { total, attempted, correct, wrongCount, accuracy, progressPercent };
  };

  const stats = calculateStats();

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
            <h1 className="text-xl font-semibold">学习统计</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* 总体统计卡片 */}
        <div className="bg-white rounded-[24px] shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">总体学习情况</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-[20px]">
              <p className="text-3xl font-bold text-primary">{stats.total}</p>
              <p className="text-sm text-gray-600 mt-1">总题数</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-[20px]">
              <p className="text-3xl font-bold text-green-600">{stats.attempted}</p>
              <p className="text-sm text-gray-600 mt-1">已做题</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-[20px]">
              <p className="text-3xl font-bold text-yellow-600">{stats.accuracy}%</p>
              <p className="text-sm text-gray-600 mt-1">正确率</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-[20px]">
              <p className="text-3xl font-bold text-red-600">{stats.wrongCount}</p>
              <p className="text-sm text-gray-600 mt-1">错题数</p>
            </div>
          </div>

          {/* 总体进度条 */}
          <div className="mt-6">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">总体进度</span>
              <span className="text-sm font-medium text-primary">{stats.progressPercent}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary h-3 rounded-full transition-all duration-300"
                style={{ width: `${stats.progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* 学习建议 */}
        <div className="bg-white rounded-[24px] shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">学习建议</h2>
          <ul className="space-y-2 text-gray-700">
            {stats.progressPercent < 30 && (
              <li className="flex items-start">
                <span className="mr-2">📚</span>
                <span>建议每天坚持练习，先从章节练习开始，打好基础</span>
              </li>
            )}
            {stats.progressPercent >= 30 && stats.progressPercent < 70 && (
              <li className="flex items-start">
                <span className="mr-2">👍</span>
                <span>已经有不错的进度了，继续保持，多练习错题巩固知识点</span>
              </li>
            )}
            {stats.progressPercent >= 70 && (
              <li className="flex items-start">
                <span className="mr-2">🎉</span>
                <span>进度很棒！建议做模拟试卷和历年真题进行冲刺</span>
              </li>
            )}
            {stats.wrongCount > 10 && (
              <li className="flex items-start">
                <span className="mr-2">📝</span>
                <span>你有 {stats.wrongCount} 道错题，记得经常去错题本复习</span>
              </li>
            )}
            {stats.accuracy < 60 && (
              <li className="flex items-start">
                <span className="mr-2">💡</span>
                <span>正确率还有提升空间，做完题后多看解析，理解知识点</span>
              </li>
            )}
            {stats.accuracy >= 80 && (
              <li className="flex items-start">
                <span className="mr-2">👏</span>
                <span>正确率很高，准备得非常充分，相信考试一定能通过！</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StatsScreen;
