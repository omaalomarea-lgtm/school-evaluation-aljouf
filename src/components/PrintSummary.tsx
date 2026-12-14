import React from 'react';
import { CLOSING_INFO, HERO_INFO, SLIDES } from '../data/presentationData';
import { MinistryLogo } from './MinistryLogo';

export const PrintSummary: React.FC = () => {
  const domainSlides = SLIDES.filter((s) => s.type === 'domain');
  const goldenSlide = SLIDES.find((s) => s.type === 'golden');

  return (
    <div className="hidden print-only p-4 text-slate-900 bg-white" dir="rtl">
      {/* Header */}
      <div className="border-b-2 border-[#046A38] pb-4 mb-6">
        <div className="flex items-center justify-between gap-4 mb-2">
          <p className="text-xs text-[#046A38] font-bold">
            {HERO_INFO.badges.join(' | ')}
          </p>
          <MinistryLogo size="sm" />
        </div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded bg-amber-100 text-[#B45309] text-xs font-bold mb-2">
              {HERO_INFO.programTag}
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900">{HERO_INFO.title}</h1>
            <p className="text-sm text-slate-600 mt-1">{HERO_INFO.subtitle}</p>
          </div>
          <div className="text-left text-xs text-slate-700 shrink-0">
            <p className="font-bold">{HERO_INFO.speakerName}</p>
            <p>{HERO_INFO.speakerRole}</p>
            <p className="mt-1 text-slate-500">{HERO_INFO.dateAndDuration}</p>
          </div>
        </div>
      </div>

      {/* Domain Slides & All 19 Questions + Insights */}
      <div className="space-y-6">
        {domainSlides.map((slide) => (
          <section key={slide.id} className="print-break-inside-avoid">
            <div className="bg-emerald-50 border-r-4 border-[#046A38] px-3 py-2 mb-3">
              <h2 className="text-base font-extrabold text-[#046A38]">{slide.title}</h2>
              {slide.subtitle && (
                <p className="text-xs text-slate-600">{slide.subtitle}</p>
              )}
            </div>
            <div className="space-y-2.5">
              {slide.questions?.map((q, idx) => (
                <div
                  key={q.id}
                  className="border border-slate-200 rounded-lg p-2.5 print-break-inside-avoid"
                >
                  <p className="text-sm font-bold text-slate-900">
                    {idx + 1}. {q.question}
                  </p>
                  <p className="text-xs text-[#B45309] mt-1 font-medium">
                    <span className="font-bold">إضاءة ميدانية: </span>
                    {q.insight}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* 4 Golden Keys */}
      {goldenSlide?.goldenKeys && (
        <section className="mt-6 print-break-inside-avoid">
          <div className="bg-amber-50 border-r-4 border-[#D97706] px-3 py-2 mb-3">
            <h2 className="text-base font-extrabold text-[#B45309]">
              {goldenSlide.title}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {goldenSlide.goldenKeys.map((k) => (
              <div key={k.id} className="border border-amber-200 rounded-lg p-2.5">
                <p className="text-sm font-bold text-slate-900">
                  {k.id}. {k.title}
                </p>
                <p className="text-xs text-slate-700 mt-1">{k.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Closing */}
      <div className="mt-6 pt-4 border-t border-slate-300 text-center print-break-inside-avoid">
        <h3 className="text-base font-bold text-[#046A38]">{CLOSING_INFO.title}</h3>
        <p className="text-xs text-slate-700 mt-1">{CLOSING_INFO.message}</p>
        <p className="text-xs text-slate-600 mt-0.5">{CLOSING_INFO.subMessage}</p>
        <p className="text-xs font-bold text-slate-900 mt-2">
          {CLOSING_INFO.signatureName} — {CLOSING_INFO.signatureOrg}
        </p>
      </div>
    </div>
  );
};
