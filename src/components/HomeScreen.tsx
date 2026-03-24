import React from 'react';
import { Level } from '../types';
import { levels } from '../data/levels';
import { loadWrongQuestions } from '../utils/storage';

interface HomeScreenProps {
  onSelectLevel: (level: Level) => void;
  onOpenWrongBook: () => void;
  stats: {
    total: number;
    attempted: number;
    correct: number;
  };
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectLevel, onOpenWrongBook, stats }) => {
  const wrongCount = loadWrongQuestions().length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-blue-600">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-white mb-8">
          <h1 className="text-3xl font-bold mb-2">社工证考试刷题</h1>
          <p className="text-blue-100">免费刷题，一次通过</p>
        </div>

        {stats.attempted > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">学习统计</h2>
            <div className="grid grid-cols-4 gap-3 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{stats.attempted}</div>
                <div className="text-sm text-gray-500">已做题</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{stats.correct}</div>
                <div className="text-sm text-gray-500">正确题</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0}%
                </div>
                <div className="text-sm text-gray-500">正确率</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-600">{wrongCount}</div>
                <div className="text-sm text-gray-500">错题</div>
              </div>
            </div>
          </div>
        )}

        {wrongCount > 0 && (
          <div
            className="bg-red-50 border-2 border-red-300 rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow mb-6"
            onClick={onOpenWrongBook}
          >
            <div className="p-4 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-red-800">📝 错题本</h3>
                <p className="text-sm text-red-600">共有 {wrongCount} 道错题需要复习</p>
              </div>
              <div className="text-red-500">→</div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {levels.map((level) => (
            <div
              key={level.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => onSelectLevel(level)}
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{level.name}</h3>
                <p className="text-sm text-gray-500">
                  {level.subjects.length} 个科目
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-blue-100 text-sm">
          <p>完全免费 · 无广告 · 支持离线使用</p>
          <p className="mt-2">可以添加到主屏幕，像App一样使用</p>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
