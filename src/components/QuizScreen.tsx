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
  const [showAnswerCard, setShowAnswerCard] = useState(false);
  const [answeredStatus, setAnsweredStatus] = useState<Record<number, boolean>>({});

  // 记录已答题状态
  const updateAnsweredStatus = (index: number) => {
    setAnsweredStatus(prev => ({
      ...prev,
      [index]: true
    }));
  };

  // 跳转到指定题目
  const jumpToQuestion = (index: number) => {
    setCurrentIndex(index);
    setShowAnswerCard(false);
  };

  // 重新开始测试
  const restartQuiz = () => {
    if (confirm('确定要重新开始本套测试吗？所有已答记录将被清空。')) {
      setCurrentIndex(0);
      setSelectedOption(null);
      setShowAnswer(false);
      setShowAnswerCard(false);
      setAnsweredStatus({});
    }
  };

  // 交卷并统计结果
  const submitQuiz = () => {
    const answeredCount = Object.keys(answeredStatus).length;
    alert(`交卷完成！\n共答题：${answeredCount} / ${questions.length} 道`);
    onBack();
  };

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (index: number) => {
    if (showAnswer) return;
    setSelectedOption(index);
  };

  const handleCheck = () => {
    if (selectedOption === null) return;
    setShowAnswer(true);
    updateAnsweredStatus(currentIndex);
    const isCorrect = selectedOption === currentQuestion.answer;
    updateProgress(currentQuestion.id, isCorrect);
    onProgressUpdate();
  };

  // 切换答案显示/隐藏
  const toggleAnswer = () => {
    setShowAnswer(!showAnswer);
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
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                className="mr-4 p-2 -ml-2 hover:bg-blue-600 rounded-[54px]"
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
            <button
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-[54px] text-sm transition-colors"
              onClick={() => setShowAnswerCard(true)}
            >
              📋 答题卡
            </button>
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
        {/* 题目信息栏：题型+难度+答案统计 */}
        <div className="flex flex-wrap gap-2 mb-4">
          {currentQuestion.type && (
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-[54px] text-xs font-medium">
              {currentQuestion.type}
            </span>
          )}
          {currentQuestion.difficulty && (
            <div className="flex items-center px-3 py-1 bg-yellow-100 rounded-[54px]">
              <span className="text-xs font-medium text-yellow-700 mr-1">难度：</span>
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-xs ${i < currentQuestion.difficulty! ? 'text-yellow-600' : 'text-yellow-300'}`}
                >
                  ★
                </span>
              ))}
            </div>
          )}
        </div>

        {/* 题目 */}
        <div className="bg-white rounded-[24px] shadow-md p-5 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            {currentIndex + 1}. {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <div
                key={index}
                className={`border rounded-[20px] p-4 cursor-pointer transition-colors ${getOptionClass(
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

        {/* 答案解析 - 支持隐藏/显示切换 */}
        {(showAnswer || selectedOption !== null) && (
          <div className="bg-blue-50 rounded-[24px] border border-blue-200 p-5 mb-6">
            {/* 显示/隐藏切换按钮 */}
            <div className="flex justify-between items-center mb-3">
              {showAnswer && (
                <h3 className="font-semibold text-gray-800">
                  {selectedOption === currentQuestion.answer ? (
                    <span className="text-green-600">✅ 回答正确！</span>
                  ) : (
                    <span className="text-red-600">❌ 回答错误</span>
                  )}
                </h3>
              )}
              {!showAnswer && selectedOption !== null && (
                <span className="font-semibold text-gray-800">点击按钮查看答案和解析</span>
              )}
              <button
                className="px-3 py-1 bg-blue-200 hover:bg-blue-300 rounded-[54px] text-sm text-blue-800 transition-colors"
                onClick={toggleAnswer}
              >
                {showAnswer ? '🙈 隐藏答案' : '👁️ 显示答案'}
              </button>
            </div>
            {showAnswer && (
              <div className="text-gray-700">
                <p className="mb-1">
                  <strong>正确答案：</strong>{' '}
                  {String.fromCharCode(65 + currentQuestion.answer)}.{' '}
                  {currentQuestion.options[currentQuestion.answer]}
                </p>
                {currentQuestion.explanation && (
                  <div className="mt-3 pt-3 border-t border-blue-200">
                    <strong>解析：</strong>
                    <p className="mt-1 leading-relaxed">{currentQuestion.explanation}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 答案统计 */}
        <div className="bg-white rounded-[24px] shadow-sm p-4 mb-6">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>已答题：{Object.keys(answeredStatus).length} / {questions.length}</span>
            <span>正确率：{questions.length > 0 ? Math.round((Object.keys(answeredStatus).length / questions.length) * 100) : 0}%</span>
          </div>
        </div>

        {/* 按钮 */}
        <div className="flex space-x-4">
          {(!showAnswer || selectedOption === null) ? (
            <button
              className={`flex-1 py-3 px-6 rounded-[54px] font-medium text-white ${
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
              className="flex-1 py-3 px-6 rounded-[54px] font-medium text-white bg-green-500 hover:bg-green-600"
              onClick={handleNext}
            >
              {currentIndex < questions.length - 1 ? '下一题' : '完成'}
            </button>
          )}
        </div>
      </div>

      {/* 底部弹出答题卡 */}
      {showAnswerCard && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowAnswerCard(false)}
          />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] z-50 max-h-[70vh] overflow-y-auto">
            <div className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">答题卡</h3>
                <button
                  className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full"
                  onClick={() => setShowAnswerCard(false)}
                >
                  ✕
                </button>
              </div>

              {/* 统计信息 */}
              <div className="flex justify-between mb-4 p-3 bg-gray-50 rounded-[16px]">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">{questions.length}</p>
                  <p className="text-xs text-gray-500">总题数</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-500">{Object.keys(answeredStatus).length}</p>
                  <p className="text-xs text-gray-500">已做</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-400">{questions.length - Object.keys(answeredStatus).length}</p>
                  <p className="text-xs text-gray-500">未做</p>
                </div>
              </div>

              {/* 题目网格 */}
              <div className="grid grid-cols-5 gap-2 mb-4">
                {questions.map((_, index) => (
                  <button
                    key={index}
                    className={`
                      aspect-square rounded-[16px] flex items-center justify-center font-medium text-sm border-2 transition-colors
                      ${answeredStatus[index]
                        ? 'bg-green-100 border-green-400 text-green-800'
                        : 'bg-gray-100 border-gray-300 text-gray-500'
                      }
                      ${index === currentIndex
                        ? 'ring-2 ring-primary ring-offset-2'
                        : ''
                      }
                    `}
                    onClick={() => jumpToQuestion(index)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              {/* 底部操作按钮 */}
              <div className="flex gap-3 pt-4 border-t">
                <button
                  className="flex-1 py-3 px-4 rounded-[54px] font-medium border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={restartQuiz}
                >
                  🔄 重新测试
                </button>
                <button
                  className="flex-1 py-3 px-4 rounded-[54px] font-medium bg-primary text-white hover:bg-blue-600 transition-colors"
                  onClick={submitQuiz}
                >
                  📝 提交试卷
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default QuizScreen;
