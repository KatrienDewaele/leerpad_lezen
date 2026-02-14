
import React, { useState, useRef } from 'react';
import { VocabularyItem } from '../types';

interface VocabularyTermProps {
  item: VocabularyItem;
  children: React.ReactNode;
}

const VocabularyTerm: React.FC<VocabularyTermProps> = ({ item, children }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [alignment, setAlignment] = useState<'center' | 'left' | 'right'>('center');
  const termRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    if (termRef.current) {
      const rect = termRef.current.getBoundingClientRect();
      const tooltipWidth = 256; // w-64 in Tailwind is 16rem = 256px
      const viewportWidth = window.innerWidth;
      const padding = 20; // Veiligheidsmarge vanaf de rand van het scherm

      // Bereken of de tooltip gecentreerd buiten het scherm zou vallen
      const halfWidth = tooltipWidth / 2;
      const centerPos = rect.left + rect.width / 2;

      if (centerPos - halfWidth < padding) {
        setAlignment('left');
      } else if (centerPos + halfWidth > viewportWidth - padding) {
        setAlignment('right');
      } else {
        setAlignment('center');
      }
    }
    setIsHovered(true);
  };

  const getTooltipClasses = () => {
    switch (alignment) {
      case 'left':
        return 'left-0 translate-x-0';
      case 'right':
        return 'right-0 translate-x-0';
      default:
        return 'left-1/2 -translate-x-1/2';
    }
  };

  const getArrowClasses = () => {
    switch (alignment) {
      case 'left':
        return 'left-4 translate-x-0';
      case 'right':
        return 'right-4 translate-x-0';
      default:
        return 'left-1/2 -translate-x-1/2';
    }
  };

  return (
    <span 
      ref={termRef}
      className="relative inline-block group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span
        className="bg-[#d4a38d]/40 text-[#8b5e4a] px-1.5 py-0.5 rounded-md font-bold transition-colors cursor-help"
      >
        {children}
      </span>
      
      {isHovered && (
        <div className={`absolute bottom-full mb-2 w-64 z-[60] p-4 bg-[#2d3436] text-white rounded-xl shadow-2xl animate-popIn pointer-events-none ${getTooltipClasses()}`}>
          {/* Tooltip Content */}
          <div className="space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="text-[#e17055] font-black text-xs shrink-0">NL</span>
              <span className="text-sm font-bold">{item.dutch}</span>
            </div>
            
            <div className="flex items-start gap-2 border-t border-slate-600/50 pt-2">
              <span className="text-white font-black text-xs shrink-0 mt-0.5">FR</span>
              <span className="text-xs leading-relaxed font-medium text-slate-200">
                {item.definition}
              </span>
            </div>
          </div>

          {/* Arrow */}
          <div className={`absolute top-full border-[8px] border-transparent border-t-[#2d3436] ${getArrowClasses()}`} />
        </div>
      )}
    </span>
  );
};

export default VocabularyTerm;
