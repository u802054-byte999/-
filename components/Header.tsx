
import React from 'react';
import { FlaskIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-md sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <FlaskIcon className="h-8 w-8 text-blue-500" />
          <h1 className="ml-3 text-2xl font-bold text-slate-800 dark:text-slate-200 tracking-tight">
            AI 數理化解題幫手
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
