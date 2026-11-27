import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, BookOpen, Cpu, Sparkles, Milestone, ArrowUpRight } from 'lucide-react';
import { LIMITATIONS_AND_FUTURE } from '../data/mockData';

export default function Limitations({ reducedMotion = false }) {
  return (
    <section id="limitations" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold tracking-wide uppercase mb-3">
          <Milestone className="w-3.5 h-3.5" />
          Engineering Transparency
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Limitations & Future Work
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-600">
          Honest reflection on edge-case scaling boundaries, specialized hardware rules, and research horizons.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LIMITATIONS_AND_FUTURE.map((item, idx) => {
          const isFuture = item.type === 'future';

          return (
            <motion.div
              key={item.title}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className={`rounded-2xl p-6 sm:p-7 border transition-all ${
                isFuture
                  ? 'bg-gradient-to-br from-indigo-50/70 to-purple-50/70 border-indigo-200/90 shadow-sm'
                  : 'bg-white border-slate-200/90 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                  isFuture
                    ? 'bg-indigo-100/70 text-indigo-800 border-indigo-300'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}>
                  {isFuture ? 'Research Horizon' : 'Current Boundary'}
                </span>
                {isFuture ? (
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-500" />
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {item.desc}
              </p>

              <div className="pt-3 border-t border-slate-200/50 flex items-center justify-between text-xs text-slate-500 font-mono-code">
                <span>Status</span>
                <span className={isFuture ? 'text-indigo-600 font-semibold' : 'text-slate-600'}>
                  {isFuture ? 'In Preparation · Q1' : 'Roadmap Optimization'}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
