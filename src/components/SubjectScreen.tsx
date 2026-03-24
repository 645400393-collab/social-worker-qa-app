import React from 'react';
import { Level, Subject } from '../types';

interface SubjectScreenProps {
  level: Level;
  onSelectSubject: (subject: Subject) => void;
  onBack: () => void;
}

const SubjectScreen: React.FC<SubjectScreenProps> = ({ level, onSelectSubject, onBack }) => {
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
            <h1 className="text-xl font-semibold">{level.name}</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="space-y-4">
          {level.subjects.map((subject) => (
            <div
              key={subject.id}
              className="bg-white rounded-[24px] shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onSelectSubject(subject)}
            >
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800">{subject.name}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  {subject.chapters.length} 个章节
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubjectScreen;
