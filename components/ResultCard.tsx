
import React from 'react';

interface ResultCardProps {
  score: number;
  total: number;
  onRestart: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ score, total, onRestart }) => {
  const percentage = Math.round((score / total) * 100);
  
  let message = "Keep learning!";
  let icon = "📚";
  if (percentage >= 80) {
    message = "Java Expert!";
    icon = "👑";
  } else if (percentage >= 60) {
    message = "Great Job!";
    icon = "🌟";
  }

  return (
    <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200 text-center fade-in max-w-md w-full">
      <div className="text-6xl mb-6">{icon}</div>
      <h2 className="text-3xl font-bold text-slate-800 mb-2">{message}</h2>
      <p className="text-slate-500 mb-8">You've completed the Java Mastery Challenge</p>
      
      <div className="relative w-40 h-40 mx-auto mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="currentColor"
            strokeWidth="10"
            fill="transparent"
            className="text-slate-100"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="currentColor"
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={440}
            strokeDashoffset={440 - (440 * percentage) / 100}
            className="text-blue-600 transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-slate-800">{percentage}%</span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Score</span>
        </div>
      </div>

      <div className="bg-slate-50 rounded-2xl p-4 mb-8 flex justify-around">
        <div>
          <span className="block text-2xl font-bold text-slate-800">{score}</span>
          <span className="text-xs font-bold text-slate-400 uppercase">Correct</span>
        </div>
        <div className="w-[1px] bg-slate-200"></div>
        <div>
          <span className="block text-2xl font-bold text-slate-800">{total}</span>
          <span className="text-xs font-bold text-slate-400 uppercase">Total</span>
        </div>
      </div>

      <button 
        onClick={onRestart}
        className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Play Again
      </button>
    </div>
  );
};

export default ResultCard;
