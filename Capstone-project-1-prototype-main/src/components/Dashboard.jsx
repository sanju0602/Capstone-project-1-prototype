import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Download, 
  ArrowUpDown, 
  Search, 
  ShieldAlert, 
  Clock, 
  Zap, 
  TrendingDown 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Cell 
} from 'recharts';
import { VULNERABILITY_TREND } from '../data/mockData';

export default function Dashboard({ findings, newFindingId = null, reducedMotion = false }) {
  const [severityFilter, setSeverityFilter] = useState('All');
  const [sortField, setSortField] = useState('severity'); // 'file', 'issue', 'severity', 'status'
  const [sortAsc, setSortAsc] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Dynamically calculate metrics based on live findings
  const totalScans = 1428 + (findings.length > 7 ? findings.length - 7 : 0);
  const openFindingsCount = findings.filter(f => f.status !== 'Resolved').length;
  const criticalCount = findings.filter(f => f.severity === 'Critical' && f.status !== 'Resolved').length;
  const mttr = "18m";

  // Dynamic severity breakdown reflecting real state
  const criticalOpen = findings.filter(f => f.severity === 'Critical' && f.status !== 'Resolved').length;
  const highOpen = findings.filter(f => f.severity === 'High' && f.status !== 'Resolved').length;
  const mediumOpen = findings.filter(f => f.severity === 'Medium' && f.status !== 'Resolved').length;
  const lowOpen = findings.filter(f => f.severity === 'Low' && f.status !== 'Resolved').length;

  const dynamicSeverityData = [
    { name: 'Critical', count: criticalOpen, color: '#EF4444' },
    { name: 'High', count: highOpen, color: '#F97316' },
    { name: 'Medium', count: mediumOpen, color: '#EAB308' },
    { name: 'Low', count: lowOpen, color: '#3B82F6' },
  ];

  // Severity ranking for sorting
  const severityRank = {
    'Critical': 4,
    'High': 3,
    'Medium': 2,
    'Low': 1
  };

  // Filter and sort findings
  const filteredFindings = useMemo(() => {
    return findings
      .filter(item => {
        const matchesSeverity = severityFilter === 'All' || item.severity === severityFilter;
        const matchesSearch = item.file.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              item.issue.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSeverity && matchesSearch;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortField === 'severity') {
          cmp = (severityRank[a.severity] || 0) - (severityRank[b.severity] || 0);
        } else if (sortField === 'file') {
          cmp = a.file.localeCompare(b.file);
        } else if (sortField === 'issue') {
          cmp = a.issue.localeCompare(b.issue);
        } else if (sortField === 'status') {
          cmp = a.status.localeCompare(b.status);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [findings, severityFilter, searchTerm, sortField, sortAsc]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  // CSV Export
  const handleExportCSV = () => {
    const headers = ['ID', 'File Path', 'Vulnerability Issue', 'Severity', 'Status', 'Author', 'Reported'];
    const rows = findings.map(item => [
      `"${item.id}"`,
      `"${item.file}"`,
      `"${item.issue.replace(/"/g, '""')}"`,
      `"${item.severity}"`,
      `"${item.status}"`,
      `"${item.author || 'N/A'}"`,
      `"${item.timeAgo || 'Recent'}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `securesight-findings-report-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="dashboard" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold tracking-wide uppercase mb-3">
            <LayoutDashboard className="w-3.5 h-3.5" />
            React Security Hub Dashboard
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Centralized SecOps Command
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Real-time vulnerability feeds, 30-day MTTR trends, and automated AI triage prioritization.
          </p>
        </div>

        {/* Export Report Button */}
        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-semibold text-xs shadow-sm hover:shadow transition-all shrink-0"
        >
          <Download className="w-4 h-4 text-indigo-600" />
          <span>Export Report (CSV)</span>
        </button>
      </div>

      {/* KPI Cards with Count-up Appearance */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Scans</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-mono-code">
            {totalScans.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-emerald-600 font-medium flex items-center gap-1">
            <span>+100% commit coverage</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Open Findings</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 font-mono-code">
            {openFindingsCount}
          </div>
          <div className="mt-1 text-xs text-slate-500 font-medium">
            Across active repositories
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Critical Issues</span>
            <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-red-600 font-mono-code">
            {criticalCount}
          </div>
          <div className="mt-1 text-xs text-red-600 font-medium">
            Requires immediate fix
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Mean Time to Fix</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-600 font-mono-code">
            {mttr}
          </div>
          <div className="mt-1 text-xs text-emerald-600 font-medium flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>~40% faster with AI fix</span>
          </div>
        </div>
      </div>

      {/* Visual Charts: 30-Day Trend (Line) + Severity Breakdown (Bar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* 30-Day Vulnerability Trend (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Vulnerability Trend (Past 30 Days)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Total open vulnerabilities versus resolved remediation issues.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                <span className="text-slate-600 font-medium">Total Open</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-slate-600 font-medium">Resolved</span>
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={VULNERABILITY_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#4F46E5" 
                  strokeWidth={2.5} 
                  dot={{ r: 3, fill: '#4F46E5' }} 
                  activeDot={{ r: 5 }} 
                  name="Open Issues"
                />
                <Line 
                  type="monotone" 
                  dataKey="resolved" 
                  stroke="#10B981" 
                  strokeWidth={2.5} 
                  dot={{ r: 3, fill: '#10B981' }} 
                  activeDot={{ r: 5 }} 
                  name="Resolved"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Severity Breakdown Bar Chart (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Issues by Severity
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Active open findings prioritized by risk rating.
            </p>
          </div>

          <div className="h-48 w-full my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dynamicSeverityData} margin={{ top: 15, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {dynamicSeverityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-4 gap-1 text-center text-[10.5px]">
            <div>
              <span className="font-bold text-red-600 block">Critical</span>
              <span className="text-slate-500">{criticalOpen} Open</span>
            </div>
            <div>
              <span className="font-bold text-orange-500 block">High</span>
              <span className="text-slate-500">{highOpen} Open</span>
            </div>
            <div>
              <span className="font-bold text-yellow-600 block">Medium</span>
              <span className="text-slate-500">{mediumOpen} Open</span>
            </div>
            <div>
              <span className="font-bold text-blue-500 block">Low</span>
              <span className="text-slate-500">{lowOpen} Open</span>
            </div>
          </div>
        </div>
      </div>

      {/* Priority-Fixes Table with Filter, Search, Sort & Highlight Animation */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center flex-wrap gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
              Filter Severity:
            </span>
            {['All', 'Critical', 'High', 'Medium', 'Low'].map((sev) => (
              <button
                key={sev}
                onClick={() => setSeverityFilter(sev)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  severityFilter === sev
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search file or issue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-slate-900"
                  onClick={() => handleSort('file')}
                >
                  <div className="flex items-center gap-1.5">
                    <span>File</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-slate-900"
                  onClick={() => handleSort('issue')}
                >
                  <div className="flex items-center gap-1.5">
                    <span>Vulnerability Issue</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-slate-900"
                  onClick={() => handleSort('severity')}
                >
                  <div className="flex items-center gap-1.5">
                    <span>Severity</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th 
                  className="py-3 px-4 cursor-pointer hover:text-slate-900"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center gap-1.5">
                    <span>Status</span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              <AnimatePresence>
                {filteredFindings.map((item) => {
                  const isNew = item.id === newFindingId;
                  
                  let badgeCol = 'bg-blue-50 text-blue-700 border-blue-200';
                  if (item.severity === 'Critical') badgeCol = 'bg-red-50 text-red-700 border-red-200';
                  if (item.severity === 'High') badgeCol = 'bg-orange-50 text-orange-700 border-orange-200';
                  if (item.severity === 'Medium') badgeCol = 'bg-yellow-50 text-yellow-700 border-yellow-200';

                  return (
                    <motion.tr
                      key={item.id}
                      initial={isNew ? { backgroundColor: '#FEF3C7', scale: 0.98 } : false}
                      animate={{ backgroundColor: '#FFFFFF', scale: 1 }}
                      transition={{ duration: 1.5 }}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isNew ? 'ring-2 ring-amber-400 font-semibold' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono-code text-slate-800">
                        <div className="flex items-center gap-2">
                          {isNew && (
                            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                          )}
                          <span className="truncate max-w-[220px]" title={item.file}>
                            {item.file}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-700 max-w-sm">
                        <div className="font-medium text-slate-900">{item.issue}</div>
                        <div className="text-[10px] text-slate-400 font-mono-code mt-0.5">
                          {item.id} · Author: {item.author || 'Senior Dev'} · {item.timeAgo || 'Recently'}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badgeCol}`}>
                          {item.severity}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          item.status === 'Resolved' 
                            ? 'text-emerald-700' 
                            : item.status === 'In Review'
                            ? 'text-indigo-600'
                            : 'text-amber-600'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            item.status === 'Resolved' 
                              ? 'bg-emerald-500' 
                              : item.status === 'In Review'
                              ? 'bg-indigo-500'
                              : 'bg-amber-500'
                          }`} />
                          {item.status}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filteredFindings.length} of {findings.length} findings</span>
          <span className="font-mono-code">Live Telemetry Hook Active</span>
        </div>
      </div>
    </section>
  );
}
