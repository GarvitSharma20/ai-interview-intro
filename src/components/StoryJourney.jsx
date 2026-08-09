import React, { useState } from 'react';
import {
  UserCheck,
  Briefcase,
  GitBranch,
  BrainCircuit,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Info,
  Layers,
  ArrowRight,
  TrendingUp,
  Cpu,
  Terminal,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StoryJourney() {
  // Modal state for "How is match calculated?"
  const [showMatchInfoModal, setShowMatchInfoModal] = useState(false);

  // Interactive interview simulator state
  const [candidateResponse, setCandidateResponse] = useState(
    'We can use async endpoints with FastAPI, Uvicorn worker threads, Gunicorn process management, and Redis for distributed caching.'
  );
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  const handleEvaluateAnswer = () => {
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      setIsEvaluated(true);
    }, 1200);
  };

  return (
    <div id="story-container" className="relative z-10 py-20 space-y-32">
      
      {/* ==============================================================
          SECTION 1 — UNDERSTAND ME (Profile Intelligence)
      ============================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Story Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-purple-400 bg-purple-950/60 border border-purple-500/30">
              <UserCheck className="w-3.5 h-3.5" />
              <span>STEP 1 — CANDIDATE INTELLIGENCE</span>
            </div>
            
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
              First, InterviewOS <br />
              <span className="text-purple-400">understands YOU.</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              When you browse hiring platforms like LinkedIn, InterviewOS analyzes your candidate profile in real time. It extracts key evidence from your headline, experience, projects, and skills to build a high-resolution candidate intelligence profile.
            </p>

            {/* Unified Multi-Profile Signals */}
            <div className="pt-2">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-3">
                UNIFIED MULTI-SOURCE INTELLIGENCE:
              </span>
              <div className="flex flex-wrap gap-3">
                <div className="ios-glass px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  <span>LinkedIn Profile</span>
                </div>
                <div className="ios-glass px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>GitHub Repositories</span>
                </div>
                <div className="ios-glass px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>Portfolio Projects</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product UI Display (iOS Glass Card) */}
          <div className="lg:col-span-6">
            <div className="ios-glass p-6 sm:p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Card Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-purple-950/50">
                    GS
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">Garvit Sharma</h3>
                    <p className="text-xs text-slate-400">Frontend Developer & AI Engineer</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Profile Readiness</span>
                  <span className="text-2xl font-extrabold text-purple-400 font-display">73%</span>
                </div>
              </div>

              {/* Skill Matrix */}
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono text-slate-400 block mb-2">EXTRACTED SKILL EVIDENCE</span>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'FastAPI', 'Python', 'TypeScript', 'RAG'].map((skill) => (
                      <span key={skill} className="px-3 py-1 rounded-lg text-xs font-medium text-purple-200 bg-purple-500/15 border border-purple-500/30">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono text-slate-400 block">EXPERIENCE HIGHLIGHTS</span>
                    <span className="text-sm font-semibold text-white mt-1 block">3 Featured Projects</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono text-slate-400 block">ACADEMIC BACKGROUND</span>
                    <span className="text-sm font-semibold text-white mt-1 block">B.Tech Computer Science</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* ==============================================================
          SECTION 2 & 3 — UNDERSTAND THE JOB & MATCH SCORE
      ============================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Card (Job Match UI) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="ios-glass p-6 sm:p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Job Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">TARGET ROLE DETECTED</span>
                  <h3 className="font-bold text-xl text-white mt-0.5">AI Backend Engineer</h3>
                  <p className="text-xs text-slate-400">OpenAI • Full-Time</p>
                </div>
                
                {/* Match Score Circle */}
                <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-cyan-950/50 border border-cyan-500/30">
                  <span className="text-3xl font-extrabold text-cyan-400 font-display">78%</span>
                  <span className="text-[9px] font-mono text-cyan-300 uppercase">Job Match</span>
                </div>
              </div>

              {/* Skill Overlap Breakdown */}
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-slate-400">MATCHED COMPETENCIES</span>
                    <span className="text-xs text-emerald-400 font-mono">3/5 Matched</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'FastAPI', 'RAG'].map((skill) => (
                      <span key={skill} className="px-3 py-1 rounded-lg text-xs font-medium text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-slate-400">CRITICAL SKILL GAPS</span>
                    <span className="text-xs text-rose-400 font-mono">2 Gaps Identified</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Docker', 'Redis'].map((skill) => (
                      <span key={skill} className="px-3 py-1 rounded-lg text-xs font-medium text-rose-300 bg-rose-500/15 border border-rose-500/30 flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Insight Callout */}
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-start gap-3">
                  <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <p>
                    "You are strong in <strong>Python</strong> and <strong>FastAPI</strong>, but <strong>Docker</strong> and <strong>Redis</strong> are the biggest gaps for this specific role."
                  </p>
                </div>

                {/* Info button */}
                <button
                  onClick={() => setShowMatchInfoModal(true)}
                  className="w-full py-2 text-xs font-mono text-slate-400 hover:text-cyan-300 flex items-center justify-center gap-2 hover:bg-white/5 rounded-lg transition-all"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                  <span>ⓘ How is this match score calculated?</span>
                </button>
              </div>

            </div>
          </div>

          {/* Text Story Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-500/30">
              <Briefcase className="w-3.5 h-3.5" />
              <span>STEP 2 & 3 — JOB MATCH & SKILL GAPS</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
              Then, it detects the job & <br />
              <span className="text-cyan-400">calculates your fit.</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              When you open any job posting, InterviewOS parses the requirements automatically. It overlays your candidate intelligence onto the role's prerequisites to highlight exact skill overlaps and critical technical gaps before you submit an application.
            </p>
          </div>

        </div>
      </section>


      {/* ==============================================================
          SECTION 4 & 5 — PERSONALIZED ADAPTIVE AI INTERVIEW
      ============================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>STEP 4 & 5 — ADAPTIVE INTERVIEW ENGINE</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
            Not a Question Generator. <br />
            <span className="text-emerald-400">An Adaptive Technical Interviewer.</span>
          </h2>

          <p className="text-slate-300 text-base">
            InterviewOS doesn't ask generic predefined questions. It synthesizes your profile, the job's gaps, and curriculum RAG context to ask tailored architectural questions that adapt to every response you give.
          </p>
        </div>

        {/* Interactive Question Card UI */}
        <div className="max-w-4xl mx-auto">
          <div className="ios-glass p-6 sm:p-8 rounded-3xl space-y-6 relative overflow-hidden">
            
            {/* Question Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Terminal className="w-4 h-4" />
                <span>INTERVIEWOS ADAPTIVE SESSION</span>
              </div>
              <span className="px-3 py-1 rounded-full text-[10px] font-mono text-purple-300 bg-purple-500/20 border border-purple-500/30">
                Focus: Concurrency & System Design
              </span>
            </div>

            {/* Generated Question */}
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">TAILORED QUESTION GENERATED:</span>
              <p className="text-base sm:text-lg font-semibold text-white leading-snug">
                "Your FastAPI service receives 10,000 concurrent requests per minute. How would you design the architecture to handle this load without dropping requests?"
              </p>
            </div>

            {/* Interactive Candidate Answer Input */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono text-slate-300 block">YOUR RESPONSE:</label>
                <span className="text-[10px] font-mono text-slate-500">Live Simulation</span>
              </div>

              <textarea
                value={candidateResponse}
                onChange={(e) => setCandidateResponse(e.target.value)}
                rows={3}
                className="w-full bg-slate-950/80 border border-white/15 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-colors font-mono resize-none"
              />

              <div className="flex justify-end">
                <button
                  onClick={handleEvaluateAnswer}
                  disabled={isThinking}
                  className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg shadow-emerald-950/40 flex items-center gap-2"
                >
                  {isThinking ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin text-emerald-200" />
                      <span>Evaluating Answer...</span>
                    </>
                  ) : (
                    <>
                      <BrainCircuit className="w-4 h-4" />
                      <span>Evaluate & Adapt Follow-up</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* AI Real-time Evaluation Results */}
            {isEvaluated && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-6 border-t border-white/10 space-y-6"
              >
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono text-slate-400 block">TECHNICAL DEPTH</span>
                    <span className="text-lg font-bold text-emerald-400 font-display">8.4 / 10</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono text-slate-400 block">ARCHITECTURE</span>
                    <span className="text-lg font-bold text-cyan-400 font-display">7.8 / 10</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono text-slate-400 block">REASONING</span>
                    <span className="text-lg font-bold text-purple-400 font-display">8.9 / 10</span>
                  </div>
                </div>

                {/* Adaptive Follow-up Triggered */}
                <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-purple-300 uppercase tracking-wider block">ADAPTIVE FOLLOW-UP GENERATED:</span>
                    <p className="text-sm font-semibold text-white mt-1">
                      "You mentioned Redis caching. How would Redis handle rate limiting specifically during traffic spikes, and what eviction policy would you configure?"
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

          </div>
        </div>
      </section>


      {/* ==============================================================
          SECTION 6 & 7 — EXPLAINABLE AI & AI THINKING TIMELINE
      ============================================================== */}
      <section id="explainable-ai" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Explainable AI Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-amber-400 bg-amber-950/60 border border-amber-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>STEP 6 — EXPLAINABLE AI ENGINE</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
              Every question has a reason. <br />
              <span className="text-amber-400">No Black Boxes.</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              InterviewOS is transparent. For every question generated during your session, you can open the <strong>"Why This Question?"</strong> drawer to see the exact AI reasoning factors.
            </p>

            <div className="ios-glass p-6 rounded-2xl space-y-3">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block">WHY THIS QUESTION?</span>
              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Job requires: FastAPI (High Priority)</span>
                </li>
                <li className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Candidate lists: FastAPI in profile</span>
                </li>
                <li className="flex items-center gap-2 text-amber-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Previous answer: Lacked deployment & concurrency strategy</span>
                </li>
                <li className="flex items-center gap-2 text-cyan-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Curriculum: RAG knowledge base recommends deployment probing</span>
                </li>
              </ul>
            </div>
          </div>

          {/* AI Thinking Timeline */}
          <div className="lg:col-span-6">
            <div className="ios-glass p-6 sm:p-8 rounded-3xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <Cpu className="w-5 h-5 text-purple-400 animate-pulse" />
                <h3 className="font-bold text-base text-white">REAL-TIME AI THINKING TIMELINE</h3>
              </div>

              <div className="space-y-4">
                {[
                  { step: 'Reading Job Description', status: 'Completed', color: 'text-emerald-400', border: 'border-emerald-500' },
                  { step: 'Retrieving Candidate Context', status: 'Completed', color: 'text-emerald-400', border: 'border-emerald-500' },
                  { step: 'Retrieving Curriculum Knowledge', status: 'Completed', color: 'text-emerald-400', border: 'border-emerald-500' },
                  { step: 'Evaluating Previous Answer', status: 'Completed', color: 'text-emerald-400', border: 'border-emerald-500' },
                  { step: 'Planning Adaptive Follow-up', status: 'Completed', color: 'text-emerald-400', border: 'border-emerald-500' },
                  { step: 'Generating Personalized Question', status: 'In Progress', color: 'text-purple-400', border: 'border-purple-500 animate-pulse' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-xs font-mono p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-slate-200 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full bg-current ${item.color}`} />
                      {item.step}
                    </span>
                    <span className={`font-semibold ${item.color}`}>{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ==============================================================
          MATCH CALCULATION EXPLAINER MODAL
      ============================================================== */}
      <AnimatePresence>
        {showMatchInfoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="ios-glass max-w-lg w-full p-6 rounded-3xl space-y-4 relative border border-cyan-500/30"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-cyan-400" />
                  How is the Match Score calculated?
                </h3>
                <button
                  onClick={() => setShowMatchInfoModal(false)}
                  className="text-slate-400 hover:text-white p-1"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-300 leading-relaxed font-mono">
                <p>
                  InterviewOS uses a dual semantic vector distance calculation:
                </p>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-cyan-400 block font-semibold">1. Evidence-Based Overlap (60% Weight)</span>
                  <p>Evaluates verified skill tokens from profile projects and work experience against explicit job requirements.</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-purple-400 block font-semibold">2. Semantic Relevance (40% Weight)</span>
                  <p>Analyzes overall role similarity using Gemini embeddings across technical domain depth and architectural experience.</p>
                </div>
                <p className="text-[10px] text-slate-400 italic">
                  Note: The match score provides a practical readiness index to identify critical study topics before applying.
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowMatchInfoModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 transition-colors"
                >
                  Got It
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
