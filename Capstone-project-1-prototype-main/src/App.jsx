import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Architecture from './components/Architecture';
import LiveDemo from './components/LiveDemo';
import Dashboard from './components/Dashboard';
import Metrics from './components/Metrics';
import TestingPipeline from './components/TestingPipeline';
import Limitations from './components/Limitations';
import Footer from './components/Footer';
import { INITIAL_FINDINGS } from './data/mockData';

export default function App() {
  const [findings, setFindings] = useState(INITIAL_FINDINGS);
  const [newFindingId, setNewFindingId] = useState(null);
  const [activeArchitectureNode, setActiveArchitectureNode] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Check prefers-reduced-motion media query
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Called when Live Demo simulation executes steps
  const handleSimulationStepChange = (nodeId) => {
    setActiveArchitectureNode(nodeId);
  };

  // Called when Live Demo simulation finishes and produces a new finding
  const handleScanComplete = (newFinding) => {
    setFindings((prev) => [newFinding, ...prev]);
    setNewFindingId(newFinding.id);

    // Scroll to dashboard smoothly to see the new finding
    const dashElement = document.getElementById('dashboard');
    if (dashElement) {
      dashElement.scrollIntoView({ behavior: 'smooth' });
    }

    // Reset highlight tag after 5 seconds
    setTimeout(() => {
      setNewFindingId(null);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col antialiased selection:bg-indigo-600 selection:text-white">
      {/* Reduced motion banner if enabled */}
      {reducedMotion && (
        <div className="bg-slate-800 text-slate-200 text-xs py-1.5 px-4 text-center font-medium">
          Prefers-reduced-motion detected: heavy animations and drift effects have been minimized.
        </div>
      )}

      {/* Sticky Top Navigation */}
      <Navbar 
        reducedMotion={reducedMotion} 
        onToggleMotion={() => setReducedMotion(!reducedMotion)} 
      />

      <main className="flex-1">
        {/* 1. HERO */}
        <Hero reducedMotion={reducedMotion} />

        {/* 2. THE PROBLEM */}
        <Problem reducedMotion={reducedMotion} />

        {/* 3. ANIMATED SYSTEM ARCHITECTURE (Centerpiece) */}
        <Architecture 
          externalActiveNode={activeArchitectureNode} 
          reducedMotion={reducedMotion} 
        />

        {/* 4. LIVE DEMO (Interactive Simulation) */}
        <LiveDemo 
          onStepChange={handleSimulationStepChange}
          onScanComplete={handleScanComplete}
          reducedMotion={reducedMotion}
        />

        {/* 5. REACT SECURITY HUB DASHBOARD (Mock) */}
        <Dashboard 
          findings={findings}
          newFindingId={newFindingId}
          reducedMotion={reducedMotion}
        />

        {/* 6. RESULTS AND METRICS */}
        <Metrics reducedMotion={reducedMotion} />

        {/* 7. TESTING PIPELINE */}
        <TestingPipeline reducedMotion={reducedMotion} />

        {/* 8. LIMITATIONS AND FUTURE WORK */}
        <Limitations reducedMotion={reducedMotion} />
      </main>

      {/* 9. TEAM AND FOOTER */}
      <Footer />
    </div>
  );
}
