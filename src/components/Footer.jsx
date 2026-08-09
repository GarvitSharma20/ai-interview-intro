import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8 bg-[#020305] font-mono text-xs text-slate-400">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="InterviewOS Logo" className="w-6 h-6 object-contain" />
          <span className="font-bold text-white font-display">INTERVIEWOS</span>
          <span className="text-[10px] text-purple-400 bg-purple-500/15 px-2.5 py-0.5 rounded-full border border-purple-500/30">
            v1.2 AI Intelligence Layer
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400">
          <a href="#product" className="hover:text-white transition-colors">Product</a>
          <a href="#story-journey" className="hover:text-white transition-colors">Flow</a>
          <a href="#explainable-ai" className="hover:text-white transition-colors">Explainable AI</a>
          <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
            <GithubIcon className="w-4 h-4" />
            <span>GitHub Repository</span>
          </a>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Manifest V3 Compliant • Privacy First</span>
        </div>

      </div>
    </footer>
  );
}
