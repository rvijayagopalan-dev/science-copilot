'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SCIENCE_AGENTS, AGENT_STATS, AGENT_GROUPS } from '@/lib/science-agents';

const DOMAIN_COLORS = {
  Physics: { bg: 'bg-blue-900/40', border: 'border-blue-700', text: 'text-blue-400', badge: 'bg-blue-600/20' },
  Chemistry: { bg: 'bg-purple-900/40', border: 'border-purple-700', text: 'text-purple-400', badge: 'bg-purple-600/20' },
  Biology: { bg: 'bg-green-900/40', border: 'border-green-700', text: 'text-green-400', badge: 'bg-green-600/20' },
  Mathematics: { bg: 'bg-orange-900/40', border: 'border-orange-700', text: 'text-orange-400', badge: 'bg-orange-600/20' },
};

export default function Home() {
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null);
  const [expandedDomain, setExpandedDomain] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  const domains = ['Physics', 'Chemistry', 'Biology', 'Mathematics'] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xl">
                🔬
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Science Copilot</h1>
                <p className="text-sm text-slate-400">AI-Powered Learning Across Science Domains</p>
              </div>
            </div>
            <Link
              href="/academy"
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2"
            >
              📚
              <span>Learning Academy</span>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {[
              { label: 'Total Agents', value: AGENT_STATS.total },
              { label: 'Physics', value: AGENT_STATS.physics },
              { label: 'Chemistry', value: AGENT_STATS.chemistry },
              { label: 'Biology', value: AGENT_STATS.biology },
              { label: 'Mathematics', value: AGENT_STATS.mathematics },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-cyan-400">{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Query Interface */}
        <div className="mb-8 p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
          <label className="block text-sm font-semibold text-slate-300 mb-3">Ask a Science Question</label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="E.g., Explain photosynthesis, Calculate momentum, Solve quadratic equations..."
            className="w-full h-24 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
          />
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => query && alert(`Query: "${query}"\nAgent: ${selectedAgent ? SCIENCE_AGENTS.find(a => a.id === selectedAgent)?.name : 'Auto-select'}`)}
              disabled={!query}
              className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-lg transition-colors"
            >
              Send Query
            </button>
            {selectedAgent && (
              <button
                onClick={() => setSelectedAgent(null)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors text-sm"
              >
                Clear Agent: {SCIENCE_AGENTS.find(a => a.id === selectedAgent)?.name}
              </button>
            )}
          </div>
        </div>

        {/* Domain Sections */}
        <div className="space-y-6">
          {domains.map((domain) => {
            const agents = AGENT_GROUPS[domain.toLowerCase() as 'physics' | 'chemistry' | 'biology' | 'mathematics'];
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
                    <span className="text-2xl">{agents[0]?.icon}</span>
                    <div className="text-left">
                      <h2 className="text-lg font-bold text-white">{domain}</h2>
                      <p className="text-sm text-slate-400">{agents.length} specialized agents</p>
                    </div>
                  </div>
                  <span className={`text-xl transition-transform ${isExpanded ? 'rotate-180' : ''}`}>▼</span>
                </button>

                {/* Agents Grid */}
                {isExpanded && (
                  <div className="p-6 bg-slate-900/30 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {agents.map((agent) => (
                      <div
                        key={agent.id}
                        className={`border ${colors.border} rounded-lg p-4 cursor-pointer hover:bg-slate-800/50 transition-all ${
                          expandedAgent === agent.id ? colors.bg : 'bg-slate-800/20'
                        }`}
                      >
                        {/* Agent Header */}
                        <button
                          onClick={() => setExpandedAgent(expandedAgent === agent.id ? null : agent.id)}
                          className="w-full text-left"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-start gap-3 flex-1">
                              <span className="text-2xl">{agent.icon}</span>
                              <div>
                                <h3 className={`font-semibold ${colors.text}`}>{agent.name}</h3>
                                <p className="text-xs text-slate-500 mt-0.5">{agent.role}</p>
                              </div>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedAgent(agent.id);
                              }}
                              className={`px-3 py-1 text-xs rounded font-medium transition-colors ${
                                selectedAgent === agent.id
                                  ? 'bg-cyan-600 text-white'
                                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                              }`}
                            >
                              {selectedAgent === agent.id ? '✓ Selected' : 'Select'}
                            </button>
                          </div>
                          <p className="text-xs text-slate-400">{agent.expertise}</p>
                        </button>

                        {/* Expanded Details */}
                        {expandedAgent === agent.id && (
                          <div className="mt-4 pt-4 border-t border-slate-700 space-y-3 text-sm">
                            {/* Academy Link */}
                            <Link
                              href={`/academy/${agent.id}`}
                              className={`block px-4 py-2 rounded-lg font-medium text-center transition-all ${colors.badge} border ${colors.border} hover:brightness-125`}
                            >
                              📚 Learn in Academy ↗
                            </Link>
                            <div>
                              <p className="text-slate-400 font-semibold mb-1">Learning Level:</p>
                              <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                                agent.learningLevel === 'Beginner' ? 'bg-green-600/20 text-green-400' :
                                agent.learningLevel === 'Intermediate' ? 'bg-yellow-600/20 text-yellow-400' :
                                'bg-red-600/20 text-red-400'
                              }`}>
                                {agent.learningLevel}
                              </span>
                            </div>

                            <div>
                              <p className="text-slate-400 font-semibold mb-2">Responsibilities:</p>
                              <ul className="space-y-1">
                                {agent.responsibilities.slice(0, 3).map((resp, i) => (
                                  <li key={i} className="text-slate-300 flex gap-2">
                                    <span className="text-cyan-400">•</span>
                                    <span>{resp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <p className="text-slate-400 font-semibold mb-2">Frameworks & Tools:</p>
                              <div className="flex flex-wrap gap-2">
                                {agent.frameworks.slice(0, 3).map((framework, i) => (
                                  <span key={i} className={`px-2 py-1 rounded text-xs ${colors.badge} text-slate-300`}>
                                    ⚙️ {framework}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <p className="text-slate-400 font-semibold mb-2">Input Types:</p>
                              <div className="flex flex-wrap gap-2">
                                {agent.inputs.slice(0, 3).map((input, i) => (
                                  <span key={i} className="px-2 py-1 rounded text-xs bg-blue-600/20 text-blue-300">
                                    📥 {input}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <p className="text-slate-400 font-semibold mb-2">Key Outputs:</p>
                              <div className="flex flex-wrap gap-2">
                                {agent.keyOutputs.slice(0, 3).map((output, i) => (
                                  <span key={i} className="px-2 py-1 rounded text-xs bg-green-600/20 text-green-300">
                                    📤 {output}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer Info */}
        <div className="mt-12 p-6 bg-slate-800/30 border border-slate-700 rounded-lg text-center">
          <p className="text-slate-400 mb-2">🔬 Science Copilot — AI-Powered Learning Platform</p>
          <p className="text-sm text-slate-500">Select agents to help you solve science problems and learn across Physics, Chemistry, Biology, and Mathematics</p>
        </div>
      </main>
    </div>
  );
}
