
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, Question, DiagnosisResult } from './types';
import { QUESTIONS, ANALYZING_MESSAGES } from './constants';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import ResultView from './components/ResultView';
import { getAIAnalysis } from './services/gemini';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.HOME);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);

  // Auto-cycle analyzing messages
  useEffect(() => {
    let interval: any;
    if (state === AppState.ANALYZING) {
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % ANALYZING_MESSAGES.length);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [state]);

  const startDiagnosis = () => {
    setState(AppState.DIAGNOSING);
    setCurrentQuestionIdx(0);
    setAnswers([]);
  };

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (currentQuestionIdx < QUESTIONS.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      processResult(newAnswers);
    }
  };

  const processResult = async (finalAnswers: number[]) => {
    setState(AppState.ANALYZING);
    const totalScore = finalAnswers.reduce((acc, cur) => acc + cur, 0);
    
    // Call Gemini API for witty analysis
    const aiResult = await getAIAnalysis(totalScore);
    setResult(aiResult);
    setState(AppState.RESULT);
  };

  const restart = () => {
    setState(AppState.HOME);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col items-center py-10 px-4 md:px-0">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-indigo-900 mb-2 tracking-tight">
          🧘‍♂️ 해탈 마스터
        </h1>
        <p className="text-indigo-600 font-medium tracking-wide">
          역설적 퇴사 확률 분석 서비스
        </p>
      </header>

      <main className="w-full max-w-3xl">
        {state === AppState.HOME && (
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center animate-fade-in">
            <div className="mb-8 relative inline-block">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800" 
                alt="meditation" 
                className="rounded-2xl shadow-lg border-4 border-indigo-100 max-w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-4 -right-4 bg-indigo-600 text-white p-4 rounded-full shadow-lg">
                <i className="fas fa-quote-right text-xl"></i>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              "화내는 자보다 웃는 자를 더 경계하라"
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed max-w-md mx-auto">
              직장 생활의 고통을 넘어 이미 '해탈'의 경지에 도달하셨나요? 
              당신의 자애로운 미소 뒤에 숨겨진 퇴사 본능을 꿰뚫어 드립니다.
            </p>
            <button 
              onClick={startDiagnosis}
              className="w-full md:w-auto px-12 py-4 bg-indigo-600 text-white text-lg font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 mx-auto"
            >
              내 퇴사 확률 진단하기 <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        )}

        {state === AppState.DIAGNOSING && (
          <div className="max-w-2xl mx-auto">
            <ProgressBar current={currentQuestionIdx + 1} total={QUESTIONS.length} />
            <QuestionCard 
              question={QUESTIONS[currentQuestionIdx]} 
              onAnswer={handleAnswer} 
            />
          </div>
        )}

        {state === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="relative mb-8">
              <div className="w-24 h-24 border-8 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fas fa-brain text-indigo-600 text-2xl"></i>
              </div>
            </div>
            <p className="text-xl font-bold text-indigo-900 mb-2">
              해탈 마스터가 영혼을 스캔 중입니다...
            </p>
            <p className="text-gray-500 italic">
              {ANALYZING_MESSAGES[loadingMsgIdx]}
            </p>
          </div>
        )}

        {state === AppState.RESULT && result && (
          <ResultView result={result} onRestart={restart} />
        )}
      </main>

      <footer className="mt-20 pb-10 text-center text-gray-400 text-sm">
        <p>© 2026 SG Haetal Master. Created By VT.</p>
      </footer>

      {/* Tailwind animation extensions */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
