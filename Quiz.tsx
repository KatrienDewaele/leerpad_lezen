
import React, { useState } from 'react';
import { Question } from '../types';

interface QuizProps {
  questions: Question[];
  onComplete: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");

  const question = questions[currentIdx];

  const handleCheck = () => {
    if (selectedIdx === null) return;
    
    setIsAnswered(true);
    if (selectedIdx === question.correctIndex) {
      setIsCorrect(true);
      setFeedbackText(question.feedback.correct);
    } else {
      setIsCorrect(false);
      // Use the index directly. Since we're in the 'else', it will be the targeted feedback.
      setFeedbackText(question.feedback.incorrectByOption[selectedIdx]);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedIdx(null);
      setIsAnswered(false);
      setIsCorrect(false);
      setShowHint(false);
      setFeedbackText("");
    } else {
      onComplete();
    }
  };

  const handleSelect = (idx: number) => {
    if (isCorrect) return; // Once correct, user is locked into this question state until next
    setSelectedIdx(idx);
    setIsAnswered(false); // Hide the feedback box when changing the selection
    setFeedbackText("");
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mt-10 border-l-8 border-blue-500 animate-fadeIn relative overflow-hidden">
      <div className="mb-6 flex justify-between items-center">
        <span className="text-xs font-black uppercase tracking-widest text-blue-500 px-3 py-1 bg-blue-50 rounded-full">
          Quiz • Question {currentIdx + 1} sur {questions.length}
        </span>
      </div>

      <h3 className="text-xl font-black text-slate-800 mb-8 leading-tight">
        {question.text}
      </h3>

      <div className="space-y-4 mb-10">
        {question.options.map((option, idx) => {
          const isSelected = selectedIdx === idx;
          
          let borderClass = 'border-slate-100 hover:border-blue-200 hover:bg-slate-50';
          let bgClass = 'bg-white';
          let textClass = 'text-slate-700';
          let iconBg = 'bg-slate-100 text-slate-400';

          if (isSelected) {
            // Only show result colors if the user has actually submitted/checked the answer
            if (isAnswered) {
              if (isCorrect) {
                borderClass = 'border-emerald-500 bg-emerald-50';
                textClass = 'text-emerald-900 font-bold';
                iconBg = 'bg-emerald-500 text-white';
              } else {
                borderClass = 'border-red-500 bg-red-50';
                textClass = 'text-red-900 font-bold';
                iconBg = 'bg-red-500 text-white';
              }
            } else {
              // Just the blue "selected" state, no correctness revealed yet
              borderClass = 'border-blue-500 bg-blue-50 ring-2 ring-blue-100';
              textClass = 'text-blue-900 font-bold';
              iconBg = 'bg-blue-600 text-white';
            }
          }

          return (
            <button
              key={idx}
              disabled={isCorrect} // Can't click anymore once the right answer is locked
              onClick={() => handleSelect(idx)}
              className={`group w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 transform active:scale-[0.98] ${borderClass} ${bgClass}`}
            >
              <div className="flex items-center gap-4">
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black transition-colors ${iconBg}`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className={`text-base ${textClass}`}>{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {/* Only show feedback if a selection was checked */}
        {isAnswered && (
          <div className={`p-5 rounded-2xl mb-6 border animate-slideIn flex items-start gap-4 ${isCorrect ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-red-100 text-red-800 border-red-200 animate-shake'}`}>
            <div className={`p-2 rounded-full ${isCorrect ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
              {isCorrect ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
              )}
            </div>
            <div>
              <p className="font-black text-lg mb-1">{isCorrect ? 'Excellent !' : 'Oups...'}</p>
              <p className="font-medium leading-relaxed">{feedbackText}</p>
              {!isCorrect && <p className="mt-2 text-sm font-black underline uppercase tracking-tighter">Réessayez. Choisissez une autre réponse.</p>}
            </div>
          </div>
        )}

        {isCorrect ? (
          <button
            onClick={handleNext}
            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xl hover:bg-slate-800 transition-all shadow-xl hover:shadow-slate-200 transform active:scale-95"
          >
            {currentIdx === questions.length - 1 ? 'Terminer cette étape' : 'Question suivante'}
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              disabled={selectedIdx === null || isAnswered}
              onClick={handleCheck}
              className={`flex-1 py-5 rounded-2xl font-black text-xl transition-all ${selectedIdx === null || isAnswered ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl hover:shadow-blue-200 active:scale-95'}`}
            >
              Vérifier la réponse
            </button>
            {!showHint && !isCorrect && (
              <button
                onClick={() => setShowHint(true)}
                className="px-6 py-5 border-2 border-slate-200 rounded-2xl text-slate-500 hover:bg-slate-50 font-black transition-colors"
                title="Besoin d'aide ?"
              >
                Indice ?
              </button>
            )}
          </div>
        )}
      </div>

      {showHint && !isCorrect && (
        <div className="mt-6 p-5 bg-amber-50 text-amber-800 rounded-2xl text-sm border border-amber-200 animate-slideIn flex gap-3 items-start">
          <div className="p-2 bg-amber-200 rounded-lg text-amber-700">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
          </div>
          <div>
            <div className="font-black uppercase tracking-widest text-[10px] mb-1">Indice pour vous aider</div>
            <p className="font-medium leading-relaxed">{question.hint}</p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slideIn { animation: slideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
};

export default Quiz;
