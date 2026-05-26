
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  onAnswer: (score: number) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
  const options = [
    { label: "전혀 아니다", score: 1, icon: "fa-face-angry", color: "text-red-500" },
    { label: "아니다", score: 2, icon: "fa-face-frown", color: "text-orange-400" },
    { label: "보통이다", score: 3, icon: "fa-face-meh", color: "text-yellow-400" },
    { label: "그렇다", score: 4, icon: "fa-face-smile", color: "text-green-400" },
    { label: "매우 그렇다", score: 5, icon: "fa-face-laugh-beam", color: "text-blue-500" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all animate-fade-in">
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
        Q{question.id}. {question.text}
      </h3>
      
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5 md:gap-4">
        {options.map((opt) => (
          <button
            key={opt.score}
            onClick={() => onAnswer(opt.score)}
            className="group flex flex-col items-center justify-center p-4 rounded-xl border-2 border-gray-100 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200"
          >
            <i className={`fas ${opt.icon} text-3xl mb-2 ${opt.color} group-hover:scale-110 transition-transform`}></i>
            <span className="text-sm font-medium text-gray-600">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
