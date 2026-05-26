
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const progress = (current / total) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
      <div 
        className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300 ease-out" 
        style={{ width: `${progress}%` }}
      ></div>
      <div className="flex justify-between mt-2 text-xs text-gray-500 font-medium">
        <span>진행률</span>
        <span>{current} / {total}</span>
      </div>
    </div>
  );
};

export default ProgressBar;
