import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Cpu, Terminal, ArrowRight, Layers } from 'lucide-react';
import { TESTING_PIPELINE_STEPS } from '../data/mockData';

export default function TestingPipeline({ reducedMotion = false }) {
  const [activeStep, setActiveStep] = useState(0);

  // Animate stepper in sequence automatically on interval or manual click
  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % TESTING_PIPELINE_STEPS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  return (
    <section id="testing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold tracking-wide uppercase mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          Verification Pipeline
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Robust Testing Pipeline
        </h2>
        {/* Caption from spec: "Each phase gates the next." */}
        <p className="mt-2 text-sm font-semibold text-indigo-600 uppercase tracking-wider font-mono-code">
          Each phase gates the next.
        </p>
        <p className="mt-2 text-base text-slate-600">
          Automated multi-stage gating ensures zero regression, high AST fidelity, and 100% detection on benchmark device bypass test suites.
        </p>
      </div>

      {/* 4-Step Horizontal Stepper that Animates in Sequence */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
        {/* Progress Bar Connection Line */}
        <div className="relative mb-8 hidden md:block">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 rounded-full" />
          <motion.div 
            className="absolute top-1/2 left-0 h-1 bg-indigo-600 -translate-y-1/2 rounded-full transition-all duration-500"
            style={{ width: `${(activeStep / (TESTING_PIPELINE_STEPS.length - 1)) * 100}%` }}
          />
        </div>

        {/* Stepper Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6">
          {TESTING_PIPELINE_STEPS.map((step, idx) => {
            const isCurrent = activeStep === idx;
            const isCompleted = activeStep > idx;

            return (
              <div
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 relative ${
                  isCurrent 
                    ? 'bg-indigo-50/50 border-indigo-400 shadow-md ring-2 ring-indigo-500/20' 
                    : isCompleted
                    ? 'bg-white border-emerald-200'
                    : 'bg-slate-50/60 border-slate-200 opacity-70'
                }`}
              >
                {/* Step indicator header */}
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                    isCurrent
                      ? 'bg-indigo-600 text-white'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : `0${step.step}`}
                  </div>
                  <span className="text-[11px] font-mono-code text-slate-500 font-semibold">
                    {step.duration}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900 mb-1">
                  {step.title}
                </h4>

                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  {step.desc}
                </p>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-medium">Outcome:</span>
                  <span className="font-semibold text-emerald-700">
                    {step.status}
                  </span>
                </div>
                <div className="mt-1 text-[10.5px] font-mono-code text-slate-500 truncate">
                  {step.metrics}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
