import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, FileQuestion, ClockAlert, AlertTriangle } from 'lucide-react';

const PROBLEM_CARDS = [
  {
    id: 'scale',
    title: 'Scale Gap',
    subtitle: 'Reviewer Saturation',
    description: 'Repositories grow faster than manual review capacity.',
    impact: 'Engineering velocity merges dozens of PRs hourly, leaving limited security teams with weeks of unreviewed backlog.',
    accent: 'amber',
    icon: TrendingUp,
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  {
    id: 'context',
    title: 'Context Loss',
    subtitle: 'Silent Hardware Bypasses',
    description: 'Security context is not discoverable from code alone.',
    impact: 'A junior developer can deploy a page that silently bypasses legacy device protections and nobody notices until it is too late.',
    accent: 'purple',
    icon: FileQuestion,
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200'
  },
  {
    id: 'latency',
    title: 'Latency Risk',
    subtitle: 'Production Zero-Days',
    description: 'Vulnerabilities reach production before they are flagged.',
    impact: 'Periodic quarterly audits or async scanners discover critical authorization bypasses weeks after exploits have reached customer devices.',
    accent: 'red',
    icon: ClockAlert,
    badgeColor: 'bg-red-50 text-red-700 border-red-200'
  }
];

export default function Problem({ reducedMotion = false }) {
  return (
    <section id="problem" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-semibold tracking-wide uppercase mb-3">
          <AlertTriangle className="w-3.5 h-3.5" />
          The Code Review Crisis
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          The Problem Modern Engineering Faces
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-600">
          Teams ship code faster than security teams can review it. Traditional workflows leave massive blind spots that expose core infrastructure.
        </p>
      </div>

      {/* Three Cards with Fade and Slide-in on Scroll */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {PROBLEM_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${card.badgeColor}`}>
                    {card.subtitle}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {card.title}
                </h3>

                <p className="text-sm font-semibold text-slate-800 mb-3 leading-snug">
                  {card.description}
                </p>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {card.impact}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span>Phase: Pre-Production</span>
                <span className="font-mono-code font-medium">Risk Index #{idx + 1}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
