import React, { useState } from 'react';
import { Chapter, Question } from '../types';
import { updateProgress } from '../utils/storage';

interface QuizScreenProps {
  chapter: Chapter;
  questions: Question[];
  onProgressUpdate: () => void;
  onBack: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({
  chapter,
  questions,
  onProgressUpdate,
  onBack,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (showAnswer) return;
    setSelectedOption(index);
  };

  const handleCheck = () => {
    if (selectedOption === null) return;
    setShowAnswer(true);
    const isCorrect = selectedOption === currentQuestion.answer;
    updateProgress(currentQuestion.id, isCorrect);
    onProgressUpdate();
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowAnswer(false);
    } else {
      // 完成本章节刷题
      alert('🎉 本章节刷题完成！');
      onBack();
    }
  };

  const getOptionClass = (index: number) => {
    if (!showAnswer) {
      return selectedOption === index
        ? 'bg-blue-100 border-primary'
        : 'bg-white border-gray-200 hover:border-blue-300';
    }

    if (index === currentQuestion.answer) {
      return 'bg-green-100 border-green-500';
    }

    if (selectedOption === index && index !== currentQuestion.answer) {
      return 'bg-red-100 border-red-500';
    }

    return 'bg-white border-gray-200';
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">该章节暂无题目</p>
          <button
            className="mt-4 px-4 py-2 bg-primary text-white rounded"
            onClick={onBack}
          >
            返回
          </button>
        </div>
      </div>
    );
  }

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
            <div>
              <h1 className="text-lg font-semibold">{chapter.name}</h1>
              <p className="text-xs text-blue-100">
                {currentIndex + 1} / {questions.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 进度条 */}
      <div className="bg-white px-4 py-2">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* 题目 */}
        <div className="bg-white rounded-lg shadow-md p-5 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            {currentIndex + 1}. {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${getOptionClass(
                  index
                )}`}
                onClick={() => handleSelectOption(index)}
              >
                <div className="flex items-center">
                  <div
                    className={`w-6 h-6 flex items-center justify-center rounded-full border mr-3 ${
                      selectedOption === index
                        ? 'bg-primary border-primary text-white'
                        : 'border-gray-300'
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-gray-700">{option}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 答案解析 - 选择后点击提交就立即显示，满足你的要求 */}
        {showAnswer && (
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-5 mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">
              {selectedOption === currentQuestion.answer ? (
                <span className="text-green-600">✅ 回答正确！</span>
              ) : (
                <span className="text-red-600">❌ 回答错误</span>
              )}
            </h3>
            <div className="text-gray-700">
              <p className="mb-1">
                <strong>正确答案：</strong>{' '}
                {String.fromCharCode(65 + currentQuestion.answer)}.{' '}
                {currentQuestion.options[currentQuestion.answer]}
              </p>
              <div className="mt-3 pt-3 border-t border-blue-200">
                <strong>解析：</strong>
                <p className="mt-1 leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            </div>
          </div>
        )}

        {/* 按钮 */}
        <div className="flex space-x-4">
          {!showAnswer ? (
            <button
              className={`flex-1 py-3 px-6 rounded-lg font-medium text-white ${
                selectedOption === null
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-primary hover:bg-blue-600'
              }`}
              onClick={handleCheck}
              disabled={selectedOption === null}
            >
              提交答案
            </button>
          ) : (
            <button
              className="flex-1 py-3 px-6 rounded-lg font-medium text-white bg-green-500 hover:bg-green-600"
              onClick={handleNext}
            >
              {currentIndex < questions.length - 1 ? '下一题' : '完成'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizScreen;
