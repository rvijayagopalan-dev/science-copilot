'use client';

import Link from 'next/link';
import { SCIENCE_AGENTS, AGENT_GROUPS } from '@/lib/science-agents';
import { useState, useMemo } from 'react';

const DOMAIN_COLORS = {
  Physics: { bg: 'bg-blue-900/40', border: 'border-blue-700', text: 'text-blue-400', icon: '⚛️' },
  Chemistry: { bg: 'bg-purple-900/40', border: 'border-purple-700', text: 'text-purple-400', icon: '🧪' },
  Biology: { bg: 'bg-green-900/40', border: 'border-green-700', text: 'text-green-400', icon: '🧬' },
  Mathematics: { bg: 'bg-orange-900/40', border: 'border-orange-700', text: 'text-orange-400', icon: '∫' },
};

export default function AcademyPage() {
  const [expandedDomain, setExpandedDomain] = useState<string | null>('Physics');
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const domains = ['Physics', 'Chemistry', 'Biology', 'Mathematics'] as const;

  const filteredAgents = useMemo(() => {
    if (!selectedLevel) return SCIENCE_AGENTS;
    return SCIENCE_AGENTS.filter(a => a.learningLevel === selectedLevel);
  }, [selectedLevel]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="mb-4">
            <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm mb-2 inline-block">
              ← Back to Home
            </Link>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xl">
              📚
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Science Learning Academy</h1>
              <p className="text-sm text-slate-400">Master science concepts with expert-led learning modules</p>
            </div>
          </div>

          {/* Filter by Level */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedLevel(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedLevel === null
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All Levels ({filteredAgents.length})
            </button>
            {['Beginner', 'Intermediate', 'Advanced'].map((level) => {
              const count = SCIENCE_AGENTS.filter(a => a.learningLevel === level).length;
              return (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedLevel === level
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {level} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {domains.map((domain) => {
            const agents = AGENT_GROUPS[domain.toLowerCase() as 'physics' | 'chemistry' | 'biology' | 'mathematics'];
            const filtered = selectedLevel
              ? agents.filter(a => a.learningLevel === selectedLevel)
              : agents;
            const colors = DOMAIN_COLORS[domain];

            return (
              <div key={domain} className={`border ${colors.border} rounded-lg p-4 ${colors.bg}`}>
                <div className="text-2xl mb-2">{colors.icon}</div>
                <p className="text-sm text-slate-400 mb-1">{domain}</p>
                <p className="text-2xl font-bold text-white">{filtered.length}</p>
                <p className="text-xs text-slate-500">agents</p>
              </div>
            );
          })}
        </div>

        {/* Domain Sections */}
        <div className="space-y-6">
          {domains.map((domain) => {
            const agents = AGENT_GROUPS[domain.toLowerCase() as 'physics' | 'chemistry' | 'biology' | 'mathematics'];
            const filtered = selectedLevel
              ? agents.filter(a => a.learningLevel === selectedLevel)
              : agents;
            const colors = DOMAIN_COLORS[domain];
            const isExpanded = expandedDomain === domain;

            return (
              <div key={domain} className={`border rounded-xl overflow-hidden transition-all ${colors.border}`}>
                {/* Domain Header */}
                <button
                  onClick={() => setExpandedDomain(isExpanded ? null : domain)}
                  className={`w-full px-6 py-4 ${colors.bg} hover:opacity-80 transition-all flex items-center justify-between`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{colors.icon}</span>
                    <div className="text-left">
                      <h2 className="text-xl font-bold text-white">{domain}</h2>
                      <p className="text-sm text-slate-400">{filtered.length} learning modules</p>
                    </div>
                  </div>
                  <span className={`text-xl transition-transform ${isExpanded ? 'rotate-180' : ''}`}>▼</span>
                </button>

                {/* Agents Grid */}
                {isExpanded && (
                  <div className="p-6 bg-slate-900/30 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((agent) => (
                      <Link
                        key={agent.id}
                        href={`/academy/${agent.id}`}
                        className={`border ${colors.border} rounded-lg p-4 hover:bg-slate-800/50 transition-all group cursor-pointer`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-start gap-3 flex-1">
                            <span className="text-2xl">{agent.icon}</span>
                            <div className="flex-1 min-w-0">
                              <h3 className={`font-semibold ${colors.text} group-hover:brightness-125 transition-all`}>
                                {agent.name}
                              </h3>
                              <p className="text-xs text-slate-500 mt-0.5">{agent.role}</p>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 mb-3 line-clamp-2">{agent.expertise}</p>

                        <div className="flex items-center justify-between gap-2 mt-3">
                          <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            agent.learningLevel === 'Beginner' ? 'bg-green-600/20 text-green-400' :
                            agent.learningLevel === 'Intermediate' ? 'bg-yellow-600/20 text-yellow-400' :
                            'bg-red-600/20 text-red-400'
                          }`}>
                            {agent.learningLevel}
                          </span>
                          <span className="text-xs text-slate-500 group-hover:text-cyan-400 transition-colors">
                            Start Learning →
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Info Footer */}
        <div className="mt-12 p-6 bg-slate-800/30 border border-slate-700 rounded-lg">
          <h3 className="text-lg font-bold text-white mb-2">📚 Welcome to Science Learning Academy</h3>
          <p className="text-slate-400 text-sm mb-4">
            Each agent module contains comprehensive learning materials organized in six sections:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
            <div className="flex gap-2">
              <span>📖</span>
              <div>
                <p className="font-semibold text-white">Overview</p>
                <p className="text-slate-500">Key concepts introduction</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>🎯</span>
              <div>
                <p className="font-semibold text-white">Core Concepts</p>
                <p className="text-slate-500">Fundamental principles</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>🔬</span>
              <div>
                <p className="font-semibold text-white">Applications</p>
                <p className="text-slate-500">Real-world examples</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>💡</span>
              <div>
                <p className="font-semibold text-white">Problem Solving</p>
                <p className="text-slate-500">Methods & strategies</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>⭐</span>
              <div>
                <p className="font-semibold text-white">Best Practices</p>
                <p className="text-slate-500">Expert tips & guidance</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span>⚠️</span>
              <div>
                <p className="font-semibold text-white">Common Mistakes</p>
                <p className="text-slate-500">Pitfalls to avoid</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
