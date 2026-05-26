
import React from 'react';
import { DiagnosisResult } from '../types';

interface ResultViewProps {
  result: DiagnosisResult;
  onRestart: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ result, onRestart }) => {
  const getScoreColor = (prob: number) => {
    if (prob > 80) return 'text-red-600';
    if (prob > 50) return 'text-orange-500';
    return 'text-green-600';
  };

  const getEmoji = (prob: number) => {
    if (prob > 80) return '🧘‍♂️';
    if (prob > 50) return '🙂';
    return '😤';
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-2xl mx-auto animate-fade-in-up">
      {/* Header with Probability */}
      <div className="bg-indigo-600 p-8 text-center text-white">
        <h2 className="text-xl font-medium mb-2 opacity-90">당신의 퇴사 확률은?</h2>
        <div className="flex items-center justify-center gap-4">
           <span className="text-6xl font-black">{result.probability}%</span>
           <span className="text-5xl">{getEmoji(result.probability)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-8">
        <section className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">"{result.summaryType}"</h3>
          <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full"></div>
        </section>

        <section className="bg-gray-50 rounded-xl p-6 border-l-4 border-indigo-500">
          <h4 className="font-bold text-gray-700 mb-2 flex items-center gap-2">
            <i className="fas fa-magnifying-glass-chart"></i> 해탈 분석
          </h4>
          <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
            {result.detailedAnalysis}
          </p>
        </section>

        <section className="bg-indigo-50 rounded-xl p-6 border-l-4 border-blue-500">
          <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
            <i className="fas fa-lightbulb"></i> 해탈 가이드
          </h4>
          <p className="text-blue-900 italic font-medium">
            "{result.haetalGuide}"
          </p>
        </section>

        <div className="pt-4 flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: '해탈 마스터 퇴사 진단 결과',
                  text: `내 퇴사 확률은 ${result.probability}%! 유형: ${result.summaryType}`,
                  url: window.location.href,
                });
              } else {
                alert('공유하기가 지원되지 않는 환경입니다. URL을 복사해주세요!');
              }
            }}
            className="flex-1 bg-indigo-100 text-indigo-700 py-4 rounded-xl font-bold hover:bg-indigo-200 transition-colors flex items-center justify-center gap-2"
          >
            <i className="fas fa-share-nodes"></i> 결과 공유하기
          </button>
          <button 
            onClick={onRestart}
            className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
          >
            <i className="fas fa-rotate-right"></i> 다시 진단하기
          </button>
        </div>
      </div>
      
      <div className="bg-gray-100 p-4 text-center text-xs text-gray-400">
        본 진단은 유머를 위한 것으로, 실제 퇴사 시에는 신중하게 결정하시길 바랍니다.
      </div>
    </div>
  );
};

export default ResultView;
