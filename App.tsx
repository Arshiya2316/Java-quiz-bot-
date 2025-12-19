
import React, { useState, useEffect, useCallback } from 'react';
import { fetchJavaQuestion } from './services/gemini';
import { Question, QuizState } from './types';
import Header from './components/Header';
import QuizCard from './components/QuizCard';
import ResultCard from './components/ResultCard';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [state, setState] = useState<QuizState>({
    questions: [],
    currentQuestionIndex: -1,
    score: 0,
    isFinished: false,
    selectedAnswer: null,
    showExplanation: false,
    isLoading: false,
    error: null,
  });

  const getNewQuestion = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const prevTexts = state.questions.map(q => q.question);
      const question = await fetchJavaQuestion(prevTexts);
      setState(prev => ({
        ...prev,
        questions: [...prev.questions, question],
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        showExplanation: false,
        isLoading: false,
      }));
    } catch (err: any) {
      setState(prev => ({ ...prev, isLoading: false, error: err.message }));
    }
  }, [state.questions]);

  const handleStartQuiz = () => {
    getNewQuestion();
  };

  const handleAnswer = (choice: 'A' | 'B' | 'C' | 'D') => {
    if (state.selectedAnswer) return;

    const currentQuestion = state.questions[state.currentQuestionIndex];
    const isCorrect = choice === currentQuestion.correctAnswer;

    setState(prev => ({
      ...prev,
      selectedAnswer: choice,
      showExplanation: true,
      score: isCorrect ? prev.score + 1 : prev.score,
    }));
  };

  const handleNext = () => {
    if (state.questions.length >= 10) {
      setState(prev => ({ ...prev, isFinished: true }));
    } else {
      getNewQuestion();
    }
  };

  const handleRestart = () => {
    setState({
      questions: [],
      currentQuestionIndex: -1,
      score: 0,
      isFinished: false,
      selectedAnswer: null,
      showExplanation: false,
      isLoading: false,
      error: null,
    });
  };

  const currentQuestion = state.questions[state.currentQuestionIndex];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      <Header />
      
      <main className="w-full max-w-2xl px-4 py-8 flex flex-col items-center justify-center flex-grow">
        {state.error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 w-full text-center">
            <p>{state.error}</p>
            <button 
              onClick={handleRestart}
              className="mt-2 text-sm font-semibold underline hover:text-red-800"
            >
              Try Again
            </button>
          </div>
        )}

        {state.currentQuestionIndex === -1 && !state.isLoading && !state.error && (
          <div className="text-center fade-in">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-3">Ready for the Java Challenge?</h2>
              <p className="text-slate-600 mb-6 max-w-md mx-auto">
                Test your knowledge of Core Java, OOPs, JVM, and more. This adaptive quiz is powered by Gemini AI to give you the most relevant questions.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {['OOP Concepts', 'Data Types', 'JVM Architecture', 'Java Basics'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-full border border-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
              <button 
                onClick={handleStartQuiz}
                className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                Start Quiz
              </button>
            </div>
          </div>
        )}

        {state.isLoading && <LoadingScreen />}

        {currentQuestion && !state.isFinished && !state.isLoading && (
          <QuizCard 
            question={currentQuestion}
            currentIdx={state.currentQuestionIndex}
            totalQuestions={10}
            onAnswer={handleAnswer}
            selectedAnswer={state.selectedAnswer}
            showExplanation={state.showExplanation}
            onNext={handleNext}
          />
        )}

        {state.isFinished && (
          <ResultCard 
            score={state.score} 
            total={state.questions.length} 
            onRestart={handleRestart} 
          />
        )}
      </main>

      <footer className="w-full py-6 text-center text-slate-400 text-sm border-t border-slate-100">
        Powered by Google Gemini & React • Designed for Java Students
      </footer>
    </div>
  );
};

export default App;
