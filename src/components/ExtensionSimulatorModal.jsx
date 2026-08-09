import React, { useState } from 'react';
import {
  X,
  UserCheck,
  Briefcase,
  Layers,
  BrainCircuit,
  CheckCircle2,
  XCircle,
  Sparkles,
  Download,
  Terminal,
  Cpu,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ExtensionSimulatorModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('profile');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-4xl bg-[#080b16] border border-white/15 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]"
      >
        
        {/* Modal Window Header */}
        <div className="ios-glass-header px-6 py-4 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-xs font-mono text-slate-400 border-l border-white/10 pl-3">
              InterviewOS Chrome Extension Simulator (v1.2.0)
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Split view simulating job page background + extension drawer overlay */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden">
          
          {/* Simulated Hiring Platform Background Page (LinkedIn mockup) */}
          <div className="hidden md:block md:col-span-6 bg-[#0c0f1d] p-6 border-r border-white/10 overflow-y-auto space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono pb-3 border-b border-white/5">
              <span>https://linkedin.com/jobs/view/3998201</span>
              <span className="text-emerald-400">● Extension Active</span>
            </div>

            <div className="space-y-2">
              <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 text-[10px] font-mono">LINKEDIN JOB POSTING</span>
              <h2 className="text-xl font-bold text-white">AI Backend Engineer</h2>
              <p className="text-xs text-slate-400">OpenAI • San Francisco, CA (Remote)</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2 text-xs text-slate-300">
              <h4 className="font-semibold text-white">About the Role</h4>
              <p>
                We are seeking an AI Backend Engineer to scale our distributed RAG inference pipelines, optimize FastAPI service orchestration, and build low-latency Redis caching layers.
              </p>
              <h4 className="font-semibold text-white pt-2">Requirements:</h4>
              <ul className="list-disc list-inside space-y-1 text-slate-400">
                <li>Strong mastery of Python and FastAPI</li>
                <li>Experience with RAG & Vector Databases</li>
                <li>Production containerization with Docker</li>
                <li>High-concurrency caching with Redis</li>
              </ul>
            </div>
          </div>

          {/* Actual Extension Panel Overlay */}
          <div className="col-span-12 md:col-span-6 bg-[#060812] flex flex-col overflow-hidden">
            
            {/* Extension Tab Bar */}
            <div className="flex items-center justify-between border-b border-white/10 p-2 bg-white/5 shrink-0 font-mono text-xs">
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex-1 py-2 px-1 text-center rounded-lg transition-all ${
                  activeTab === 'profile'
                    ? 'bg-purple-600/30 text-purple-300 border border-purple-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                1. Profile
              </button>
              <button
                onClick={() => setActiveTab('match')}
                className={`flex-1 py-2 px-1 text-center rounded-lg transition-all ${
                  activeTab === 'match'
                    ? 'bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                2. Job Match
              </button>
              <button
                onClick={() => setActiveTab('interview')}
                className={`flex-1 py-2 px-1 text-center rounded-lg transition-all ${
                  activeTab === 'interview'
                    ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                3. Interview
              </button>
            </div>

            {/* Extension Content Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* TAB 1: PROFILE ANALYZED */}
              {activeTab === 'profile' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-mono text-emerald-400 uppercase">PROFILE ANALYZED ✓</span>
                    </div>
                    <span className="text-xs font-mono text-slate-400">Garvit Sharma</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block">PROFILE READINESS</span>
                      <span className="text-2xl font-bold text-purple-400 font-display">73%</span>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      High Potential
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono text-slate-400 block">BEST RECOMMENDED ROLES:</span>
                    <ul className="space-y-1.5 text-xs text-slate-200 font-medium">
                      <li className="p-2 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                        <span>Frontend Developer</span>
                        <span className="text-emerald-400 font-mono">88% Match</span>
                      </li>
                      <li className="p-2 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                        <span>AI Software Engineer</span>
                        <span className="text-cyan-400 font-mono">78% Match</span>
                      </li>
                      <li className="p-2 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between">
                        <span>Full Stack Developer</span>
                        <span className="text-purple-400 font-mono">82% Match</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => setActiveTab('match')}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Job Detection</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* TAB 2: JOB DETECTED & MATCH */}
              {activeTab === 'match' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-mono text-cyan-400 uppercase">JOB DETECTED</span>
                    </div>
                    <span className="text-xs font-mono text-white font-bold">OpenAI</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-300 block">TARGET ROLE MATCH</span>
                      <span className="text-3xl font-extrabold text-cyan-400 font-display">78%</span>
                    </div>
                    <div className="text-right text-xs font-mono">
                      <span className="text-emerald-400 block">✓ 3 Matched</span>
                      <span className="text-rose-400 block">✕ 2 Gaps</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono text-slate-400 block">SKILL GAP ANALYSIS:</span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
                        ✓ Python
                      </div>
                      <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
                        ✓ FastAPI
                      </div>
                      <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
                        ✓ RAG
                      </div>
                      <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono">
                        ✕ Docker
                      </div>
                      <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono col-span-2">
                        ✕ Redis
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('interview')}
                    className="w-full py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/50"
                  >
                    <BrainCircuit className="w-4 h-4" />
                    <span>Start Tailored AI Interview</span>
                  </button>
                </div>
              )}

              {/* TAB 3: INTERVIEW SESSION */}
              {activeTab === 'interview' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-xs font-mono text-emerald-400 uppercase">LIVE AI SESSION</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300">
                      Adaptive Mode
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block mb-1">QUESTION 1 OF 5:</span>
                    <p className="font-medium">
                      "How would you optimize FastAPI worker processes and Redis caching to minimize p99 latency during traffic spikes?"
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-white/10 font-mono text-xs text-slate-400">
                    Candidate typing simulated response...
                  </div>

                  <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs space-y-1">
                    <span className="text-[10px] font-mono text-purple-300 uppercase block">WHY THIS QUESTION?</span>
                    <p className="text-slate-300 text-[11px]">
                      Job explicitly lists high concurrency FastAPI & Redis caching as core requirements.
                    </p>
                  </div>

                  <button
                    onClick={onClose}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Finish Demo Session</span>
                  </button>
                </div>
              )}

            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
