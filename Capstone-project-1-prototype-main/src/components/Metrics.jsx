import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BarChart3, ShieldCheck, Zap, Award, Target, Activity } from 'lucide-react';
import { KEY_METRICS } from '../data/mockData';

// Animated counter hook that ticks up when in view
function Counter({ value, prefix = "", suffix = "", duration = 1.6 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    let animationFrame;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono-code">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function Metrics({ reducedMotion = false }) {
  return (
    <section id="metrics" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold tracking-wide uppercase mb-3">
          <Activity className="w-3.5 h-3.5" />
          Empirical Evaluation
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Validated Results & Performance Metrics
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-600">
          Rigorous benchmarking against real-world vulnerability corpora verifies unmatched throughput, latency, and precision.
        </p>
      </div>

      {/* Metrics 6-card grid with Animated Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {KEY_METRICS.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {item.label}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 border border-indigo-100 text-indigo-700">
                  {item.badge}
                </span>
              </div>

              <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
                {reducedMotion ? (
                  <span>{item.prefix || ""}{item.value}{item.suffix || ""}</span>
                ) : (
                  <Counter 
                    value={item.value} 
                    prefix={item.prefix || ""} 
                    suffix={item.suffix || ""} 
                  />
                )}
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono-code">
              <span>Benchmark Pass</span>
              <span className="text-emerald-600 font-semibold">100% Target Met</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Required Footnote from Spec */}
      <div className="text-center">
        <p className="text-xs text-slate-500 italic max-w-xl mx-auto">
          * Metrics are from the controlled evaluation environment. Production performance may vary.
        </p>
      </div>
    </section>
  );
}
