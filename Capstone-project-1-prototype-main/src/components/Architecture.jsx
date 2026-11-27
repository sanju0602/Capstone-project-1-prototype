import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Layers, 
  Server, 
  ShieldCheck, 
  Info, 
  Cpu, 
  FileCode2, 
  Database, 
  LayoutDashboard, 
  UserCheck, 
  GitPullRequest 
} from 'lucide-react';
import { 
  ARCHITECTURE_NODES, 
  BACKEND_CONTAINER, 
  ARCHITECTURE_CONNECTIONS 
} from '../data/mockData';

const iconMap = {
  UserCheck,
  GitPullRequest,
  Server,
  FileCode2,
  Cpu,
  Database,
  LayoutDashboard
};

export default function Architecture({ externalActiveNode = null, reducedMotion = false }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1); // 1x or 2x
  const [hoveredNode, setHoveredNode] = useState(null);
  const [currentPacketStep, setCurrentPacketStep] = useState(0); // 0 to 7 (corresponds to connections 1 to 8)
  const [pulseNodeId, setPulseNodeId] = useState(null);

  // Destination nodes for connections 1..8
  const connectionDestinations = [
    'github',
    'springCore',
    'staticEngine',
    'aiAgent',
    'springCore',
    'stateStore',
    'securityHub',
    'developer'
  ];

  // Packet animation loop
  useEffect(() => {
    if (!isPlaying || reducedMotion) return;

    const baseDuration = 1800 / speed; // ms per connection
    const interval = setInterval(() => {
      setCurrentPacketStep((prev) => {
        const next = (prev + 1) % 8;
        const destNode = connectionDestinations[next];
        setPulseNodeId(destNode);
        setTimeout(() => {
          setPulseNodeId(null);
        }, 700 / speed);
        return next;
      });
    }, baseDuration);

    return () => clearInterval(interval);
  }, [isPlaying, speed, reducedMotion]);

  // Synchronize with external active node from Live Demo if provided
  const activeNodeHighlight = externalActiveNode || pulseNodeId;

  // Filter connections highlighted on node hover
  const isConnectionActive = (conn) => {
    if (!hoveredNode) return false;
    return conn.from === hoveredNode || conn.to === hoveredNode;
  };

  return (
    <section id="architecture" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold tracking-wide uppercase mb-3">
          <Layers className="w-3.5 h-3.5" />
          System Topology
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Animated System Architecture
        </h2>
        <p className="mt-3 text-base sm:text-lg text-slate-600">
          Trace code telemetry in real time as commits journey through git webhooks, AST extraction, AI security triage, and dashboard alert feeds.
        </p>
      </div>

      {/* Control Bar & Legend */}
      <div className="bg-white/90 backdrop-blur border border-slate-200 rounded-2xl p-4 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        {/* Play / Speed Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-sm ${
              isPlaying 
                ? 'bg-slate-900 text-white hover:bg-slate-800' 
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
            aria-label={isPlaying ? 'Pause packet animation' : 'Play packet animation'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Play Loop</span>
              </>
            )}
          </button>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setSpeed(1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                speed === 1 ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1x Speed
            </button>
            <button
              onClick={() => setSpeed(2)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                speed === 2 ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2x Speed
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 pl-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Active Packet: Step {currentPacketStep + 1} of 8</span>
          </div>
        </div>

        {/* Legend Chips (Exact per spec: Backend indigo, AI Agent purple, Database green, + others) */}
        <div className="flex items-center flex-wrap gap-2 text-xs font-medium">
          <span className="text-slate-400 font-semibold mr-1">Legend:</span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]" />
            Backend
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-700">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" />
            AI Agent
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            Database
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            Developer
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-200 text-sky-700">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9]" />
            Security Hub
          </span>
        </div>
      </div>

      {/* Main Interactive Diagram Canvas */}
      <div className="relative bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden p-2 sm:p-6 bg-dotted-grid">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-50/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-50/40 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full overflow-x-auto pb-4">
          <div className="min-w-[850px] lg:min-w-0 max-w-[1200px] mx-auto">
            <svg
              viewBox="0 0 1200 710"
              className="w-full h-auto select-none"
              style={{ minHeight: '580px' }}
            >
              <defs>
                {/* Arrowhead Markers for each color */}
                <marker id="arrow-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
                </marker>
                <marker id="arrow-slate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#334155" />
                </marker>
                <marker id="arrow-indigo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#4F46E5" />
                </marker>
                <marker id="arrow-teal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0D9488" />
                </marker>
                <marker id="arrow-purple" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#7C3AED" />
                </marker>
                <marker id="arrow-emerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
                </marker>
                <marker id="arrow-sky" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0EA5E9" />
                </marker>

                {/* Glow Filter for Packets */}
                <filter id="packet-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* 1. BACKEND SERVICES CONTAINER (Dashed Border Box) */}
              <g id="backend-services-container">
                <rect
                  x={BACKEND_CONTAINER.x}
                  y={BACKEND_CONTAINER.y}
                  width={BACKEND_CONTAINER.width}
                  height={BACKEND_CONTAINER.height}
                  rx="24"
                  fill="#F8FAFC"
                  fillOpacity="0.8"
                  stroke="#4F46E5"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="transition-all duration-300"
                />
                <rect
                  x={BACKEND_CONTAINER.x + 20}
                  y={BACKEND_CONTAINER.y - 13}
                  width="270"
                  height="26"
                  rx="6"
                  fill="#EEF2FF"
                  stroke="#C7D2FE"
                  strokeWidth="1"
                />
                <text
                  x={BACKEND_CONTAINER.x + 155}
                  y={BACKEND_CONTAINER.y + 4}
                  textAnchor="middle"
                  fill="#4338CA"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="0.08em"
                  className="font-mono-code"
                >
                  {BACKEND_CONTAINER.label}
                </text>
              </g>

              {/* 2. CONNECTION PATHS & LABELS */}
              {ARCHITECTURE_CONNECTIONS.map((conn, idx) => {
                const isActive = isConnectionActive(conn);
                const isCurrentPacket = currentPacketStep === idx && isPlaying;
                
                let markerId = 'arrow-indigo';
                if (conn.sourceColor === '#F59E0B') markerId = 'arrow-amber';
                if (conn.sourceColor === '#334155') markerId = 'arrow-slate';
                if (conn.sourceColor === '#0D9488') markerId = 'arrow-teal';
                if (conn.sourceColor === '#7C3AED') markerId = 'arrow-purple';
                if (conn.sourceColor === '#0EA5E9') markerId = 'arrow-sky';

                const pillW = conn.pillWidth || 140;

                return (
                  <g key={`conn-${conn.id}`} id={`connection-${conn.id}`}>
                    {/* Base subtle stroke */}
                    <path
                      d={conn.path}
                      fill="none"
                      stroke={isActive ? conn.sourceColor : '#CBD5E1'}
                      strokeWidth={isActive ? 3.5 : 2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      markerEnd={`url(#${markerId})`}
                      className="transition-all duration-300"
                    />

                    {/* Animated glowing packet on current connection: no stray dots at (0,0) */}
                    {isCurrentPacket && !reducedMotion && (
                      <g key={`packet-${conn.id}-${currentPacketStep}`}>
                        <circle
                          r="6.5"
                          fill={conn.sourceColor}
                          filter="url(#packet-glow)"
                        >
                          <animateMotion
                            path={conn.path}
                            dur={`${1.75 / speed}s`}
                            fill="freeze"
                            rotate="auto"
                          />
                          <animate
                            attributeName="opacity"
                            values="0;1;1;0"
                            keyTimes="0;0.05;0.95;1"
                            dur={`${1.75 / speed}s`}
                            fill="freeze"
                          />
                        </circle>
                      </g>
                    )}

                    {/* Connection Label with Horizontal White Pill */}
                    <g transform={`translate(${conn.labelX}, ${conn.labelY})`}>
                      <rect
                        x={-pillW / 2}
                        y="-12"
                        width={pillW}
                        height="22"
                        rx="11"
                        fill="#FFFFFF"
                        fillOpacity="0.95"
                        stroke={isActive ? conn.sourceColor : '#E2E8F0'}
                        strokeWidth={isActive ? 1.5 : 1}
                        filter="drop-shadow(0 1px 2px rgba(0,0,0,0.06))"
                      />
                      <text
                        x="0"
                        y="3"
                        textAnchor="middle"
                        fill={isActive ? conn.sourceColor : '#334155'}
                        fontSize="9.5"
                        fontWeight="600"
                        letterSpacing="-0.01em"
                        className="transition-colors pointer-events-none"
                      >
                        {conn.label}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* 3. SYSTEM NODES */}
              {ARCHITECTURE_NODES.map((node) => {
                const IconComponent = iconMap[node.iconName] || ShieldCheck;
                const isHovered = hoveredNode === node.id;
                const isDimmed = hoveredNode && !isHovered && !isConnectionActive({ from: hoveredNode, to: node.id }) && !isConnectionActive({ from: node.id, to: hoveredNode });
                const isPulsing = activeNodeHighlight === node.id;

                return (
                  <g
                    key={node.id}
                    id={`node-${node.id}`}
                    transform={`translate(${node.x}, ${node.y})`}
                    className="cursor-pointer transition-all duration-300"
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{
                      opacity: isDimmed ? 0.35 : 1,
                      transformBox: 'fill-box'
                    }}
                  >
                    {/* Node Pulse Effect */}
                    {isPulsing && (
                      <rect
                        x="-6"
                        y="-6"
                        width={node.width + 12}
                        height={node.height + 12}
                        rx="22"
                        fill="none"
                        stroke={node.color}
                        strokeWidth="3"
                        opacity="0.8"
                        className="animate-ping"
                      />
                    )}

                    {/* Node Card Container */}
                    <rect
                      x="0"
                      y="0"
                      width={node.width}
                      height={node.height}
                      rx="18"
                      fill="#FFFFFF"
                      stroke={isHovered || isPulsing ? node.color : '#E2E8F0'}
                      strokeWidth={isHovered || isPulsing ? 2.5 : 1.5}
                      filter="drop-shadow(0 4px 6px -1px rgba(0, 0, 0, 0.07))"
                      className="transition-all duration-200"
                    />

                    {/* Top Accent Strip */}
                    <path
                      d={`M 0 18 Q 0 0 18 0 L ${node.width - 18} 0 Q ${node.width} 0 ${node.width} 18 L ${node.width} 24 L 0 24 Z`}
                      fill={node.color}
                      opacity={isHovered || isPulsing ? 1 : 0.15}
                      className="transition-opacity"
                    />

                    {/* Node Icon Circle */}
                    <g transform="translate(14, 32)">
                      <circle
                        cx="18"
                        cy="18"
                        r="18"
                        fill={node.color}
                        fillOpacity="0.12"
                      />
                      <foreignObject x="6" y="6" width="24" height="24">
                        <IconComponent 
                          className="w-6 h-6 transition-transform" 
                          style={{ color: node.color }} 
                        />
                      </foreignObject>
                    </g>

                    {/* Node Title & Subtitle with plenty of room */}
                    <text
                      x="58"
                      y="44"
                      fill="#0F172A"
                      fontSize="11.5"
                      fontWeight="700"
                      letterSpacing="-0.02em"
                    >
                      {node.name}
                    </text>
                    <text
                      x="58"
                      y="60"
                      fill="#64748B"
                      fontSize="9.5"
                      fontWeight="500"
                    >
                      {node.subtitle}
                    </text>

                    {/* Compact preview description text in card */}
                    <foreignObject x="14" y="72" width={node.width - 28} height={node.height - 76}>
                      <div className="text-[9.5px] leading-tight text-slate-500 line-clamp-2 select-none">
                        {node.description}
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Hover Tooltip Overlay with Exact Description */}
        <div className="min-h-[72px] mt-2 pt-3 border-t border-slate-100 flex items-center justify-between px-2">
          {hoveredNode ? (
            <motion.div 
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 w-full"
            >
              {(() => {
                const node = ARCHITECTURE_NODES.find(n => n.id === hoveredNode);
                if (!node) return null;
                const Icon = iconMap[node.iconName] || ShieldCheck;
                return (
                  <div className="flex items-center gap-3 w-full bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" 
                      style={{ backgroundColor: `${node.color}15`, color: node.color }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{node.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${node.color}15`, color: node.color }}>
                          {node.subtitle}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{node.description}</p>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-slate-400 italic">
              <Info className="w-4 h-4 text-slate-400" />
              <span>Hover over any system node to inspect its operational role and isolate active communication pathways.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
