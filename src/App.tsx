import React, { useState, useEffect } from 'react';
import { Level, Subject, Chapter, Question, Progress, MockPaper, PastPaper } from './types';
import { questions } from './data/questions';
import { loadProgress, getWrongQuestions, saveWrongQuestions } from './utils/storage';
import HomeScreen from './components/HomeScreen';
import SubjectScreen from './components/SubjectScreen';
import ChapterScreen from './components/ChapterScreen';
import QuizScreen from './components/QuizScreen';
import WrongBookScreen from './components/WrongBookScreen';
import MockPapersScreen from './components/MockPapersScreen';
import PastPapersScreen from './components/PastPapersScreen';
import StatsScreen from './components/StatsScreen';

type Screen = 'home' | 'subject' | 'chapter' | 'quiz' | 'wrongBook' | 'mockPapers' | 'pastPapers' | 'stats';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [chapterQuestions, setChapterQuestions] = useState<Question[]>([]);
  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const getStats = () => {
    const total = questions.length;
    let attempted = 0;
    let correct = 0;
    Object.values(progress).forEach((p) => {
      if (p.attempted) {
        attempted++;
        if (p.correct) correct++;
      }
    });
    return { total, attempted, correct };
  };

  const handleSelectLevel = (level: Level) => {
    setSelectedLevel(level);
    setCurrentScreen('subject');
  };

  const handleSelectSubject = (subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentScreen('chapter');
  };

  const handleSelectChapter = (chapter: Chapter, chapterQuestions: Question[]) => {
    setSelectedChapter(chapter);
    setChapterQuestions(chapterQuestions);
    setCurrentScreen('quiz');
  };

  const handleOpenWrongBook = () => {
    setCurrentScreen('wrongBook');
  };

  const handleStartWrongQuiz = (wrongQuestions: Question[]) => {
    setSelectedChapter({ id: 'wrong-book', name: '错题本复习' });
    setChapterQuestions(wrongQuestions);
    setCurrentScreen('quiz');
  };

  const handleClearWrong = () => {
    if (confirm('确定要清空错题本吗？清空后无法恢复。')) {
      saveWrongQuestions([]);
      // 刷新页面状态
      setProgress(loadProgress());
    }
  };

  // 打开学习统计
  const handleOpenStats = () => {
    setCurrentScreen('stats');
  };

  // 开始随机练习（从所有题目中随机抽取50题）
  const handleStartRandomPractice = () => {
    let allQuestions = [...questions];
    // 洗牌算法打乱
    for (let i = allQuestions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
    }
    // 取前50题
    const randomQuestions = allQuestions.slice(0, 50);
    setSelectedChapter({ id: 'random-practice', name: '全局随机练习' });
    setChapterQuestions(randomQuestions);
    setCurrentScreen('quiz');
  };

  // 打开模拟试卷
  const handleOpenMockPapers = (level: Level) => {
    setSelectedLevel(level);
    setCurrentScreen('mockPapers');
  };

  // 开始模拟试卷
  const handleStartMockPaper = (paper: MockPaper, paperQuestions: Question[]) => {
    setSelectedChapter({ id: paper.id, name: paper.name });
    setChapterQuestions(paperQuestions);
    setCurrentScreen('quiz');
  };

  // 打开历年真题
  const handleOpenPastPapers = (level: Level) => {
    setSelectedLevel(level);
    setCurrentScreen('pastPapers');
  };

  // 开始真题
  const handleStartPastPaper = (paper: PastPaper, paperQuestions: Question[]) => {
    setSelectedChapter({ id: paper.id, name: paper.name });
    setChapterQuestions(paperQuestions);
    setCurrentScreen('quiz');
  };

  const handleBack = () => {
    // 检查当前题目是否来自模拟试卷或历年真题
    const isFromMock = selectedChapter?.id.startsWith('mock-');
    const isFromPast = selectedChapter?.id.startsWith('past-');
    const isFromPaper = isFromMock || isFromPast;

    if (currentScreen === 'quiz') {
      if (selectedChapter?.id === 'wrong-book') {
        setCurrentScreen('wrongBook');
      } else if (selectedChapter?.id === 'random-practice') {
        setCurrentScreen('home');
      } else if (isFromPaper && selectedLevel) {
        // 如果来自模拟试卷或真题，返回对应列表
        setCurrentScreen(isFromMock ? 'mockPapers' : 'pastPapers');
      } else {
        setCurrentScreen('chapter');
      }
    } else if (currentScreen === 'chapter') {
      setCurrentScreen('subject');
      setSelectedSubject(null);
    } else if (currentScreen === 'subject') {
      setCurrentScreen('home');
      setSelectedLevel(null);
    } else if (currentScreen === 'wrongBook') {
      setCurrentScreen('home');
    } else if (currentScreen === 'mockPapers' || currentScreen === 'pastPapers') {
      setCurrentScreen('home');
      setSelectedLevel(null);
    } else if (currentScreen === 'stats') {
      setCurrentScreen('home');
    }
  };

  return (
    <>
      {currentScreen === 'home' && (
        <HomeScreen
          onSelectLevel={handleSelectLevel}
          onOpenWrongBook={handleOpenWrongBook}
          onOpenStats={handleOpenStats}
          onStartRandomPractice={handleStartRandomPractice}
          onOpenMockPapers={handleOpenMockPapers}
          onOpenPastPapers={handleOpenPastPapers}
          stats={getStats()}
        />
      )}
      {currentScreen === 'stats' && (
        <StatsScreen
          onBack={handleBack}
        />
      )}
      {currentScreen === 'subject' && selectedLevel && (
        <SubjectScreen
          level={selectedLevel}
          onSelectSubject={handleSelectSubject}
          onBack={handleBack}
        />
      )}
      {currentScreen === 'chapter' && selectedLevel && selectedSubject && (
        <ChapterScreen
          levelId={selectedLevel.id}
          subject={selectedSubject}
          onSelectChapter={handleSelectChapter}
          onBack={handleBack}
        />
      )}
      {currentScreen === 'mockPapers' && selectedLevel && (
        <MockPapersScreen
          level={selectedLevel}
          onStartPaper={handleStartMockPaper}
          onBack={handleBack}
        />
      )}
      {currentScreen === 'pastPapers' && selectedLevel && (
        <PastPapersScreen
          level={selectedLevel}
          onStartPaper={handleStartPastPaper}
          onBack={handleBack}
        />
      )}
      {currentScreen === 'wrongBook' && (
        <WrongBookScreen
          questions={getWrongQuestions(questions)}
          onStartQuiz={handleStartWrongQuiz}
          onBack={handleBack}
          onClearWrong={handleClearWrong}
        />
      )}
      {currentScreen === 'quiz' && selectedChapter && (
        <QuizScreen
          chapter={selectedChapter}
          questions={chapterQuestions}
          onProgressUpdate={() => setProgress(loadProgress())}
          onBack={handleBack}
        />
      )}
    </>
  );
};

export default App;
