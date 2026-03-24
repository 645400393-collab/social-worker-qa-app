import React, { useState, useEffect } from 'react';
import { Level, Subject, Chapter, Question, Progress } from './types';
import { questions } from './data/questions';
import { loadProgress, getWrongQuestions, saveWrongQuestions } from './utils/storage';
import HomeScreen from './components/HomeScreen';
import SubjectScreen from './components/SubjectScreen';
import ChapterScreen from './components/ChapterScreen';
import QuizScreen from './components/QuizScreen';
import WrongBookScreen from './components/WrongBookScreen';

type Screen = 'home' | 'subject' | 'chapter' | 'quiz' | 'wrongBook';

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

  const handleBack = () => {
    if (currentScreen === 'quiz') {
      if (selectedChapter?.id === 'wrong-book') {
        setCurrentScreen('wrongBook');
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
    }
  };

  return (
    <>
      {currentScreen === 'home' && (
        <HomeScreen
          onSelectLevel={handleSelectLevel}
          onOpenWrongBook={handleOpenWrongBook}
          stats={getStats()}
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
