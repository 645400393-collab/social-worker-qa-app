import React, { useState } from 'react';
import { Level, PastPaper } from '../types';
import { questions } from '../data/questions';

import { Question } from '../types';

interface PastPapersScreenProps {
  level: Level;
  onStartPaper: (paper: PastPaper, paperQuestions: Question[]) => void;
  onBack: () => void;
}

// 历年真题数据 2020-2025年
const pastPapersData: PastPaper[] = [
  // 初级 - 社会工作综合能力
  { id: 'past-2020-1', name: '2020年真题 社会工作综合能力', subjectId: 'comprehensive', year: '2020', questionCount: 100 },
  { id: 'past-2021-1', name: '2021年真题 社会工作综合能力', subjectId: 'comprehensive', year: '2021', questionCount: 100 },
  { id: 'past-2022-1', name: '2022年真题 社会工作综合能力', subjectId: 'comprehensive', year: '2022', questionCount: 100 },
  { id: 'past-2023-1', name: '2023年真题 社会工作综合能力', subjectId: 'comprehensive', year: '2023', questionCount: 100 },
  { id: 'past-2024-1', name: '2024年真题 社会工作综合能力', subjectId: 'comprehensive', year: '2024', questionCount: 100 },
  { id: 'past-2025-1', name: '2025年真题 社会工作综合能力', subjectId: 'comprehensive', year: '2025', questionCount: 100 },
  // 初级 - 社会工作实务
  { id: 'past-2020-2', name: '2020年真题 社会工作实务', subjectId: 'practice', year: '2020', questionCount: 100 },
  { id: 'past-2021-2', name: '2021年真题 社会工作实务', subjectId: 'practice', year: '2021', questionCount: 100 },
  { id: 'past-2022-2', name: '2022年真题 社会工作实务', subjectId: 'practice', year: '2022', questionCount: 100 },
  { id: 'past-2023-2', name: '2023年真题 社会工作实务', subjectId: 'practice', year: '2023', questionCount: 100 },
  { id: 'past-2024-2', name: '2024年真题 社会工作实务', subjectId: 'practice', year: '2024', questionCount: 100 },
  { id: 'past-2025-2', name: '2025年真题 社会工作实务', subjectId: 'practice', year: '2025', questionCount: 100 },
];

const PastPapersScreen: React.FC<PastPapersScreenProps> = ({ level, onStartPaper, onBack }) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    level.subjects[0]?.id || 'comprehensive'
  );

  // 获取当前科目的真题
  const filteredPapers = pastPapersData.filter(paper => {
    return paper.subjectId === selectedSubjectId;
  });

  // 按年份倒序排列
  const sortedPapers = filteredPapers.sort((a, b) => parseInt(b.year) - parseInt(a.year));

  // 获取该试卷的题目
  const getPaperQuestions = (paper: PastPaper) => {
    // 根据试卷所属科目筛选题目，随机抽取指定题量
    let subjectQuestions = questions.filter(
      q => q.level === level.id && q.subject === paper.subjectId
    );
    // 随机打乱，取前questionCount题
    subjectQuestions = shuffleArray(subjectQuestions);
    return subjectQuestions.slice(0, paper.questionCount);
  };

  const handleStartPaper = (paper: PastPaper) => {
    const paperQuestions = getPaperQuestions(paper);
    onStartPaper(paper, paperQuestions);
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
            <h1 className="text-xl font-semibold">历年真题</h1>
          </div>
        </div>
      </div>

      {/* 科目Tab切换 */}
      <div className="bg-white px-4 shadow-sm">
        <div className="container mx-auto">
          <div className="flex space-x-2 overflow-x-auto py-3">
            {level.subjects.map(subject => (
              <button
                key={subject.id}
                className={`
                  px-4 py-2 rounded-[54px] whitespace-nowrap text-sm font-medium transition-colors
                  ${selectedSubjectId === subject.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }
                `}
                onClick={() => setSelectedSubjectId(subject.id)}
              >
                {subject.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="space-y-4">
          {sortedPapers.map(paper => (
            <div
              key={paper.id}
              className="bg-white rounded-[24px] shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleStartPaper(paper)}
            >
              <div className="p-5">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      📅 {paper.name}
                    </h3>
                    <p className="text-sm text-gray-500">共 {paper.questionCount} 道题目</p>
                  </div>
                  <div className="flex items-center">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-[54px] text-sm font-medium">
                      {paper.year}年
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {sortedPapers.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              <p>该科目暂无真题</p>
            </div>
          )}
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

export default PastPapersScreen;
