import React from 'react';
import { Download, ArrowDown, Sparkles, ShieldCheck, Zap, Layers, Cpu, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ onOpenExtensionModal, isIntroComplete }) {
  // Platform social proof logos
  const platforms = [
    { name: 'LinkedIn Jobs', tag: 'Native Extension Layer' },
    { name: 'Greenhouse ATS', tag: 'DOM Requirement Parser' },
    { name: 'Lever Careers', tag: 'Competency Mapper' },
    { name: 'Workday', tag: 'Enterprise Assessment' },
    { name: 'Ashby HQ', tag: 'AI Candidate Copilot' },
    { name: 'Taleo', tag: 'Auto Match Analysis' },
  ];
  const interviewUrl = 'https://interviewext.vercel.app/';

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 z-10 amphora-grid-bg">
      
      {/* Background Radial Text Scrim Overlay */}
      <div className="absolute inset-0 text-scrim pointer-events-none" />

      {/* Ambient Radial Glow Fields */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[350px] bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8 my-auto">
        
        {/* Eyebrow Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isIntroComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full ios-glass-pill text-xs font-mono text-purple-300 border border-purple-500/30"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>INTERVIEWOS / THE AI INTERVIEW LAYER</span>
        </motion.div>

        {/* Large Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={isIntroComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.03]"
        >
          THE AI INTERVIEW <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent glow-text-purple">
            LAYER FOR EVERY HIRING PLATFORM.
          </span>
        </motion.h1>

        {/* Clear 3-Second Value Proposition Statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isIntroComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-xl font-medium text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans"
        >
          InterviewOS sits on top of hiring platforms like LinkedIn to extract job requirements, analyze your verified evidence, and conduct an adaptive AI mock interview before you apply.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isIntroComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <a
            href={interviewUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 transition-all shadow-xl shadow-purple-950/60 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Download className="w-5 h-5" />
            <span>GET INTERVIEWOS EXTENSION</span>
          </a>

          <button
            onClick={onOpenExtensionModal}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium text-sm text-slate-200 ios-glass hover:bg-white/10 transition-all flex items-center justify-center gap-3 border border-white/15 font-mono"
          >
            <Cpu className="w-5 h-5 text-purple-400" />
            <span>LAUNCH EXTENSION SIMULATOR</span>
          </button>
        </motion.div>

        {/* Social Proof Platform Integration Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isIntroComplete ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="pt-8 overflow-hidden max-w-4xl mx-auto border-t border-white/10"
        >
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-4">
            WORKS NATIVELY ACROSS TOP HIRING PLATFORMS
          </div>

          <div className="relative overflow-hidden py-2">
            <div className="animate-marquee flex items-center gap-8 font-mono text-xs text-slate-300">
              {[...platforms, ...platforms].map((platform, idx) => (
                <div key={idx} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="font-semibold text-white">{platform.name}</span>
                  <span className="text-[9px] text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded-full">{platform.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Downward Scroll Indicator */}
        <div className="pt-6 flex flex-col items-center justify-center text-slate-400 text-xs font-mono gap-2">
          <span>SCROLL TO TRAVEL THROUGH THE SYSTEM</span>
          <ArrowDown className="w-4 h-4 text-purple-400 animate-bounce" />
        </div>

      </div>
    </section>
  );
}
