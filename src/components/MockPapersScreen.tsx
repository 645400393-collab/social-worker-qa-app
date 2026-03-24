import React, { useState } from 'react';
import { Level, MockPaper } from '../types';
import { questions } from '../data/questions';

import { Question } from '../types';

interface MockPapersScreenProps {
  level: Level;
  onStartPaper: (paper: MockPaper, paperQuestions: Question[]) => void;
  onBack: () => void;
}

// 模拟试卷数据
const mockPapersData: MockPaper[] = [
  // 初级 - 社会工作综合能力
  { id: 'mock-1-1', name: '社会工作综合能力 第1套', subjectId: 'comprehensive', setNumber: 1, questionCount: 100 },
  { id: 'mock-1-2', name: '社会工作综合能力 第2套', subjectId: 'comprehensive', setNumber: 2, questionCount: 100 },
  { id: 'mock-1-3', name: '社会工作综合能力 第3套', subjectId: 'comprehensive', setNumber: 3, questionCount: 100 },
  { id: 'mock-1-4', name: '社会工作综合能力 第4套', subjectId: 'comprehensive', setNumber: 4, questionCount: 100 },
  { id: 'mock-1-5', name: '社会工作综合能力 第5套', subjectId: 'comprehensive', setNumber: 5, questionCount: 100 },
  // 初级 - 社会工作实务
  { id: 'mock-2-1', name: '社会工作实务 第1套', subjectId: 'practice', setNumber: 1, questionCount: 100 },
  { id: 'mock-2-2', name: '社会工作实务 第2套', subjectId: 'practice', setNumber: 2, questionCount: 100 },
  { id: 'mock-2-3', name: '社会工作实务 第3套', subjectId: 'practice', setNumber: 3, questionCount: 100 },
  { id: 'mock-2-4', name: '社会工作实务 第4套', subjectId: 'practice', setNumber: 4, questionCount: 100 },
  { id: 'mock-2-5', name: '社会工作实务 第5套', subjectId: 'practice', setNumber: 5, questionCount: 100 },
];

const MockPapersScreen: React.FC<MockPapersScreenProps> = ({ level, onStartPaper, onBack }) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    level.subjects[0]?.id || 'comprehensive'
  );

  // 获取当前科目的模拟试卷
  const filteredPapers = mockPapersData.filter(paper => {
    // 根据级别过滤，这里简化处理，实际可以按级别分开存储
    return paper.name.includes(level.name.split('级')[0]);
  });

  // 按科目分组
  const subjects = level.subjects;

  const getPapersBySubject = (subjectId: string) => {
    return filteredPapers.filter(paper => paper.subjectId === subjectId);
  };

  // 获取该试卷的题目
  const getPaperQuestions = (paper: MockPaper) => {
    // 根据试卷所属科目筛选题目，随机抽取指定题量
    let subjectQuestions = questions.filter(
      q => q.level === level.id && q.subject === paper.subjectId
    );
    // 随机打乱，取前questionCount题
    subjectQuestions = shuffleArray(subjectQuestions);
    return subjectQuestions.slice(0, paper.questionCount);
  };

  const handleStartPaper = (paper: MockPaper) => {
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
            <h1 className="text-xl font-semibold">模拟试卷</h1>
          </div>
        </div>
      </div>

      {/* 科目Tab切换 */}
      <div className="bg-white px-4 shadow-sm">
        <div className="container mx-auto">
          <div className="flex space-x-2 overflow-x-auto py-3">
            {subjects.map(subject => (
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
          {getPapersBySubject(selectedSubjectId).map(paper => (
            <div
              key={paper.id}
              className="bg-white rounded-[24px] shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleStartPaper(paper)}
            >
              <div className="p-5">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                      {paper.name}
                    </h3>
                    <p className="text-sm text-gray-500">共 {paper.questionCount} 道题目</p>
                  </div>
                  <div className="flex items-center">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-[54px] text-sm font-medium">
                      开始刷题 →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {getPapersBySubject(selectedSubjectId).length === 0 && (
            <div className="text-center py-10 text-gray-500">
              <p>该科目暂无非试卷</p>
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

export default MockPapersScreen;
