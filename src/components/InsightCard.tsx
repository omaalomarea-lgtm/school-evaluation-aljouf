import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronDown, Eye } from 'lucide-react';
import { QuestionItem } from '../types';

interface InsightCardProps {
  item: QuestionItem;
  localIndex: number;
  isExpanded: boolean;
  onToggle: () => void;
  spotlightActive: boolean;
  isFocused: boolean;
  onFocusSelect: () => void;
  darkMode: boolean;
  compact?: boolean;
  horizontal?: boolean;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  item,
  localIndex,
  isExpanded,
  onToggle,
  spotlightActive,
  isFocused,
  onFocusSelect,
  darkMode,
  compact = false,
  horizontal = false,
}) => {
  const numStr = String(localIndex + 1).padStart(2, '0');
  const isDimmed = spotlightActive && !isFocused;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (spotlightActive) {
      onFocusSelect();
      if (!isExpanded) {
        onToggle();
      }
    } else {
      onToggle();
    }
  };

  return (
    <motion.div
      layout
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      aria-expanded={isExpanded}
      className={[
        'group relative cursor-pointer select-none rounded-2xl border transition-all duration-300 text-right flex flex-col justify-between',
        compact ? 'p-3.5 md:p-4' : 'p-4 md:p-5',
        isDimmed ? 'opacity-25 scale-[0.98] blur-[0.5px]' : 'opacity-100',
        spotlightActive && isFocused
          ? 'z-30 ring-2 ring-[#D97706] shadow-2xl scale-[1.01]'
          : 'hover:-translate-y-0.5 hover:shadow-lg',
        darkMode
          ? isExpanded
            ? 'bg-[#0A2E24]/95 border-[#D97706]/60 shadow-lg shadow-black/30'
            : 'bg-[#092920]/80 border-emerald-800/60 hover:border-emerald-600/70'
          : isExpanded
            ? 'bg-white/95 border-[#D97706]/60 shadow-lg shadow-amber-900/5'
            : 'bg-white/85 backdrop-blur-md border-emerald-900/10 hover:border-[#046A38]/40 shadow-sm',
      ].join(' ')}
    >
      {/* Top Row: Number Badge + Question + Expand Indicator */}
      <div className={horizontal ? 'flex items-center justify-between gap-4' : 'flex items-start gap-3'}>
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span
            className={[
              'shrink-0 inline-flex items-center justify-center rounded-xl font-display font-bold transition-colors duration-300',
              compact ? 'w-8 h-8 text-sm' : 'w-9 h-9 text-base',
              isExpanded
                ? 'bg-[#D97706] text-white shadow-sm shadow-amber-600/30'
                : darkMode
                  ? 'bg-emerald-900/80 text-emerald-200 border border-emerald-700/50 group-hover:bg-[#046A38] group-hover:text-white'
                  : 'bg-emerald-50 text-[#046A38] border border-emerald-200/80 group-hover:bg-[#046A38] group-hover:text-white',
            ].join(' ')}
          >
            {numStr}
          </span>

          <h3
            className={[
              'font-semibold leading-relaxed transition-colors',
              compact ? 'text-sm md:text-[15px]' : 'text-base md:text-[17px]',
              darkMode ? 'text-slate-100' : 'text-[#0F172A]',
            ].join(' ')}
          >
            {item.question}
          </h3>
        </div>

        <div className="shrink-0 flex items-center gap-1.5 mt-0.5">
          {!isExpanded && (
            <span
              className={[
                'hidden sm:inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full transition-opacity',
                darkMode
                  ? 'bg-amber-500/10 text-amber-300/80 group-hover:text-amber-300'
                  : 'bg-amber-50 text-[#B45309]/80 group-hover:text-[#B45309]',
              ].join(' ')}
            >
              <Eye className="w-3 h-3" />
              <span>الإضاءة</span>
            </span>
          )}
          <span
            className={[
              'inline-flex items-center justify-center w-7 h-7 rounded-full transition-transform duration-300',
              isExpanded
                ? 'rotate-180 bg-amber-500/15 text-[#D97706]'
                : darkMode
                  ? 'text-emerald-400/70 group-hover:text-emerald-300'
                  : 'text-slate-400 group-hover:text-[#046A38]',
            ].join(' ')}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Expandable Field Insight */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: compact ? 10 : 12 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className={[
                'rounded-xl border-r-4 border-[#D97706] px-3.5 py-2.5 flex items-start gap-2.5',
                darkMode
                  ? 'bg-amber-950/35 border border-amber-700/30 border-r-4 border-r-[#D97706]'
                  : 'bg-gradient-to-l from-amber-50/90 to-orange-50/40 border border-amber-200/60 border-r-4 border-r-[#D97706]',
              ].join(' ')}
            >
              <Sparkles className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
              <div className="min-w-0">
                <span
                  className={[
                    'block text-[11px] font-bold tracking-wide mb-0.5',
                    darkMode ? 'text-amber-400' : 'text-[#B45309]',
                  ].join(' ')}
                >
                  إضاءة ميدانية
                </span>
                <p
                  className={[
                    'leading-relaxed font-medium',
                    compact ? 'text-xs md:text-[13.5px]' : 'text-sm md:text-[15px]',
                    darkMode ? 'text-amber-100/95' : 'text-[#334155]',
                  ].join(' ')}
                >
                  {item.insight}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
