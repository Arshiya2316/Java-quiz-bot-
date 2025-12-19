
import React from 'react';
import { Question } from '../types';

interface QuizCardProps {
  question: Question;
  currentIdx: number;
  totalQuestions: number;
  onAnswer: (choice: 'A' | 'B' | 'C' | 'D') => void;
  selectedAnswer: 'A' | 'B' | 'C' | 'D' | null;
  showExplanation: boolean;
  onNext: () => void;
}

const QuizCard: React.FC<QuizCardProps> = ({
  question,
  currentIdx,
  totalQuestions,
  onAnswer,
  selectedAnswer,
  showExplanation,
  onNext,
}) => {
  const progress = ((currentIdx + 1) / totalQuestions) * 100;

  const getButtonClass = (choice: 'A' | 'B' | 'C' | 'D') => {
    const base = "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 group ";
    
    if (!selectedAnswer) {
      return base + "border-slate-100 hover:border-blue-200 hover:bg-blue-50 bg-white";
    }

    if (choice === question.correctAnswer) {
      return base + "border-green-500 bg-green-50 text-green-800";
    }

    if (choice === selectedAnswer && choice !== question.correctAnswer) {
      return base + "border-red-500 bg-red-50 text-red-800";
    }

    return base + "border-slate-100 bg-white opacity-60";
  };

  return (
    <div className="w-full fade-in">
      <div className="mb-6">
        <div className="flex justify-between items-end mb-2">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            {question.topic} • {question.difficulty}
          </span>
          <span className="text-sm font-semibold text-slate-500">
            Question {currentIdx + 1} of {totalQuestions}
          </span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-blue-600 h-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8">
          <h3 className="text-xl font-bold text-slate-800 mb-8 leading-relaxed">
            {question.question}
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {(['A', 'B', 'C', 'D'] as const).map((choice) => (
              <button
                key={choice}
                onClick={() => onAnswer(choice)}
                disabled={!!selectedAnswer}
                className={getButtonClass(choice)}
              >
                <span className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold text-sm shrink-0 transition-colors
                  ${!selectedAnswer ? "bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600" : ""}
                  ${selectedAnswer && choice === question.correctAnswer ? "bg-green-600 text-white" : ""}
                  ${selectedAnswer && choice === selectedAnswer && choice !== question.correctAnswer ? "bg-red-600 text-white" : ""}
                  ${selectedAnswer && choice !== selectedAnswer && choice !== question.correctAnswer ? "bg-slate-100 text-slate-500" : ""}
                `}>
                  {choice}
                </span>
                <span className="font-medium">{question.options[choice]}</span>
                
                {selectedAnswer && choice === question.correctAnswer && (
                  <svg className="ml-auto w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {showExplanation && (
          <div className="bg-slate-50 border-t border-slate-100 p-8 fade-in">
            <div className="flex items-start gap-3 mb-4">
              <div className="p-1.5 bg-blue-100 rounded-lg text-blue-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Explanation</h4>
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                  {question.explanation}
                </p>
              </div>
            </div>
            
            <button 
              onClick={onNext}
              className="w-full mt-2 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 transition-all shadow-md flex items-center justify-center gap-2"
            >
              {currentIdx + 1 === totalQuestions ? 'Finish Quiz' : 'Next Question'}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
