import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Focus,
  ListOrdered,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Sun,
  Timer,
  X,
} from 'lucide-react';
import { SlideData } from '../types';

interface SpeakerControlsProps {
  slides: SlideData[];
  currentSlideIndex: number;
  onGoToSlide: (index: number) => void;
  onNext: () => void;
  onPrev: () => void;
  timerSeconds: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  spotlightActive: boolean;
  onToggleSpotlight: () => void;
  drawerOpen: boolean;
  onSetDrawerOpen: (open: boolean) => void;
  controlsVisible: boolean;
  onPrintPdf: () => void;
}

export const SpeakerControls: React.FC<SpeakerControlsProps> = ({
  slides,
  currentSlideIndex,
  onGoToSlide,
  onNext,
  onPrev,
  timerSeconds,
  timerRunning,
  onToggleTimer,
  onResetTimer,
  darkMode,
  onToggleDarkMode,
  isFullscreen,
  onToggleFullscreen,
  spotlightActive,
  onToggleSpotlight,
  drawerOpen,
  onSetDrawerOpen,
  controlsVisible,
  onPrintPdf,
}) => {
  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const isWarning = timerSeconds > 0 && timerSeconds <= 120;
  const isExpired = timerSeconds === 0;

  const progressPercent = ((currentSlideIndex + 1) / slides.length) * 100;
  const currentSlide = slides[currentSlideIndex];
  const canSpotlight = currentSlide.type === 'domain';

  return (
    <>
      {/* Top Thin Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-40 bg-black/5 dark:bg-white/10 no-print">
        <div
          className="h-full bg-gradient-to-l from-[#046A38] via-[#065F46] to-[#D97706] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Bottom Floating Speaker Control Bar */}
      <div
        className={[
          'fixed bottom-3 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 no-print',
          controlsVisible || drawerOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-25 hover:opacity-100 translate-y-1',
        ].join(' ')}
      >
        <div
          className={[
            'flex items-center gap-1.5 sm:gap-2.5 px-3 py-2 rounded-2xl border backdrop-blur-xl shadow-xl',
            darkMode
              ? 'bg-[#041611]/90 border-emerald-700/60 text-slate-100'
              : 'bg-white/90 border-emerald-900/15 text-[#0F172A]',
          ].join(' ')}
        >
          {/* 10-Minute Speaker Timer */}
          <div
            className={[
              'flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs sm:text-sm font-bold tabular-nums transition-colors',
              isExpired
                ? 'bg-red-600 text-white border-red-500 animate-pulse'
                : isWarning
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/50'
                  : darkMode
                    ? 'bg-emerald-950/80 text-emerald-200 border-emerald-800/60'
                    : 'bg-emerald-50 text-[#046A38] border-emerald-200',
            ].join(' ')}
            title="مؤقت العرض (10 دقائق)"
          >
            <Timer className="w-3.5 h-3.5 shrink-0" />
            <span>{formattedTime}</span>
            <button
              onClick={onToggleTimer}
              className="p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
              title={timerRunning ? 'إيقاف مؤقت' : 'تشغيل المؤقت'}
              aria-label={timerRunning ? 'إيقاف مؤقت' : 'تشغيل المؤقت'}
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onResetTimer}
              className="p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
              title="إعادة ضبط المؤقت"
              aria-label="إعادة ضبط المؤقت"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-5 w-px bg-current opacity-15" />

          {/* Navigation: Prev / Slide Counter / Next (RTL: Right = Prev, Left = Next) */}
          <div className="flex items-center gap-1">
            <button
              onClick={onPrev}
              disabled={currentSlideIndex === 0}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl flex items-center gap-1 text-xs sm:text-sm font-semibold disabled:opacity-30 hover:bg-emerald-500/10 cursor-pointer disabled:cursor-not-allowed transition-colors"
              title="الشريحة السابقة (سهم يمين)"
            >
              <ChevronRight className="w-4 h-4" />
              <span className="hidden md:inline">السابق</span>
            </button>

            <button
              onClick={() => onSetDrawerOpen(!drawerOpen)}
              className={[
                'px-2.5 py-1 rounded-xl text-xs sm:text-sm font-bold tabular-nums cursor-pointer transition-colors',
                darkMode ? 'hover:bg-emerald-900/70' : 'hover:bg-emerald-50',
              ].join(' ')}
              title="فهرس الشرائح"
            >
              {currentSlideIndex + 1} / {slides.length}
            </button>

            <button
              onClick={onNext}
              disabled={currentSlideIndex === slides.length - 1}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl flex items-center gap-1 text-xs sm:text-sm font-semibold disabled:opacity-30 hover:bg-emerald-500/10 cursor-pointer disabled:cursor-not-allowed transition-colors"
              title="الشريحة التالية (سهم يسار)"
            >
              <span className="hidden md:inline">التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="h-5 w-px bg-current opacity-15" />

          {/* Action Toggles */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => onSetDrawerOpen(!drawerOpen)}
              className={[
                'p-1.5 rounded-xl cursor-pointer transition-colors',
                drawerOpen
                  ? 'bg-[#046A38] text-white'
                  : 'hover:bg-emerald-500/10',
              ].join(' ')}
              title="فهرس الشرائح وتصدير PDF"
              aria-label="فهرس الشرائح"
            >
              <ListOrdered className="w-4 h-4" />
            </button>

            {canSpotlight && (
              <button
                onClick={onToggleSpotlight}
                className={[
                  'p-1.5 rounded-xl cursor-pointer transition-colors',
                  spotlightActive
                    ? 'bg-[#D97706] text-white shadow-sm'
                    : 'hover:bg-amber-500/10',
                ].join(' ')}
                title="وضع التركيز على البطاقة (Spotlight)"
                aria-label="وضع التركيز"
              >
                <Focus className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onToggleDarkMode}
              className="p-1.5 rounded-xl hover:bg-emerald-500/10 cursor-pointer transition-colors"
              title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
              aria-label={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={onToggleFullscreen}
              className="p-1.5 rounded-xl hover:bg-emerald-500/10 cursor-pointer transition-colors"
              title={isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}
              aria-label={isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Slide Index Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onSetDrawerOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 no-print"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={[
                'fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] z-50 border-l p-5 flex flex-col justify-between shadow-2xl no-print',
                darkMode
                  ? 'bg-[#041611] border-emerald-800/70 text-slate-100'
                  : 'bg-white border-emerald-900/10 text-[#0F172A]',
              ].join(' ')}
            >
              <div className="flex flex-col min-h-0 flex-1">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-current/10">
                  <div>
                    <h3 className="font-display font-bold text-lg">فهرس العرض التقديمي</h3>
                    <p className="text-xs opacity-70">8 شرائح – 19 محور تساؤل</p>
                  </div>
                  <button
                    onClick={() => onSetDrawerOpen(false)}
                    className="p-1.5 rounded-xl hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                    aria-label="إغلاق الفهرس"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto slide-scroll space-y-2 pl-1">
                  {slides.map((s, idx) => {
                    const active = idx === currentSlideIndex;
                    return (
                      <button
                        key={s.id}
                        onClick={() => {
                          onGoToSlide(idx);
                          onSetDrawerOpen(false);
                        }}
                        className={[
                          'w-full text-right p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3',
                          active
                            ? 'bg-[#046A38] text-white border-[#046A38] shadow-md'
                            : darkMode
                              ? 'bg-[#092920]/70 border-emerald-800/50 hover:border-emerald-600'
                              : 'bg-slate-50 border-slate-200/80 hover:border-[#046A38]/40',
                        ].join(' ')}
                      >
                        <span
                          className={[
                            'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0',
                            active
                              ? 'bg-white/20 text-white'
                              : 'bg-[#D97706]/15 text-[#D97706]',
                          ].join(' ')}
                        >
                          {s.id}
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold text-sm truncate">{s.navTitle}</div>
                          <div
                            className={[
                              'text-xs truncate',
                              active ? 'text-emerald-100' : 'opacity-70',
                            ].join(' ')}
                          >
                            {s.navSubtitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Print / Export PDF Button */}
              <div className="pt-4 mt-4 border-t border-current/10">
                <button
                  onClick={() => {
                    onSetDrawerOpen(false);
                    setTimeout(() => onPrintPdf(), 150);
                  }}
                  className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-l from-[#D97706] to-[#B45309] hover:opacity-95 text-white font-bold text-sm shadow-md transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>تصدير / طباعة ملخص العرض PDF</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
