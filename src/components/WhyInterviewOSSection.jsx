import React, { useState } from 'react';
import { CheckCircle2, XCircle, Sparkles, ArrowRight, Zap, Target, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhyInterviewOSSection() {
  const [activeTab, setActiveTab] = useState('with');

  const comparisonData = [
    {
      feature: 'Job Discovery & Parsing',
      without: 'Manual scrolling, guessing key requirements from long job descriptions.',
      with: 'Instant DOM parsing of skills, competencies, and missing gaps on LinkedIn/ATS.',
    },
    {
      feature: 'Interview Preparation',
      without: 'Generic LeetCode practice unrelated to the target company culture.',
      with: 'Personalized adaptive AI mock interview targeted directly at identified skill gaps.',
    },
    {
      feature: 'AI Transparency',
      without: 'Black-box generic chatbots giving unexplainable advice.',
      with: 'Transparent "Why Was This Question Generated?" reasoning context drawer.',
    },
    {
      feature: 'Feedback & Readiness',
      without: 'Vague rejection emails with zero actionable candidate feedback.',
      with: 'Self-assembling Executive PDF report with 88% readiness score & STRONG HIRE badge.',
    },
  ];

  return (
    <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-purple-300 ios-glass-pill">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>WORKFLOW TRANSFORMER</span>
        </div>

        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
          TRADITIONAL HIRING VS <br />
          <span className="text-cyan-400">THE INTERVIEWOS LAYER.</span>
        </h2>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-sans">
          Stop applying blindly. Understand how InterviewOS transforms job search into a targeted interview-readiness experience.
        </p>
      </div>

      {/* Comparison Matrix Card UI */}
      <div className="ios-glass p-6 sm:p-10 rounded-3xl space-y-8 relative overflow-hidden border border-white/10">
        
        {/* Toggle Pills for Responsive Mobile */}
        <div className="flex justify-center md:hidden mb-6">
          <div className="ios-glass-pill p-1 rounded-2xl flex gap-1 font-mono text-xs">
            <button
              onClick={() => setActiveTab('with')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'with' ? 'bg-purple-600 text-white font-bold' : 'text-slate-400'
              }`}
            >
              With InterviewOS
            </button>
            <button
              onClick={() => setActiveTab('without')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'without' ? 'bg-rose-950 text-rose-300 font-bold' : 'text-slate-400'
              }`}
            >
              Traditional
            </button>
          </div>
        </div>

        <div className="hidden md:grid grid-cols-12 gap-6 pb-4 border-b border-white/10 font-mono text-xs text-slate-400 uppercase tracking-widest">
          <div className="col-span-4">WORKFLOW DIMENSION</div>
          <div className="col-span-4 text-rose-400">TRADITIONAL PROCESS</div>
          <div className="col-span-4 text-cyan-400">WITH INTERVIEWOS</div>
        </div>

        <div className="space-y-6">
          {comparisonData.map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 items-center hover:border-purple-500/30 transition-all font-sans"
            >
              <div className="md:col-span-4 font-mono font-semibold text-white text-sm flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-400 shrink-0" />
                <span>{row.feature}</span>
              </div>

              <div
                className={`md:col-span-4 text-xs text-slate-300 space-y-1 ${
                  activeTab === 'without' ? 'block' : 'hidden md:block'
                }`}
              >
                <div className="flex items-start gap-2 text-rose-300">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{row.without}</span>
                </div>
              </div>

              <div
                className={`md:col-span-4 text-xs text-slate-200 space-y-1 ${
                  activeTab === 'with' ? 'block' : 'hidden md:block'
                }`}
              >
                <div className="flex items-start gap-2 text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{row.with}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
