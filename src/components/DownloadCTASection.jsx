import React from 'react';
import { Download, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

export default function DownloadCTASection() {
  const downloadUrl = 'https://interviewext.vercel.app/';

  return (
    <section id="download" className="relative z-10 py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center space-y-10">
      
      <div className="ios-glass p-10 sm:p-16 rounded-3xl relative overflow-hidden border border-purple-500/30 shadow-2xl">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full ios-glass-pill text-xs font-mono text-cyan-300 border border-cyan-500/30">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>READY TO INTERVIEW BEFORE YOU APPLY?</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight">
            DON'T JUST APPLY FOR THE JOB. <br />
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent glow-text-purple">
              KNOW IF YOU'RE READY FOR IT.
            </span>
          </h2>

          <p className="text-base sm:text-xl text-slate-300 font-medium max-w-2xl mx-auto font-sans">
            Your profile. Your target role. Your AI interview.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href={downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 transition-all shadow-xl shadow-purple-950/60 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download className="w-5 h-5" />
              <span>GET INTERVIEWOS</span>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-sm text-slate-200 ios-glass hover:bg-white/10 transition-all flex items-center justify-center gap-3 border border-white/15 font-mono"
            >
              <GithubIcon className="w-5 h-5" />
              <span>VIEW GITHUB</span>
            </a>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Manifest V3 Compliant
            </span>
            <span>•</span>
            <span>Free & Open Source</span>
            <span>•</span>
            <span>FastAPI + Gemini RAG</span>
          </div>

        </div>

      </div>

    </section>
  );
}
