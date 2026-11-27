import React from 'react';
import { Shield, GraduationCap, Users, Heart, Code2 } from 'lucide-react';
import { TEAM_INFO } from '../data/mockData';

export default function Footer() {
  return (
    <footer id="team" className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Mission (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
                <Shield className="w-5 h-5 fill-current/20" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Secure<span className="text-indigo-400">Sight</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed mb-6">
              "Closing the security blind spot, from commit to fix." Automated AST-driven static analysis meets security LLM reasoning.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="px-2.5 py-1 rounded-md bg-slate-800 font-mono-code text-indigo-300">
                Project ID: {TEAM_INFO.projectId}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-800 font-semibold text-slate-300">
                {TEAM_INFO.institution}
              </span>
            </div>
          </div>

          {/* Academic Team Information (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-wider mb-4">
              <Users className="w-4 h-4 text-indigo-400" />
              <span>Project Team & Researchers ({TEAM_INFO.institution})</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {TEAM_INFO.teamMembers.map((member, idx) => (
                <div 
                  key={member}
                  className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/60 hover:border-indigo-500/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-950/80 border border-indigo-700/50 flex items-center justify-center text-indigo-300 font-bold text-sm mb-3">
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h4 className="text-sm font-semibold text-white">
                    {member}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Security Engineering
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                Department of Computer Science & Engineering · KL University
              </span>
              <span className="font-mono-code text-slate-500">
                Release v2.4 (Evaluation Build)
              </span>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} SecureSight (Project CYBER-195). All simulated data local to client.
          </p>
          <div className="flex items-center gap-4">
            <a href="#hero" className="hover:text-indigo-400 transition-colors">Back to Top</a>
            <span>·</span>
            <a href="#architecture" className="hover:text-indigo-400 transition-colors">Architecture</a>
            <span>·</span>
            <a href="#demo" className="hover:text-indigo-400 transition-colors">Live Demo</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
