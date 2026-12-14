import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SLIDES } from './data/presentationData';
import { SlideRenderer } from './components/SlideRenderer';
import { SpeakerControls } from './components/SpeakerControls';
import { PrintSummary } from './components/PrintSummary';
import { MinistryLogo } from './components/MinistryLogo';

const INITIAL_TIMER_SECONDS = 10 * 60; // 10:00 minutes

export function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward (next), -1 = backward (prev)
  const [darkMode, setDarkMode] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<number>>(() => new Set());
  const [spotlightActive, setSpotlightActive] = useState(false);
  const [focusedCardId, setFocusedCardId] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 10-Minute Speaker Timer
  const [timerSeconds, setTimerSeconds] = useState(INITIAL_TIMER_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  // Auto-hide controls gently when idle
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimerRef = useRef<number | null>(null);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, 3200);
  }, []);

  useEffect(() => {
    revealControls();
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [revealControls]);

  // Countdown interval
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const goToSlide = useCallback(
    (index: number) => {
      if (index < 0 || index >= SLIDES.length || index === currentSlideIndex) return;
      setDirection(index > currentSlideIndex ? 1 : -1);
      setCurrentSlideIndex(index);
      setSpotlightActive(false);
      setFocusedCardId(null);
      revealControls();
    },
    [currentSlideIndex, revealControls]
  );

  const goNext = useCallback(() => {
    if (currentSlideIndex < SLIDES.length - 1) {
      goToSlide(currentSlideIndex + 1);
    }
  }, [currentSlideIndex, goToSlide]);

  const goPrev = useCallback(() => {
    if (currentSlideIndex > 0) {
      goToSlide(currentSlideIndex - 1);
    }
  }, [currentSlideIndex, goToSlide]);

  // Keyboard navigation (RTL: ArrowLeft = Next, ArrowRight = Prev)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        if (drawerOpen) setDrawerOpen(false);
        if (spotlightActive) {
          setSpotlightActive(false);
          setFocusedCardId(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, drawerOpen, spotlightActive]);

  // Fullscreen sync
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by browser policy
    }
  };

  const toggleQuestion = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllInSlide = (questionIds: number[]) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      const allOpen = questionIds.every((id) => next.has(id));
      if (allOpen) {
        questionIds.forEach((id) => next.delete(id));
      } else {
        questionIds.forEach((id) => next.add(id));
      }
      return next;
    });
  };

  const toggleSpotlight = () => {
    setSpotlightActive((prev) => {
      const next = !prev;
      if (!next) {
        setFocusedCardId(null);
      } else {
        const currentQuestions = SLIDES[currentSlideIndex].questions;
        if (currentQuestions && currentQuestions.length > 0 && focusedCardId === null) {
          setFocusedCardId(currentQuestions[0].id);
        }
      }
      return next;
    });
  };

  const currentSlide = SLIDES[currentSlideIndex];

  return (
    <>
      {/* Interactive Presentation Viewport (100vw x 100vh, no page scroll) */}
      <div
        onMouseMove={revealControls}
        className={[
          'relative w-screen h-screen overflow-hidden flex flex-col transition-colors duration-300 no-print',
          darkMode ? 'dark bg-pattern-dark text-slate-100' : 'bg-pattern-light text-[#0F172A]',
        ].join(' ')}
      >
        {/* Subtle Top Context Header on Non-Hero Slides */}
        {currentSlide.type !== 'hero' && (
          <header
            className={[
              'shrink-0 px-6 md:px-10 pt-3 pb-1 flex items-center justify-between text-xs font-medium transition-opacity duration-300',
              spotlightActive && focusedCardId !== null ? 'opacity-25' : 'opacity-90',
            ].join(' ')}
          >
            <div className="flex items-center gap-3">
              <MinistryLogo darkMode={darkMode} size="sm" />
              <div className="h-5 w-px bg-current opacity-15 hidden sm:block" />
              <span className={darkMode ? 'text-emerald-200 hidden sm:inline' : 'text-[#065F46] hidden sm:inline'}>
                إضاءات حول التقويم المدرسي
              </span>
            </div>
            <span className={darkMode ? 'text-slate-300' : 'text-[#334155]'}>
              أ. رغدة بنت أنور الزارع – الثانوية الخامسة بسكاكا
            </span>
          </header>
        )}

        {/* Spotlight Dim Backdrop */}
        {spotlightActive && (
          <div
            onClick={() => {
              setSpotlightActive(false);
              setFocusedCardId(null);
            }}
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px] z-20 transition-opacity duration-300"
          />
        )}

        {/* Main Slide Stage */}
        <main className="flex-1 min-h-0 w-full relative pb-14 pt-2">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              <SlideRenderer
                slide={currentSlide}
                darkMode={darkMode}
                expandedIds={expandedIds}
                onToggleQuestion={toggleQuestion}
                onToggleAllInSlide={toggleAllInSlide}
                spotlightActive={spotlightActive}
                focusedCardId={focusedCardId}
                onFocusCard={setFocusedCardId}
                onGoToSlide={goToSlide}
              />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Speaker Controls, Timer, Progress Bar & Slide Drawer */}
        <SpeakerControls
          slides={SLIDES}
          currentSlideIndex={currentSlideIndex}
          onGoToSlide={goToSlide}
          onNext={goNext}
          onPrev={goPrev}
          timerSeconds={timerSeconds}
          timerRunning={timerRunning}
          onToggleTimer={() => setTimerRunning((r) => !r)}
          onResetTimer={() => {
            setTimerRunning(false);
            setTimerSeconds(INITIAL_TIMER_SECONDS);
          }}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          spotlightActive={spotlightActive}
          onToggleSpotlight={toggleSpotlight}
          drawerOpen={drawerOpen}
          onSetDrawerOpen={setDrawerOpen}
          controlsVisible={controlsVisible}
          onPrintPdf={() => window.print()}
        />
      </div>

      {/* Printable PDF Handout Summary */}
      <PrintSummary />
    </>
  );
}

export default App;
