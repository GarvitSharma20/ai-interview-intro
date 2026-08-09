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
  FileText,
  Award,
  Download,
  Copy,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function ContinuousStoryFlow() {
  // Modal state for match math
  const [showMatchInfoModal, setShowMatchInfoModal] = useState(false);

  // Interactive adaptive interview state
  const [candidateResponse, setCandidateResponse] = useState(
    'We can use async endpoints with FastAPI, Uvicorn worker processes, Gunicorn process management, and Redis for distributed caching.'
  );
  const [isEvaluated, setIsEvaluated] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  // Report action state
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleEvaluateAnswer = () => {
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      setIsEvaluated(true);
    }, 1200);
  };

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
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    setTimeout(() => setDownloading(false), 1500);
  };

  return (
    <div id="story-journey" className="relative z-10 py-24 space-y-44">
      
      {/* ==============================================================
          1. FIRST, INTERVIEWOS UNDERSTANDS YOU.
      ============================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-purple-300 ios-glass-pill">
            <UserCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>PROFILE INTELLIGENCE</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            FIRST, INTERVIEWOS <br />
            <span className="text-purple-400">UNDERSTANDS YOU.</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans">
            InterviewOS extracts verified evidence from your profile, repositories, and projects to construct a high-resolution candidate intelligence graph.
          </p>
        </div>

        {/* Profile Card UI */}
        <div className="max-w-3xl mx-auto">
          <div className="ios-glass p-6 sm:p-8 rounded-3xl relative overflow-hidden">
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-xl text-white shadow-xl">
                  GS
                </div>
                <div>
                  <h3 className="font-bold text-xl text-white">Garvit Sharma</h3>
                  <p className="text-xs text-slate-400 font-mono">Frontend Developer & AI Engineer</p>
                </div>
              </div>
              <div className="text-right font-mono">
                <span className="text-[10px] uppercase text-slate-400 block">Profile Readiness</span>
                <span className="text-3xl font-extrabold text-purple-400 font-display">73%</span>
              </div>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div>
                <span className="text-slate-400 text-[10px] uppercase tracking-widest block mb-2">VERIFIED EVIDENCE TOKENS</span>
                <div className="flex flex-wrap gap-2">
                  {['React', 'FastAPI', 'Python', 'TypeScript', 'RAG'].map((skill) => (
                    <span key={skill} className="px-3.5 py-1.5 rounded-xl text-purple-200 bg-purple-500/15 border border-purple-500/30 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">MULTI-SOURCE SIGNAL</span>
                  <span className="text-xs font-semibold text-white mt-1 block">LinkedIn + GitHub Unified</span>
                </div>
                <div className="bg-white/5 p-3.5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">ACADEMIC BACKGROUND</span>
                  <span className="text-xs font-semibold text-white mt-1 block">B.Tech Computer Science</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ==============================================================
          2. THEN IT UNDERSTANDS THE OPPORTUNITY.
      ============================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-cyan-300 ios-glass-pill">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>JOB INTELLIGENCE</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            THEN IT UNDERSTANDS <br />
            <span className="text-cyan-400">THE OPPORTUNITY.</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans">
            InterviewOS automatically detects the job posting, parses the requirements, and maps them directly onto your candidate intelligence.
          </p>
        </div>

        {/* Job Card UI */}
        <div className="max-w-3xl mx-auto">
          <div className="ios-glass p-6 sm:p-8 rounded-3xl relative overflow-hidden">
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">TARGET ROLE DETECTED</span>
                <h3 className="font-bold text-2xl text-white mt-0.5">AI Backend Engineer</h3>
                <p className="text-xs text-slate-400 font-mono">OpenAI • Full-Time</p>
              </div>

              <div className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-cyan-950/60 border border-cyan-500/40 font-mono">
                <span className="text-3xl font-extrabold text-cyan-400 font-display">78%</span>
                <span className="text-[9px] text-cyan-300 uppercase">Match Score</span>
              </div>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-[10px]">MATCHED COMPETENCIES</span>
                  <span className="text-emerald-400 font-semibold">3/5 Matched</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'FastAPI', 'RAG'].map((skill) => (
                    <span key={skill} className="px-3.5 py-1.5 rounded-xl text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-[10px]">CRITICAL SKILL GAPS</span>
                  <span className="text-rose-400 font-semibold">2 Gaps Identified</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Docker', 'Redis'].map((skill) => (
                    <span key={skill} className="px-3.5 py-1.5 rounded-xl text-rose-300 bg-rose-500/15 border border-rose-500/30 flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-rose-400" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-start gap-3 font-sans">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <p>
                  "You are strong in <strong>Python</strong> and <strong>FastAPI</strong>, but <strong>Docker</strong> and <strong>Redis</strong> are the biggest gaps for this specific role."
                </p>
              </div>

              <button
                onClick={() => setShowMatchInfoModal(true)}
                className="w-full py-2 text-[11px] font-mono text-slate-400 hover:text-cyan-300 flex items-center justify-center gap-2 hover:bg-white/5 rounded-lg transition-all"
              >
                <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                <span>ⓘ How is this match score calculated?</span>
              </button>
            </div>

          </div>
        </div>
      </section>


      {/* ==============================================================
          3. THEN IT INTERVIEWS YOU.
      ============================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-emerald-300 ios-glass-pill">
            <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
            <span>ADAPTIVE INTERVIEW</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            THEN IT <br />
            <span className="text-emerald-400">INTERVIEWS YOU.</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans">
            Not a static question generator. InterviewOS conducts an adaptive technical mock interview tailored specifically to your target role gaps.
          </p>
        </div>

        {/* Question Card UI */}
        <div className="max-w-4xl mx-auto">
          <div className="ios-glass p-6 sm:p-8 rounded-3xl space-y-6 relative overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Terminal className="w-4 h-4" />
                <span>ADAPTIVE INTERVIEW SESSION</span>
              </div>
              <span className="px-3 py-1 rounded-full text-[10px] font-mono text-purple-300 bg-purple-500/20 border border-purple-500/30">
                Focus: Concurrency & System Design
              </span>
            </div>

            <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-2">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">TAILORED QUESTION GENERATED:</span>
              <p className="text-base sm:text-lg font-semibold text-white leading-snug">
                "Your FastAPI service receives 10,000 concurrent requests per minute. How would you design the architecture to handle this load without dropping requests?"
              </p>
            </div>

            <div className="space-y-3 font-mono">
              <div className="flex items-center justify-between">
                <label className="text-xs text-slate-300 block">YOUR RESPONSE:</label>
                <span className="text-[10px] text-slate-500">Live Interactive Input</span>
              </div>

              <textarea
                value={candidateResponse}
                onChange={(e) => setCandidateResponse(e.target.value)}
                rows={3}
                className="w-full bg-slate-950/90 border border-white/15 rounded-xl p-4 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/50 transition-colors font-mono resize-none"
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

            {isEvaluated && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-6 border-t border-white/10 space-y-6"
              >
                <div className="grid grid-cols-3 gap-4 text-center font-mono">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[9px] text-slate-400 block">TECHNICAL DEPTH</span>
                    <span className="text-lg font-bold text-emerald-400 font-display">8.4 / 10</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[9px] text-slate-400 block">ARCHITECTURE</span>
                    <span className="text-lg font-bold text-cyan-400 font-display">7.8 / 10</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-[9px] text-slate-400 block">REASONING</span>
                    <span className="text-lg font-bold text-purple-400 font-display">8.9 / 10</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex items-start gap-3 font-mono">
                  <TrendingUp className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-purple-300 uppercase tracking-wider block">ADAPTIVE FOLLOW-UP GENERATED:</span>
                    <p className="text-xs font-semibold text-white mt-1">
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
          4. AND IT KNOWS WHY IT ASKED.
      ============================================================== */}
      <section id="explainable-ai" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-amber-300 ios-glass-pill">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>EXPLAINABLE AI</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              AND IT KNOWS <br />
              <span className="text-amber-400">WHY IT ASKED.</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed font-sans">
              No black boxes. For every question generated during your session, you can open the <strong>"Why This Question?"</strong> drawer to inspect exact contextual factors.
            </p>

            <div className="ios-glass p-6 rounded-2xl space-y-3 font-mono text-xs">
              <span className="text-amber-400 uppercase tracking-wider block text-[10px]">CONTEXTUAL REASONING FACTORS:</span>
              <ul className="space-y-2 text-slate-300">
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
                  <span>Previous answer: Lacked concurrency strategy</span>
                </li>
                <li className="flex items-center gap-2 text-cyan-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Curriculum: RAG knowledge base recommends deployment probing</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="ios-glass p-6 sm:p-8 rounded-3xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4 font-mono">
                <Cpu className="w-5 h-5 text-purple-400 animate-pulse" />
                <h3 className="font-bold text-base text-white">REAL-TIME AI THINKING TIMELINE</h3>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {[
                  { step: 'Reading Job Description', status: 'Completed', color: 'text-emerald-400' },
                  { step: 'Retrieving Candidate Context', status: 'Completed', color: 'text-emerald-400' },
                  { step: 'Retrieving Curriculum Knowledge', status: 'Completed', color: 'text-emerald-400' },
                  { step: 'Evaluating Previous Answer', status: 'Completed', color: 'text-emerald-400' },
                  { step: 'Planning Adaptive Follow-up', status: 'Completed', color: 'text-emerald-400' },
                  { step: 'Generating Personalized Question', status: 'In Progress', color: 'text-purple-400 animate-pulse' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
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
          5. FINALLY, IT TELLS YOU HOW READY YOU ARE.
      ============================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-purple-300 ios-glass-pill">
            <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
            <span>INTERVIEW READINESS & REPORT</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            FINALLY, IT TELLS YOU <br />
            <span className="text-purple-400">HOW READY YOU ARE.</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans">
            Assembling your interview evidence into a verified Executive Report with actionable readiness insights.
          </p>

          <div className="ios-glass p-6 sm:p-8 rounded-3xl mt-8">
            <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
              <div className="px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>FASTAPI ✓</span>
              </div>
              <span className="text-slate-600 hidden sm:inline">→</span>

              <div className="px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>LANGGRAPH ✓</span>
              </div>
              <span className="text-slate-600 hidden sm:inline">→</span>

              <div className="px-4 py-2.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-200 font-semibold flex items-center gap-2 shadow-lg shadow-purple-950/50">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-ping" />
                <span>RAG ARCHITECTURE ●</span>
              </div>
              <span className="text-slate-600 hidden sm:inline">→</span>

              <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-500" />
                <span>DOCKER ○</span>
              </div>
              <span className="text-slate-600 hidden sm:inline">→</span>

              <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-500" />
                <span>REDIS ○</span>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Report UI */}
        <div className="max-w-4xl mx-auto">
          <div className="ios-glass p-8 sm:p-10 rounded-3xl space-y-8 relative overflow-hidden border border-purple-500/30">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-white/10 gap-4 font-mono">
              <div>
                <span className="text-xs text-purple-400 uppercase tracking-widest block">INTERVIEWOS VERIFIED REPORT</span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1">
                  EXECUTIVE INTERVIEW REPORT
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Target Role: OpenAI • AI Backend Engineer</p>
              </div>

              <div className="px-4 py-2 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 font-bold text-xs tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>RECOMMENDATION: STRONG HIRE</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                <span className="text-[9px] text-slate-400 block">JOB MATCH</span>
                <span className="text-3xl font-extrabold text-cyan-400 font-display mt-1 block">92%</span>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                <span className="text-[9px] text-slate-400 block">INTERVIEW READINESS</span>
                <span className="text-3xl font-extrabold text-emerald-400 font-display mt-1 block">88%</span>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                <span className="text-[9px] text-slate-400 block">TECHNICAL DEPTH</span>
                <span className="text-3xl font-extrabold text-purple-400 font-display mt-1 block">92%</span>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                <span className="text-[9px] text-slate-400 block">ARCHITECTURE</span>
                <span className="text-3xl font-extrabold text-amber-400 font-display mt-1 block">89%</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-emerald-400 uppercase block">TOP STRENGTH</span>
                <span className="text-sm font-semibold text-white block">System Architecture</span>
                <p className="text-xs text-slate-400 font-sans">Demonstrated solid understanding of async FastAPI endpoints and microservice scaling.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-amber-400 uppercase block">BIGGEST IMPROVEMENT</span>
                <span className="text-sm font-semibold text-white block">Docker Deployment</span>
                <p className="text-xs text-slate-400 font-sans">Needs hands-on practice with multi-stage Docker builds and container orchestrations.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-cyan-400 uppercase block">RECOMMENDED NEXT TOPIC</span>
                <span className="text-sm font-semibold text-white block">Redis Caching Strategies</span>
                <p className="text-xs text-slate-400 font-sans">Practice configuring Redis LRU eviction policies and distributed lock mechanisms.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-white/10 gap-4 font-mono">
              <div className="flex items-center gap-2 text-xs text-slate-400">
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
                  className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>{downloading ? 'Exporting PDF...' : 'Download PDF Report'}</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </section>


      {/* ==============================================================
          MATCH MATH MODAL
      ============================================================== */}
      <AnimatePresence>
        {showMatchInfoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="ios-glass max-w-lg w-full p-6 rounded-3xl space-y-4 relative border border-cyan-500/30 font-mono"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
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

              <div className="space-y-3 text-xs text-slate-300 leading-relaxed font-sans">
                <p>InterviewOS computes match using dual vector distance calculation:</p>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-cyan-400 block font-semibold font-mono">1. Evidence Overlap (60% Weight)</span>
                  <p className="text-slate-400">Evaluates verified skill tokens from profile projects and experience against job requirements.</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-purple-400 block font-semibold font-mono">2. Semantic Relevance (40% Weight)</span>
                  <p className="text-slate-400">Analyzes overall domain similarity using Gemini embeddings across technical depth and system design experience.</p>
                </div>
              </div>

              <div className="pt-2 flex justify-end font-mono">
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
