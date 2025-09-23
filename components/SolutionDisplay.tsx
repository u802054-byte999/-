
import React from 'react';
import { SparklesIcon } from './Icons';
import MarkdownRenderer from './MarkdownRenderer';


interface SolutionDisplayProps {
  solution: string;
}

const SolutionDisplay: React.FC<SolutionDisplayProps> = ({ solution }) => {
  return (
    <div className="w-full mt-8 p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
      <div className="flex items-center mb-4">
        <SparklesIcon className="h-6 w-6 text-blue-500" />
        <h2 className="ml-2 text-xl font-semibold text-slate-800 dark:text-slate-200">
          AI 解答
        </h2>
      </div>
      <div className="text-slate-600 dark:text-slate-300 leading-relaxed">
        <MarkdownRenderer content={solution} />
      </div>
    </div>
  );
};

export default SolutionDisplay;
