import React, { useState } from 'react';
import { Download, Copy, Check, Award, TrendingUp, Sparkles, FileText, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ExecutiveReportSection() {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleCopySummary = () => {
    const summaryText = `INTERVIEWOS EXECUTIVE REPORT
Candidate: Garvit Sharma
Target Role: AI Backend Engineer @ OpenAI
Job Match: 92% | Interview Readiness: 88%
Recommendation: STRONG HIRE
Top Strength: System Architecture
Key Improvement Area: Docker Deployment`;
    
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    setDownloading(true);
    
    // Trigger celebratory confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setDownloading(false);
    }, 1500);
  };

  return (
    <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-20">
      
      {/* ==============================================================
          LIVE INTERVIEW ROADMAP GRAPH
      ============================================================== */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-purple-400 bg-purple-950/60 border border-purple-500/30">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>STEP 8 — LIVE CURRICULUM ROADMAP</span>
        </div>

        <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
          Dynamic Preparation Path. <br />
          <span className="text-purple-400">Updates as you practice.</span>
        </h2>

        <p className="text-slate-300 text-base">
          As you answer questions, InterviewOS updates your live skill map, marking completed modules and unlocking upcoming skill gaps.
        </p>

        {/* Roadmap Nodes */}
        <div className="ios-glass p-6 sm:p-8 rounded-3xl mt-8">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-mono text-xs">
            <div className="px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>FASTAPI ✓</span>
            </div>

            <span className="text-slate-600 font-bold hidden sm:inline">→</span>

            <div className="px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>LANGGRAPH ✓</span>
            </div>

            <span className="text-slate-600 font-bold hidden sm:inline">→</span>

            <div className="px-4 py-2.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-200 font-semibold flex items-center gap-2 shadow-lg shadow-purple-950/50">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-ping" />
              <span>RAG ARCHITECTURE ●</span>
            </div>

            <span className="text-slate-600 font-bold hidden sm:inline">→</span>

            <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-500" />
              <span>DOCKER ○</span>
            </div>

            <span className="text-slate-600 font-bold hidden sm:inline">→</span>

            <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-500" />
              <span>REDIS ○</span>
            </div>
          </div>
        </div>
      </div>


      {/* ==============================================================
          EXECUTIVE INTERVIEW REPORT UI
      ============================================================== */}
      <div className="max-w-4xl mx-auto">
        <div className="ios-glass p-8 sm:p-10 rounded-3xl space-y-8 relative overflow-hidden border border-purple-500/30">
          
          <div className="absolute top-0 right-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Report Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-white/10 gap-4">
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block">INTERVIEWOS VERIFIED REPORT</span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1">
                EXECUTIVE INTERVIEW REPORT
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">Target Role: OpenAI • AI Backend Engineer</p>
            </div>

            {/* Recommendation Badge */}
            <div className="px-4 py-2 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 font-bold font-mono text-xs tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-950/60">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>RECOMMENDATION: STRONG HIRE</span>
            </div>
          </div>

          {/* Readiness Score Breakdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
              <span className="text-[10px] font-mono text-slate-400 block">JOB MATCH</span>
              <span className="text-3xl font-extrabold text-cyan-400 font-display mt-1 block">92%</span>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
              <span className="text-[10px] font-mono text-slate-400 block">INTERVIEW READINESS</span>
              <span className="text-3xl font-extrabold text-emerald-400 font-display mt-1 block">88%</span>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
              <span className="text-[10px] font-mono text-slate-400 block">TECHNICAL DEPTH</span>
              <span className="text-3xl font-extrabold text-purple-400 font-display mt-1 block">92%</span>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
              <span className="text-[10px] font-mono text-slate-400 block">ARCHITECTURE</span>
              <span className="text-3xl font-extrabold text-amber-400 font-display mt-1 block">89%</span>
            </div>
          </div>

          {/* Executive Summary Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase block">TOP STRENGTH</span>
              <span className="text-sm font-semibold text-white block">System Architecture</span>
              <p className="text-xs text-slate-400">Demonstrated solid understanding of async FastAPI endpoints and microservice scaling.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-[10px] font-mono text-amber-400 uppercase block">BIGGEST IMPROVEMENT</span>
              <span className="text-sm font-semibold text-white block">Docker Deployment</span>
              <p className="text-xs text-slate-400">Needs hands-on practice with multi-stage Docker builds and container orchestrations.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
              <span className="text-[10px] font-mono text-cyan-400 uppercase block">RECOMMENDED NEXT TOPIC</span>
              <span className="text-sm font-semibold text-white block">Redis Caching Strategies</span>
              <p className="text-xs text-slate-400">Practice configuring Redis LRU eviction policies and distributed lock mechanisms.</p>
            </div>
          </div>

          {/* Report Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-white/10 gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <FileText className="w-4 h-4 text-purple-400" />
              <span>Verified Session ID: #IOS-2026-8892</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={handleCopySummary}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition-all flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Summary Copied!' : 'Copy Recruiter Summary'}</span>
              </button>

              <button
                onClick={handleDownloadPDF}
                disabled={downloading}
                className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg shadow-purple-950/50 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Exporting PDF...' : 'Download PDF Report'}</span>
              </button>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
