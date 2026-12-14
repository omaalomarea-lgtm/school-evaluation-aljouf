import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  EyeOff,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  Triangle,
  UserCheck,
  ArrowLeft,
} from 'lucide-react';
import { SlideData } from '../types';
import { CLOSING_INFO, HERO_INFO } from '../data/presentationData';
import { InsightCard } from './InsightCard';
import { MinistryLogo } from './MinistryLogo';

interface SlideRendererProps {
  slide: SlideData;
  darkMode: boolean;
  expandedIds: Set<number>;
  onToggleQuestion: (id: number) => void;
  onToggleAllInSlide: (questionIds: number[]) => void;
  spotlightActive: boolean;
  focusedCardId: number | null;
  onFocusCard: (id: number | null) => void;
  onGoToSlide: (slideIndex: number) => void;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  darkMode,
  expandedIds,
  onToggleQuestion,
  onToggleAllInSlide,
  spotlightActive,
  focusedCardId,
  onFocusCard,
  onGoToSlide,
}) => {
  // 1. HERO COVER SLIDE
  if (slide.type === 'hero') {
    return (
      <div className="h-full w-full flex flex-col justify-between py-4 md:py-6 px-4 md:px-10 max-w-6xl mx-auto">
        {/* Top Official Logo & Badges */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center gap-3"
        >
          <MinistryLogo darkMode={darkMode} size="lg" />
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {HERO_INFO.badges.map((badge, idx) => (
              <span
                key={idx}
                className={[
                  'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium border backdrop-blur-md',
                  darkMode
                    ? 'bg-emerald-950/70 border-emerald-700/50 text-emerald-200'
                    : 'bg-white/80 border-emerald-900/10 text-[#065F46] shadow-sm',
                ].join(' ')}
              >
                {idx === 0 && <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />}
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Center Hero Content */}
        <div className="flex flex-col items-center text-center my-auto py-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-l from-[#D97706] to-[#B45309] text-white text-xs md:text-sm font-bold shadow-md shadow-amber-700/20 mb-5"
          >
            <Sparkles className="w-4 h-4" />
            <span>{HERO_INFO.programTag}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className={[
              'font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-tight mb-4',
              darkMode ? 'text-white' : 'text-[#0F172A]',
            ].join(' ')}
          >
            {HERO_INFO.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className={[
              'text-lg sm:text-xl md:text-2xl font-medium max-w-3xl leading-relaxed',
              darkMode ? 'text-emerald-200/90' : 'text-[#046A38]',
            ].join(' ')}
          >
            {HERO_INFO.subtitle}
          </motion.p>
        </div>

        {/* Bottom Speaker Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className={[
            'mx-auto w-full max-w-3xl rounded-3xl border p-5 md:p-6 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4',
            darkMode
              ? 'bg-[#092920]/85 border-emerald-700/50 shadow-2xl shadow-black/40'
              : 'bg-white/85 border-emerald-900/10 shadow-xl shadow-emerald-950/5',
          ].join(' ')}
        >
          <div className="flex items-center gap-4 text-right">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#046A38] to-[#065F46] flex items-center justify-center text-white shadow-lg shadow-emerald-900/20 shrink-0">
              <UserCheck className="w-7 h-7" />
            </div>
            <div>
              <h2
                className={[
                  'font-display font-bold text-lg md:text-xl',
                  darkMode ? 'text-white' : 'text-[#0F172A]',
                ].join(' ')}
              >
                {HERO_INFO.speakerName}
              </h2>
              <p
                className={[
                  'text-sm md:text-base font-medium',
                  darkMode ? 'text-emerald-300' : 'text-[#046A38]',
                ].join(' ')}
              >
                {HERO_INFO.speakerRole}
              </p>
              <div
                className={[
                  'flex items-center gap-2 text-xs md:text-sm mt-1',
                  darkMode ? 'text-slate-300' : 'text-[#334155]',
                ].join(' ')}
              >
                <Calendar className="w-3.5 h-3.5 text-[#D97706]" />
                <span>{HERO_INFO.dateAndDuration}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onGoToSlide(1)}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#046A38] hover:bg-[#065F46] text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <span>ابدأ العرض</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    );
  }

  // 2. ROADMAP SLIDE
  if (slide.type === 'roadmap') {
    return (
      <div className="h-full w-full flex flex-col justify-center px-4 md:px-10 max-w-6xl mx-auto">
        <div className="mb-8 text-center max-w-4xl mx-auto">
          <span
            className={[
              'inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs md:text-sm font-bold mb-3',
              darkMode
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                : 'bg-amber-50 text-[#B45309] border border-amber-200',
            ].join(' ')}
          >
            <Compass className="w-4 h-4" />
            <span>خارطة الطريق الميدانية</span>
          </span>

          <h2
            className={[
              'font-display font-extrabold text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight',
              darkMode ? 'text-white' : 'text-[#0F172A]',
            ].join(' ')}
          >
            {slide.title}
          </h2>

          <p
            className={[
              'text-base md:text-xl leading-relaxed font-medium',
              darkMode ? 'text-slate-300' : 'text-[#334155]',
            ].join(' ')}
          >
            {slide.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {slide.roadmapStats?.map((stat, idx) => (
            <motion.button
              key={stat.number}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              onClick={() => onGoToSlide(stat.targetSlide - 1)}
              className={[
                'group cursor-pointer text-right rounded-3xl border p-6 md:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col justify-between',
                darkMode
                  ? 'bg-[#092920]/85 border-emerald-800/70 hover:border-[#D97706]/70'
                  : 'bg-white/90 backdrop-blur-md border-emerald-900/10 hover:border-[#D97706]/60 shadow-md',
              ].join(' ')}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="font-display font-extrabold text-5xl md:text-6xl bg-gradient-to-l from-[#046A38] to-[#D97706] bg-clip-text text-transparent">
                  {stat.number}
                </span>
                <span
                  className={[
                    'w-12 h-12 rounded-2xl flex items-center justify-center transition-colors',
                    darkMode
                      ? 'bg-emerald-900/60 text-emerald-300 group-hover:bg-[#D97706] group-hover:text-white'
                      : 'bg-emerald-50 text-[#046A38] group-hover:bg-[#D97706] group-hover:text-white',
                  ].join(' ')}
                >
                  {idx === 0 && <Layers className="w-6 h-6" />}
                  {idx === 1 && <Target className="w-6 h-6" />}
                  {idx === 2 && <Clock className="w-6 h-6" />}
                </span>
              </div>

              <div>
                <h3
                  className={[
                    'font-display font-bold text-xl md:text-2xl mb-2',
                    darkMode ? 'text-white' : 'text-[#0F172A]',
                  ].join(' ')}
                >
                  {stat.label}
                </h3>
                <span
                  className={[
                    'inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold transition-colors',
                    darkMode
                      ? 'text-amber-400 group-hover:text-amber-300'
                      : 'text-[#B45309] group-hover:text-[#046A38]',
                  ].join(' ')}
                >
                  <span>الانتقال المباشر</span>
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  // 3-6. DOMAIN SLIDES (WITH INTERACTIVE INSIGHT CARDS)
  if (slide.type === 'domain' && slide.questions) {
    const questionIds = slide.questions.map((q) => q.id);
    const expandedCount = questionIds.filter((id) => expandedIds.has(id)).length;
    const allExpanded = expandedCount === questionIds.length;

    const getDomainIcon = () => {
      switch (slide.id) {
        case 3:
          return <Building2 className="w-5 h-5" />;
        case 4:
          return <GraduationCap className="w-5 h-5" />;
        case 5:
          return <BookOpen className="w-5 h-5" />;
        case 6:
          return <ShieldCheck className="w-5 h-5" />;
        default:
          return <Layers className="w-5 h-5" />;
      }
    };

    return (
      <div
        className="h-full w-full flex flex-col px-4 md:px-8 max-w-7xl mx-auto py-2"
        onClick={() => {
          if (spotlightActive) onFocusCard(null);
        }}
      >
        {/* Domain Slide Header */}
        <div
          className={[
            'flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b transition-opacity duration-300',
            spotlightActive && focusedCardId !== null ? 'opacity-30' : 'opacity-100',
            darkMode ? 'border-emerald-800/60' : 'border-emerald-900/10',
          ].join(' ')}
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#046A38] to-[#065F46] text-white flex items-center justify-center shadow-md shrink-0">
              {getDomainIcon()}
            </div>
            <div>
              <h2
                className={[
                  'font-display font-extrabold text-2xl md:text-3xl leading-tight',
                  darkMode ? 'text-white' : 'text-[#0F172A]',
                ].join(' ')}
              >
                {slide.title}
              </h2>
              <p
                className={[
                  'text-sm md:text-base font-medium',
                  darkMode ? 'text-emerald-300/90' : 'text-[#334155]',
                ].join(' ')}
              >
                {slide.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleAllInSlide(questionIds);
            }}
            className={[
              'cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-bold border transition-all shadow-sm',
              allExpanded
                ? 'bg-[#D97706] text-white border-[#D97706] hover:bg-[#B45309]'
                : darkMode
                  ? 'bg-emerald-950/80 text-amber-300 border-amber-500/40 hover:bg-amber-500/20'
                  : 'bg-white text-[#046A38] border-emerald-900/15 hover:border-[#D97706] hover:text-[#B45309]',
            ].join(' ')}
          >
            {allExpanded ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{allExpanded ? 'إخفاء جميع الإضاءات' : 'إظهار جميع الإضاءات'}</span>
            <span
              className={[
                'px-1.5 py-0.5 rounded-md text-[11px]',
                allExpanded
                  ? 'bg-white/20 text-white'
                  : darkMode
                    ? 'bg-emerald-900 text-emerald-200'
                    : 'bg-emerald-50 text-[#046A38]',
              ].join(' ')}
            >
              {expandedCount}/{questionIds.length}
            </span>
          </button>
        </div>

        {/* Questions Grid */}
        <div className="flex-1 min-h-0 overflow-y-auto slide-scroll pb-4 pl-1">
          {slide.gridLayout === 'grid-5' && (
            <div className="grid grid-cols-1 md:grid-cols-6 gap-3.5 md:gap-4 items-start">
              {slide.questions.map((q, idx) => (
                <div
                  key={q.id}
                  className={idx < 3 ? 'md:col-span-2' : 'md:col-span-3'}
                >
                  <InsightCard
                    item={q}
                    localIndex={idx}
                    isExpanded={expandedIds.has(q.id)}
                    onToggle={() => onToggleQuestion(q.id)}
                    spotlightActive={spotlightActive}
                    isFocused={focusedCardId === q.id}
                    onFocusSelect={() => onFocusCard(q.id)}
                    darkMode={darkMode}
                  />
                </div>
              ))}
            </div>
          )}

          {slide.gridLayout === 'grid-3-horizontal' && (
            <div className="flex flex-col gap-4 max-w-5xl mx-auto justify-center h-full">
              {slide.questions.map((q, idx) => (
                <InsightCard
                  key={q.id}
                  item={q}
                  localIndex={idx}
                  isExpanded={expandedIds.has(q.id)}
                  onToggle={() => onToggleQuestion(q.id)}
                  spotlightActive={spotlightActive}
                  isFocused={focusedCardId === q.id}
                  onFocusSelect={() => onFocusCard(q.id)}
                  darkMode={darkMode}
                  horizontal
                />
              ))}
            </div>
          )}

          {slide.gridLayout === 'grid-7' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 md:gap-3.5 items-start">
              {slide.questions.map((q, idx) => (
                <div
                  key={q.id}
                  className={idx < 4 ? 'lg:col-span-3' : 'lg:col-span-4'}
                >
                  <InsightCard
                    item={q}
                    localIndex={idx}
                    isExpanded={expandedIds.has(q.id)}
                    onToggle={() => onToggleQuestion(q.id)}
                    spotlightActive={spotlightActive}
                    isFocused={focusedCardId === q.id}
                    onFocusSelect={() => onFocusCard(q.id)}
                    darkMode={darkMode}
                    compact
                  />
                </div>
              ))}
            </div>
          )}

          {slide.gridLayout === 'grid-2x2' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-start max-w-6xl mx-auto">
              {slide.questions.map((q, idx) => (
                <InsightCard
                  key={q.id}
                  item={q}
                  localIndex={idx}
                  isExpanded={expandedIds.has(q.id)}
                  onToggle={() => onToggleQuestion(q.id)}
                  spotlightActive={spotlightActive}
                  isFocused={focusedCardId === q.id}
                  onFocusSelect={() => onFocusCard(q.id)}
                  darkMode={darkMode}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 7. GOLDEN KEYS SLIDE
  if (slide.type === 'golden') {
    const icons = [
      <Target className="w-6 h-6" key="1" />,
      <Triangle className="w-6 h-6" key="2" />,
      <CheckCircle2 className="w-6 h-6" key="3" />,
      <BarChart3 className="w-6 h-6" key="4" />,
    ];

    return (
      <div className="h-full w-full flex flex-col justify-center px-4 md:px-10 max-w-6xl mx-auto">
        <div className="text-center mb-6 md:mb-8">
          <span
            className={[
              'inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs md:text-sm font-bold mb-3',
              darkMode
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                : 'bg-amber-50 text-[#B45309] border border-amber-200',
            ].join(' ')}
          >
            <Award className="w-4 h-4" />
            <span>إضاءات ذهبية من واقع الميدان</span>
          </span>

          <h2
            className={[
              'font-display font-extrabold text-3xl md:text-4xl lg:text-5xl mb-2',
              darkMode ? 'text-white' : 'text-[#0F172A]',
            ].join(' ')}
          >
            {slide.title}
          </h2>
          <p
            className={[
              'text-sm md:text-lg font-medium',
              darkMode ? 'text-slate-300' : 'text-[#334155]',
            ].join(' ')}
          >
            {slide.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {slide.goldenKeys?.map((keyItem, idx) => (
            <motion.div
              key={keyItem.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.07 }}
              className={[
                'rounded-3xl border p-5 md:p-6 flex items-start gap-4 transition-all hover:shadow-xl',
                darkMode
                  ? 'bg-[#092920]/90 border-amber-500/30 hover:border-[#D97706]'
                  : 'bg-white/90 backdrop-blur-md border-amber-500/25 hover:border-[#D97706] shadow-md',
              ].join(' ')}
            >
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#D97706] to-[#B45309] text-white flex items-center justify-center shrink-0 shadow-md shadow-amber-700/20">
                {icons[idx]}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-extrabold px-2 py-0.5 rounded-md bg-amber-500/15 text-[#D97706]">
                    مفتاح 0{keyItem.id}
                  </span>
                  <h3
                    className={[
                      'font-display font-bold text-xl md:text-2xl',
                      darkMode ? 'text-white' : 'text-[#0F172A]',
                    ].join(' ')}
                  >
                    {keyItem.title}
                  </h3>
                </div>
                <p
                  className={[
                    'text-sm md:text-base leading-relaxed font-medium',
                    darkMode ? 'text-slate-300' : 'text-[#334155]',
                  ].join(' ')}
                >
                  {keyItem.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // 8. CLOSING SLIDE
  return (
    <div className="h-full w-full flex flex-col items-center justify-center text-center px-4 md:px-10 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#046A38] to-[#065F46] text-white flex items-center justify-center shadow-xl shadow-emerald-900/25 mb-6"
      >
        <Award className="w-10 h-10 text-amber-300" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.08 }}
        className={[
          'font-display font-extrabold text-3xl sm:text-4xl md:text-5xl mb-5 leading-tight',
          darkMode ? 'text-white' : 'text-[#0F172A]',
        ].join(' ')}
      >
        {CLOSING_INFO.title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.14 }}
        className="space-y-3 mb-10 max-w-3xl"
      >
        <p
          className={[
            'text-lg sm:text-xl md:text-2xl leading-relaxed font-semibold',
            darkMode ? 'text-emerald-200/95' : 'text-[#046A38]',
          ].join(' ')}
        >
          {CLOSING_INFO.message}
        </p>
        <p
          className={[
            'text-base sm:text-lg md:text-xl leading-relaxed font-medium',
            darkMode ? 'text-slate-300' : 'text-[#334155]',
          ].join(' ')}
        >
          {CLOSING_INFO.subMessage}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        className={[
          'w-full max-w-xl rounded-3xl border p-6 backdrop-blur-xl',
          darkMode
            ? 'bg-[#092920]/85 border-emerald-700/50 shadow-2xl'
            : 'bg-white/90 border-emerald-900/10 shadow-xl',
        ].join(' ')}
      >
        <div className="h-1 w-20 bg-gradient-to-l from-[#046A38] to-[#D97706] rounded-full mx-auto mb-4" />
        <p
          className={[
            'font-display font-bold text-lg md:text-xl mb-1.5',
            darkMode ? 'text-white' : 'text-[#0F172A]',
          ].join(' ')}
        >
          {CLOSING_INFO.signatureName}
        </p>
        <p
          className={[
            'text-sm md:text-base font-medium',
            darkMode ? 'text-amber-300' : 'text-[#046A38]',
          ].join(' ')}
        >
          {CLOSING_INFO.signatureOrg}
        </p>
      </motion.div>
    </div>
  );
};
