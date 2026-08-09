import React, { useState } from 'react';
import { Cpu, Server, Database, Layers, ShieldCheck, Terminal, ArrowRight, Activity, Code2, Sparkles } from 'lucide-react';

export default function ArchitectureAndTechSection() {
  const [selectedComponent, setSelectedComponent] = useState('extension');

  const componentsData = {
    extension: {
      title: 'Chrome Extension Layer',
      tech: 'React 18 + TypeScript + Manifest V3',
      role: 'Attaches directly to hiring platform DOM (LinkedIn, GitHub). Extracts candidate profile data and job description requirements in real time without breaking page context.',
      tag: 'Frontend Injection'
    },
    contentscript: {
      title: 'Content Script DOM Parser',
      tech: 'DOM Parser + MutationObserver',
      role: 'Monitors dynamic SPA page changes. Detects job postings, company info, and candidate headers while safeguarding candidate data privacy.',
      tag: 'Browser DOM Engine'
    },
    fastapi: {
      title: 'FastAPI Backend Orchestrator',
      tech: 'Python 3.11 + FastAPI + Pydantic',
      role: 'High-performance async backend handling profile vectorization, job requirement parsing, session management, and AI interview orchestration.',
      tag: 'Backend Core'
    },
    gemini: {
      title: 'Google Gemini Intelligence',
      tech: 'Google Gemini 1.5 Pro / Flash',
      role: 'Generates tailored technical interview questions, evaluates candidate responses across 3 dimensions, and formulates adaptive follow-up probing.',
      tag: 'LLM Intelligence'
    },
    rag: {
      title: 'RAG Knowledge Engine',
      tech: 'LangChain + Qdrant Vector DB',
      role: 'Retrieves technical curriculum benchmarks, architectural standards, and company-specific interview expectations to inform question selection.',
      tag: 'Vector Knowledge'
    },
    redis: {
      title: 'Session & Cache Engine',
      tech: 'Redis + Asyncio',
      role: 'Stores real-time interview state, past answer history, and skill evaluation scores for sub-millisecond adaptive follow-up decision making.',
      tag: 'Cache Store'
    }
  };

  const active = componentsData[selectedComponent];

  return (
    <section id="architecture" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-500/30">
          <Server className="w-3.5 h-3.5" />
          <span>CONNECTED COMPUTATIONAL ARCHITECTURE</span>
        </div>

        <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
          Production-Grade AI Pipeline. <br />
          <span className="text-cyan-400">Connected System Network.</span>
        </h2>

        <p className="text-slate-300 text-base font-sans">
          InterviewOS is engineered for enterprise reliability: Chrome Manifest V3 frontend, async FastAPI backend, and Gemini RAG orchestration.
        </p>
      </div>


      {/* Connected Architecture Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Interactive Architecture Flow Diagram */}
        <div className="lg:col-span-7 ios-glass p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              SYSTEM NODE NETWORK
            </span>
            <span>Click node to inspect</span>
          </div>

          <div className="space-y-4 font-mono text-xs">
            
            {/* Flow Row 1: Extension & Content Script */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSelectedComponent('extension')}
                className={`p-4 rounded-2xl text-left border transition-all ${
                  selectedComponent === 'extension'
                    ? 'bg-purple-600/25 border-purple-500 text-white shadow-lg shadow-purple-950/50'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span className="text-[9px] text-purple-400 block font-bold uppercase">Frontend Layer</span>
                <span className="font-bold text-sm block mt-0.5">Chrome Extension</span>
                <span className="text-[10px] text-slate-400 block">React + Manifest V3</span>
              </button>

              <button
                onClick={() => setSelectedComponent('contentscript')}
                className={`p-4 rounded-2xl text-left border transition-all ${
                  selectedComponent === 'contentscript'
                    ? 'bg-purple-600/25 border-purple-500 text-white shadow-lg shadow-purple-950/50'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span className="text-[9px] text-purple-400 block font-bold uppercase">DOM Injection</span>
                <span className="font-bold text-sm block mt-0.5">Content Script</span>
                <span className="text-[10px] text-slate-400 block">DOM Parser</span>
              </button>
            </div>

            <div className="flex justify-center text-slate-600 font-bold">↓ WebSockets / Async REST API ↓</div>

            {/* Flow Row 2: FastAPI Backend */}
            <button
              onClick={() => setSelectedComponent('fastapi')}
              className={`w-full p-4 rounded-2xl text-left border transition-all ${
                selectedComponent === 'fastapi'
                  ? 'bg-cyan-600/25 border-cyan-500 text-white shadow-lg shadow-cyan-950/50'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-cyan-400 block font-bold uppercase">Backend Orchestrator</span>
                  <span className="font-bold text-sm block mt-0.5">FastAPI Python Server</span>
                  <span className="text-[10px] text-slate-400 block">Async Pydantic Pipelines</span>
                </div>
                <Server className="w-5 h-5 text-cyan-400" />
              </div>
            </button>

            <div className="flex justify-center text-slate-600 font-bold">↙ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↓ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘</div>

            {/* Flow Row 3: Gemini, RAG, Redis */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setSelectedComponent('gemini')}
                className={`p-3 rounded-2xl text-left border transition-all ${
                  selectedComponent === 'gemini'
                    ? 'bg-emerald-600/25 border-emerald-500 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span className="text-[8px] text-emerald-400 block font-bold uppercase">LLM ENGINE</span>
                <span className="font-bold text-xs block">Google Gemini</span>
              </button>

              <button
                onClick={() => setSelectedComponent('rag')}
                className={`p-3 rounded-2xl text-left border transition-all ${
                  selectedComponent === 'rag'
                    ? 'bg-emerald-600/25 border-emerald-500 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span className="text-[8px] text-emerald-400 block font-bold uppercase">VECTOR RAG</span>
                <span className="font-bold text-xs block">Qdrant DB</span>
              </button>

              <button
                onClick={() => setSelectedComponent('redis')}
                className={`p-3 rounded-2xl text-left border transition-all ${
                  selectedComponent === 'redis'
                    ? 'bg-emerald-600/25 border-emerald-500 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span className="text-[8px] text-emerald-400 block font-bold uppercase">SESSION CACHE</span>
                <span className="font-bold text-xs block">Redis Store</span>
              </button>
            </div>

          </div>
        </div>


        {/* Node Inspector Card */}
        <div className="lg:col-span-5 ios-glass p-6 sm:p-8 rounded-3xl flex flex-col justify-between border border-cyan-500/30">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono">
              <span className="text-xs text-cyan-400 uppercase tracking-widest">{active.tag}</span>
              <Cpu className="w-5 h-5 text-cyan-400" />
            </div>

            <h3 className="font-bold text-2xl text-white">{active.title}</h3>
            <div className="inline-block px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
              {active.tech}
            </div>

            <p className="text-sm text-slate-300 leading-relaxed font-sans pt-2">
              {active.role}
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>Status: Verified Pipeline</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Active System Node
            </span>
          </div>
        </div>

      </div>

    </section>
  );
}
