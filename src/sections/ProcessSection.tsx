import { useState } from 'react';
import { PROCESS_STEPS } from '../data/content';
import { scrollStore } from '../lib/scrollStore';

interface ProcessSectionProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export function ProcessSection({ reducedMotion: _rm, isMobile: _im }: ProcessSectionProps) {
  const [activeStep, setActiveStep] = useState(0);

  const selectStep = (idx: number) => {
    setActiveStep(idx);
    scrollStore.activeProcessStep = idx;
  };

  return (
    <section
      id="process"
      className="relative bg-[#000000] text-[#F5F5F7] py-16 sm:py-24 lg:py-28"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9 sm:mb-12">
          <div>
            <p className="apple-eyebrow text-[#8E8E93] mb-2">Process</p>
            <h2 className="apple-section-title apple-titanium-text">Five steps to ship.</h2>
          </div>
          <p className="text-sm sm:text-base text-[#8E8E93]">
            Enquiry to commercial handover.
          </p>
        </div>

        {/* 5 Apple Hardware-Finish Interactive Step Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 items-stretch">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeStep;
            const isLastOddTablet = idx === PROCESS_STEPS.length - 1;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => selectStep(idx)}
                className={`text-left rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-8 h-full transition-all duration-300 ${
                  isLastOddTablet ? 'sm:col-span-2 lg:col-span-1' : ''
                } ${
                  isActive
                    ? 'bg-gradient-to-b from-white to-[#ECECEF] text-[#1D1D1F] shadow-[0_18px_40px_rgba(255,255,255,0.12)]'
                    : 'apple-pro-tile text-[#F5F5F7]'
                }`}
              >
                <span
                  className={`font-display text-3xl sm:text-4xl font-semibold tabular-nums tracking-[-0.04em] ${
                    isActive ? 'text-[#0071E3]' : 'apple-titanium-text opacity-55'
                  }`}
                >
                  {step.number}
                </span>

                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold tracking-[-0.02em] leading-snug">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isActive ? 'text-[#1D1D1F]/70' : 'text-[#8E8E93]'
                    }`}
                  >
                    {step.deliverable}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
