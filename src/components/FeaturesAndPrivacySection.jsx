import React from 'react';
import { ShieldCheck, Lock, EyeOff, Server, Terminal, Sparkles, CheckCircle2, Zap, Layers } from 'lucide-react';

export default function FeaturesAndPrivacySection() {
  const features = [
    { title: 'Chrome Extension Layer', desc: 'Manifest V3 compliant content script injecting native DOM overlays into LinkedIn job postings.' },
    { title: 'FastAPI Backend', desc: 'Asynchronous Python microservice handling candidate embeddings, job parsing, and prompt chaining.' },
    { title: 'Gemini 1.5 + RAG', desc: 'Dual-vector search retrieving relevant project evidence and technical curriculum context.' },
    { title: 'Explainable Reasoning', desc: 'Inspect exact contextual logic for why each technical mock question was generated.' },
    { title: 'Adaptive Interview Engine', desc: 'Questions dynamically adjust in difficulty based on candidate response depth and system design strategy.' },
    { title: 'Executive Report Export', desc: 'Self-assembling candidate report cards complete with 88% readiness scoring and PDF download.' },
  ];

  return (
    <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-20">
      
      {/* Feature Grid Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-cyan-300 ios-glass-pill">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>SYSTEM CAPABILITIES</span>
        </div>

        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
          BUILT FOR SPEED, PRECISION <br />
          <span className="text-purple-400">AND ABSOLUTE TRANSPARENCY.</span>
        </h2>
      </div>

      {/* 6-Grid Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="ios-glass p-6 rounded-3xl space-y-3 border border-white/10 hover:border-purple-500/40 transition-all hover:scale-[1.02]"
          >
            <div className="w-10 h-10 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 font-mono font-bold">
              0{idx + 1}
            </div>
            <h3 className="font-bold text-lg text-white font-display">{feature.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Distinct Dedicated Privacy & Security Trust Sub-Block */}
      <div className="ios-glass p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-emerald-500/30 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-emerald-300 bg-emerald-500/15 border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>PRIVACY FIRST ARCHITECTURE</span>
            </div>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-tight">
              YOUR DATA STAYS YOURS. ZERO DATA SALES.
            </h3>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              InterviewOS operates with conservative Chrome extension permissions. We parse target job text on active browser tabs without storing or selling your personal data.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <Lock className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-white block">activeTab DOM Scoping</span>
              <p className="text-[11px] text-slate-400 font-sans">Permissions restricted only to active hiring page DOM reads.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <EyeOff className="w-5 h-5 text-cyan-400" />
              <span className="font-bold text-white block">Zero Telemetry Trackers</span>
              <p className="text-[11px] text-slate-400 font-sans">No third-party analytics scripts, no cross-site user tracking.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <Server className="w-5 h-5 text-purple-400" />
              <span className="font-bold text-white block">Local Vector Cache</span>
              <p className="text-[11px] text-slate-400 font-sans">Candidate embeddings cached locally in encrypted session memory.</p>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
