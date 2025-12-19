
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10 shadow-sm">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">
            Java<span className="text-blue-600">Master</span> Bot
          </h1>
        </div>
        
        <div className="hidden sm:flex items-center gap-6">
          <span className="text-sm font-medium text-slate-500">Exam-Focused Learning</span>
          <div className="h-4 w-[1px] bg-slate-200"></div>
          <a 
            href="https://docs.oracle.com/javase/tutorial/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            Resources
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
