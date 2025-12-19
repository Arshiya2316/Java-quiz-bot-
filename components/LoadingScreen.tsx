
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 fade-in">
      <div className="relative mb-6">
        <div className="w-16 h-16 border-4 border-blue-100 rounded-full"></div>
        <div className="w-16 h-16 border-4 border-blue-600 rounded-full border-t-transparent animate-spin absolute top-0"></div>
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1">Asking Gemini...</h3>
      <p className="text-slate-500 text-sm animate-pulse">Generating a fresh Java question for you</p>
    </div>
  );
};

export default LoadingScreen;
