
import React from 'react';
import { StepData } from '../types';

interface ProgressBarProps {
  steps: StepData[];
  currentStepIndex: number;
  completedSteps: number[];
  onStepClick: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  steps, 
  currentStepIndex, 
  completedSteps, 
  onStepClick,
  onPrev,
  onNext,
  canPrev,
  canNext
}) => {
  const progress = ((completedSteps.length) / steps.length) * 100;

  return (
    <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b px-4 py-3 sm:py-4">
      <div className="max-w-5xl mx-auto">
        {/* Navigation & Counter Row */}
        <div className="flex items-center justify-between mb-4 px-2">
          <button 
            disabled={!canPrev}
            onClick={onPrev}
            className={`flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-xl font-black text-sm transition-all ${!canPrev ? 'text-slate-300' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" /></svg>
            <span className="hidden sm:inline">Précédent</span>
          </button>

          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">PROGRESSION</span>
            <span className="text-base sm:text-lg font-black text-blue-600 leading-none">
              {currentStepIndex + 1} / {steps.length}
            </span>
          </div>

          <button 
            disabled={currentStepIndex === steps.length - 1}
            onClick={onNext}
            className={`flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-xl font-black text-sm transition-all ${currentStepIndex === steps.length - 1 ? 'text-slate-200' : 'text-blue-600 hover:bg-blue-50'}`}
          >
            <span className="hidden sm:inline">Suivant</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-between gap-1 sm:gap-2 mb-4">
          {steps.map((step, idx) => {
            const isCompleted = completedSteps.includes(idx);
            const isActive = currentStepIndex === idx;
            // Free navigation enabled: canNavigate is always true
            const canNavigate = true;
            
            return (
              <div key={step.id} className="flex-1 flex flex-col items-center group">
                <button
                  disabled={!canNavigate}
                  onClick={() => onStepClick(idx)}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-black transition-all border-2 sm:border-4 relative
                    ${isActive ? 'bg-blue-600 text-white border-blue-200 scale-110 shadow-lg' : 
                      isCompleted ? 'bg-emerald-500 text-white border-emerald-100 cursor-pointer hover:bg-emerald-600' : 
                      'bg-slate-100 text-slate-400 border-slate-200 cursor-pointer hover:bg-slate-200'}`}
                  title={step.title}
                >
                  {isCompleted && !isActive ? (
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  ) : step.id}
                  
                  {/* Tooltip for desktop */}
                  <div className="absolute top-full mt-2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-50">
                    {step.title}
                  </div>
                </button>
                <span className={`text-[9px] sm:text-[10px] mt-1 font-bold truncate max-w-full hidden md:block ${isActive ? 'text-blue-600' : isCompleted ? 'text-emerald-600' : 'text-slate-400'}`}>
                   {step.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Linear Progress bar */}
        <div className="relative w-full bg-slate-100 h-1.5 sm:h-2 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 bg-gradient-to-r from-blue-500 to-indigo-600 h-full transition-all duration-700 ease-in-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-500 tracking-tight uppercase">
          <div className="flex items-center gap-1.5 truncate mr-2">
            <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded text-[9px]">ACTUEL</span>
            <span className="text-slate-900 truncate">{steps[currentStepIndex].title}</span>
          </div>
          <div className="whitespace-nowrap">{Math.round(progress)}% TERMINÉ</div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
