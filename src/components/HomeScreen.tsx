import React from 'react';
import { Level } from '../types';
import { levels } from '../data/levels';
import { loadWrongQuestions } from '../utils/storage';

interface HomeScreenProps {
  onSelectLevel: (level: Level) => void;
  onOpenWrongBook: () => void;
  onOpenStats: () => void;
  onStartRandomPractice: () => void;
  onOpenMockPapers: (level: Level) => void;
  onOpenPastPapers: (level: Level) => void;
  stats: {
    total: number;
    attempted: number;
    correct: number;
  };
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectLevel,
  onOpenWrongBook,
  onOpenStats,
  onStartRandomPractice,
  onOpenMockPapers,
  onOpenPastPapers,
}) => {
  const wrongCount = loadWrongQuestions().length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-blue-600">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-white mb-8">
          <h1 className="text-3xl font-bold mb-2">社工证考试刷题</h1>
          <p className="text-blue-100">免费刷题，一次通过</p>
        </div>

        {/* 快捷功能入口 */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            className="bg-white rounded-[24px] shadow-lg p-4 hover:shadow-xl transition-shadow"
            onClick={onOpenStats}
          >
            <div className="text-3xl mb-2">📊</div>
            <div className="text-lg font-semibold text-gray-800">学习统计</div>
            <p className="text-xs text-gray-500 mt-1">查看学习进度</p>
          </button>
          <button
            className="bg-white rounded-[24px] shadow-lg p-4 hover:shadow-xl transition-shadow"
            onClick={onStartRandomPractice}
          >
            <div className="text-3xl mb-2">🔀</div>
            <div className="text-lg font-semibold text-gray-800">随机练习</div>
            <p className="text-xs text-gray-500 mt-1">全局随机刷题</p>
          </button>
        </div>

        {wrongCount > 0 && (
          <div
            className="bg-red-50 border-2 border-red-300 rounded-[24px] shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow mb-6"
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
              className="bg-white rounded-[24px] shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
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

        {/* 模拟试卷 & 历年真题 */}
        <div className="mt-6 space-y-4">
          {levels.map((level) => (
            <div key={level.id} className="grid grid-cols-2 gap-4">
              <div
                className="bg-green-50 border-2 border-green-300 rounded-[24px] shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => onOpenMockPapers(level)}
              >
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold text-green-800">📝 模拟试卷</h3>
                  <p className="text-sm text-green-600 mt-1">{level.name} 10套卷</p>
                </div>
              </div>
              <div
                className="bg-yellow-50 border-2 border-yellow-300 rounded-[24px] shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => onOpenPastPapers(level)}
              >
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold text-yellow-800">📅 历年真题</h3>
                  <p className="text-sm text-yellow-600 mt-1">2020-2025年真题</p>
                </div>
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
