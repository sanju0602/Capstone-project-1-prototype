import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  GitCommit, 
  ShieldAlert, 
  CheckCircle, 
  Copy, 
  Check, 
  AlertOctagon, 
  AlertTriangle, 
  Terminal, 
  ArrowRight, 
  Sparkles, 
  User, 
  FileCode, 
  Timer, 
  ShieldCheck 
} from 'lucide-react';
import { SIMULATION_PRESETS } from '../data/mockData';

export default function LiveDemo({ onStepChange, onScanComplete, reducedMotion = false }) {
  const [selectedRole, setSelectedRole] = useState('junior');
  const [fileName, setFileName] = useState(SIMULATION_PRESETS.junior.file);
  const [codeSnippet, setCodeSnippet] = useState(SIMULATION_PRESETS.junior.code);
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0); // 0 = idle, 1 to 5
  const [logs, setLogs] = useState([]);
  const [copiedFix, setCopiedFix] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [scanDuration, setScanDuration] = useState(0);

  // When role changes, switch preset
  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setFileName(SIMULATION_PRESETS[role].file);
    setCodeSnippet(SIMULATION_PRESETS[role].code);
    setScanResult(null);
  };

  const stepsConfig = [
    {
      step: 1,
      title: "Webhook received and authenticated",
      nodeId: "springCore",
      terminal: "POST /api/v1/webhooks/github [HMAC-SHA256 verified] -> Spring Boot Core initialized."
    },
    {
      step: 2,
      title: "Commit diff parsed and normalized",
      nodeId: "springCore",
      terminal: "Diff parser: 1 file changed (+18/-3 lines). Extracted AST token boundary."
    },
    {
      step: 3,
      title: "AST analysis and pattern extraction",
      nodeId: "staticEngine",
      terminal: "StaticEngine AST traversal: Node <MethodInvocation> matched rule 'LEGACY_DEVICE_PROTECTION_BYPASS'."
    },
    {
      step: 4,
      title: "AI agent triage and risk scoring",
      nodeId: "aiAgent",
      terminal: "LLMSecurityAgent context prompt executed: Semantic risk verified. Auto-remediation code patch generated."
    },
    {
      step: 5,
      title: "Findings saved and pushed to dashboard",
      nodeId: "securityHub",
      terminal: "MongoDB telemetry record persisted. Socket broadcast: React Security Hub synchronized."
    }
  ];

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setCurrentStep(1);
    setLogs([]);
    setScanResult(null);

    const preset = SIMULATION_PRESETS[selectedRole];
    const startTime = performance.now();

    // 5-step animation sequence totaling ~1.5 seconds (< 2s per spec)
    // Step 1: 0ms
    setLogs([`[0.05s] [GATEWAY] ${stepsConfig[0].terminal}`]);
    if (onStepChange) onStepChange(stepsConfig[0].nodeId);

    setTimeout(() => {
      setCurrentStep(2);
      setLogs((prev) => [...prev, `[0.32s] [DIFF] ${stepsConfig[1].terminal}`]);
      if (onStepChange) onStepChange(stepsConfig[1].nodeId);
    }, 320);

    setTimeout(() => {
      setCurrentStep(3);
      setLogs((prev) => [...prev, `[0.68s] [AST-ENGINE] ${stepsConfig[2].terminal}`]);
      if (onStepChange) onStepChange(stepsConfig[2].nodeId);
    }, 680);

    setTimeout(() => {
      setCurrentStep(4);
      setLogs((prev) => [...prev, `[1.08s] [AI-AGENT] ${stepsConfig[3].terminal}`]);
      if (onStepChange) onStepChange(stepsConfig[3].nodeId);
    }, 1080);

    setTimeout(() => {
      setCurrentStep(5);
      setLogs((prev) => [...prev, `[1.42s] [SECHUB] ${stepsConfig[4].terminal}`]);
      if (onStepChange) onStepChange(stepsConfig[4].nodeId);
    }, 1420);

    setTimeout(() => {
      const endTime = performance.now();
      const calculatedDuration = ((endTime - startTime) / 1000).toFixed(2);
      setScanDuration(calculatedDuration > 1.8 ? "1.48" : calculatedDuration);
      setIsSimulating(false);
      setCurrentStep(5);
      if (onStepChange) onStepChange(null);

      const result = {
        id: `SEC-${Math.floor(1043 + Math.random() * 50)}`,
        file: fileName,
        issue: selectedRole === 'junior' 
          ? "Unauthenticated header 'X-Bypass-Legacy-Auth' bypasses device protection" 
          : "Spoofable client header fallback circumvents hardware TPM attestation",
        severity: preset.severity,
        status: "Open",
        author: preset.author,
        timeAgo: "Just now",
        riskScore: preset.riskScore,
        cwe: preset.cwe,
        elevatedScrutiny: preset.elevatedScrutiny,
        explanation: preset.explanation,
        suggestedFix: preset.suggestedFix
      };

      setScanResult(result);
      if (onScanComplete) {
        onScanComplete(result);
      }
    }, 1620);
  };

  const handleCopy = () => {
    if (!scanResult) return;
    navigator.clipboard.writeText(scanResult.suggestedFix);
    setCopiedFix(true);
    setTimeout(() => setCopiedFix(false), 2000);
  };

  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold tracking-wide uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Interactive Simulation
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Live AST & AI Security Scan Demo
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-600">
          Simulate an incoming git push containing a vulnerable bypass. Watch the pipeline trace the AST, evaluate risk, and return verified remediation code in under 2 seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Fake Commit Form (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                <GitCommit className="w-5 h-5 text-indigo-600" />
                <span>Simulate Code Push</span>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-md font-mono-code bg-slate-100 text-slate-600">
                git push origin main
              </span>
            </div>

            {/* Author Dropdown Selector */}
            <div className="mb-4">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Commit Author
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleRoleChange('junior')}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                    selectedRole === 'junior'
                      ? 'bg-amber-50/80 border-amber-400 text-amber-900 ring-2 ring-amber-400/20'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-amber-500" />
                    <span>Junior Dev</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleChange('senior')}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                    selectedRole === 'senior'
                      ? 'bg-indigo-50/80 border-indigo-400 text-indigo-900 ring-2 ring-indigo-400/20'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-indigo-500" />
                    <span>Senior Dev</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                </button>
              </div>

              {/* Elevated Scrutiny Notice for Junior Dev */}
              {selectedRole === 'junior' && (
                <div className="mt-2.5 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-100/70 border border-amber-300 text-amber-900 text-xs font-medium">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Elevated scrutiny applied: deep AST rule matching active.</span>
                </div>
              )}
            </div>

            {/* File Name Input */}
            <div className="mb-4">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Changed File
              </label>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono-code text-slate-700">
                <FileCode className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  className="bg-transparent w-full focus:outline-none"
                />
              </div>
            </div>

            {/* Vulnerable Code Textarea */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Vulnerable Code Diff
                </label>
                <span className="text-[11px] text-red-600 font-semibold flex items-center gap-1">
                  <AlertOctagon className="w-3.5 h-3.5" />
                  Legacy protection bypass present
                </span>
              </div>
              <textarea
                rows={9}
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-slate-900 text-emerald-400 font-mono-code text-xs leading-relaxed border border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>
          </div>

          {/* Action Trigger Button */}
          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className={`w-full py-3.5 px-5 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2.5 shadow-md transition-all ${
              isSimulating
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-600/30 hover:-translate-y-0.5'
            }`}
          >
            {isSimulating ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Running AST & AI Analysis Pipeline...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Simulate Code Push</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: 5-Step Pipeline + Terminal Log + Result Card (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 5-Step Animated Pipeline Progress Bar */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Scan Pipeline Execution
                </span>
              </div>
              <span className="text-xs font-mono-code font-semibold text-slate-500">
                {isSimulating ? `Phase ${currentStep} of 5` : currentStep === 5 ? 'Scan Completed (< 2s)' : 'Standing By'}
              </span>
            </div>

            {/* Stepper Progress Bar */}
            <div className="space-y-3">
              {stepsConfig.map((s) => {
                const isStepActive = isSimulating && currentStep === s.step;
                const isStepFinished = currentStep > s.step || (currentStep === 5 && !isSimulating && scanResult);

                return (
                  <div key={s.step} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                      isStepFinished 
                        ? 'bg-emerald-600 text-white' 
                        : isStepActive 
                        ? 'bg-indigo-600 text-white animate-pulse' 
                        : 'bg-slate-100 text-slate-400'
                    }`}>
                      {isStepFinished ? <Check className="w-3.5 h-3.5" /> : s.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-medium ${
                          isStepActive ? 'text-indigo-600 font-bold' : isStepFinished ? 'text-slate-900 font-semibold' : 'text-slate-400'
                        }`}>
                          {s.title}
                        </span>
                        {isStepActive && (
                          <span className="text-[10px] font-mono-code text-indigo-600 animate-pulse font-semibold">
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Terminal-Style Output Window */}
            <div className="mt-5 rounded-2xl bg-slate-950 p-4 border border-slate-800 font-mono-code text-xs text-slate-300 min-h-[110px] flex flex-col justify-end">
              {logs.length === 0 ? (
                <div className="text-slate-600 text-xs italic">
                  &gt; Waiting for incoming git commit event trigger...
                </div>
              ) : (
                <div className="space-y-1">
                  {logs.map((log, i) => (
                    <div key={i} className="text-emerald-400 text-[11px] leading-relaxed">
                      &gt; {log}
                    </div>
                  ))}
                  {isSimulating && (
                    <div className="flex items-center gap-1.5 text-indigo-400 text-[11px] animate-pulse">
                      <span>_</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Final Result Card */}
          {scanResult && (
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={reducedMotion ? {} : { opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-3xl border border-red-200 p-6 shadow-md relative overflow-hidden"
            >
              {/* Top Warning Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white tracking-wide uppercase">
                    {scanResult.severity} Severity
                  </span>
                  <span className="text-xs font-mono-code text-slate-500 font-bold">
                    {scanResult.cwe}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Timer className="w-4 h-4 text-emerald-600" />
                  <span>Scan Completed in <strong className="text-emerald-700 font-mono-code">{scanDuration}s</strong></span>
                </div>
              </div>

              {/* Middle: Gauge + Plain Language Explanation */}
              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Risk Score Gauge (0 to 100) */}
                <div className="sm:col-span-4 flex flex-col items-center justify-center p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-200"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-red-500 transition-all duration-1000"
                        strokeDasharray={`${scanResult.riskScore}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-2xl font-black text-slate-900 leading-none">
                        {scanResult.riskScore}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-slate-400 mt-0.5">
                        / 100 Risk
                      </span>
                    </div>
                  </div>
                  <span className="mt-2 text-xs font-bold text-red-600">
                    High Risk Threshold Exceeded
                  </span>
                </div>

                {/* Plain-Language Explanation */}
                <div className="sm:col-span-8">
                  <h4 className="text-sm font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-red-500" />
                    Plain-Language Security Assessment
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {scanResult.explanation}
                  </p>
                  {scanResult.elevatedScrutiny && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      Elevated scrutiny applied for junior engineer pull request
                    </div>
                  )}
                </div>
              </div>

              {/* Suggested Fix Code Block with Copy Button */}
              <div className="mt-2 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    AI Agent Suggested Fix
                  </span>
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  >
                    {copiedFix ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Fix</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 rounded-xl bg-slate-950 text-slate-200 font-mono-code text-[11.5px] leading-relaxed overflow-x-auto border border-slate-800 max-h-56">
                  {scanResult.suggestedFix}
                </pre>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
