import React from 'react';
import { motion } from 'framer-motion';
import { Play, Network, ShieldCheck, ArrowRight, Sparkles, Terminal, Code2 } from 'lucide-react';

const FLOATING_SNIPPETS = [
  { code: 'ASTNode.matchPattern("LegacyBypass")', top: '15%', left: '4%', delay: 0 },
  { code: 'tpmAttestation.verifyDeviceCert()', top: '22%', right: '5%', delay: 1.5 },
  { code: 'LLMSecurityAgent.triageRisk(diff)', top: '68%', left: '6%', delay: 2.2 },
  { code: 'deviceAuthFilter.denyUnsignedPayload()', top: '75%', right: '7%', delay: 0.8 },
  { code: 'git.commitHook.interceptPush()', top: '48%', left: '2%', delay: 3 },
  { code: 'mongo.telemetry.persistAuditLog()', top: '55%', right: '3%', delay: 1.8 }
];

export default function Hero({ reducedMotion = false }) {
  // Word-by-word reveal headline
  const headlineWords = "Closing the security blind spot, from commit to fix.".split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" }
    },
  };

  return (
    <section id="hero" className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-dotted-grid opacity-60 pointer-events-none" />

      {/* Faint Scanning Line Sweeping Across */}
      {!reducedMotion && (
        <div 
          className="absolute inset-x-0 h-24 pointer-events-none z-0 opacity-20"
          style={{
            background: 'linear-gradient(180deg, rgba(79, 70, 229, 0) 0%, rgba(79, 70, 229, 0.4) 50%, rgba(79, 70, 229, 0) 100%)',
            animation: 'scan 10s linear infinite'
          }}
        />
      )}

      {/* Floating Code Snippet Fragments */}
      {!reducedMotion && (
        <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden">
          {FLOATING_SNIPPETS.map((snippet, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 0, opacity: 0.25 }}
              animate={{ 
                y: [-8, 8, -8],
                opacity: [0.25, 0.45, 0.25]
              }}
              transition={{
                duration: 6 + (idx % 3),
                repeat: Infinity,
                ease: "easeInOut",
                delay: snippet.delay
              }}
              style={{
                position: 'absolute',
                top: snippet.top,
                left: snippet.left,
                right: snippet.right
              }}
              className="px-3 py-1.5 rounded-lg bg-white/70 backdrop-blur-sm border border-slate-200/60 shadow-sm text-[11px] font-mono-code text-slate-600 select-none"
            >
              {snippet.code}
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Small animated badge: v2.4 (Latest Stable Release) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold mb-6 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-mono-code">v2.4 (Latest Stable Release)</span>
          <span className="text-indigo-400">|</span>
          <span className="text-slate-600 font-normal">KL University CYBER-195</span>
        </motion.div>

        {/* Platform Project Title */}
        <h1 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2">
          SecureSight – AI-Powered Security Code Analysis Platform
        </h1>

        {/* Animated Headline with Word-by-Word Reveal */}
        <motion.h2
          variants={reducedMotion ? {} : containerVariants}
          initial={reducedMotion ? {} : "hidden"}
          animate={reducedMotion ? {} : "visible"}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] max-w-4xl mx-auto"
        >
          {headlineWords.map((word, i) => (
            <motion.span
              key={i}
              variants={reducedMotion ? {} : wordVariants}
              className={`inline-block mr-2.5 sm:mr-3 ${
                word.includes("blind") || word.includes("spot")
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-indigo-600 to-indigo-600"
                  : word.includes("fix")
                  ? "text-emerald-600"
                  : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.h2>

        {/* Tagline & Spec Explanation */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
        >
          On every code push, SecureSight automatically inspects commits using 
          AST static analysis paired with an AI security agent, delivering prioritized, 
          plain-language remediation before vulnerabilities hit production.
        </motion.p>

        {/* Two Required CTA Buttons: "Watch Live Demo" & "View Architecture" */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-all hover:-translate-y-0.5"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Watch Live Demo</span>
          </a>

          <a
            href="#architecture"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm sm:text-base border border-slate-300/80 shadow-sm transition-all hover:-translate-y-0.5"
          >
            <Network className="w-4 h-4 text-indigo-600" />
            <span>View Architecture</span>
          </a>
        </motion.div>

        {/* Value Proposition Pills */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
            <span><strong>AST Analysis:</strong> Semantic AST traversal</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
            <span><strong>AI Agent:</strong> LLM triage & auto-fix</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 text-xs text-slate-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span><strong>&lt;2s Latency:</strong> Zero-friction PR gate</span>
          </div>
        </div>
      </div>
    </section>
  );
}
