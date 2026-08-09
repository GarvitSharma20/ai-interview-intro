import React, { useState } from 'react';
import { Play, Check, ChevronRight, Sparkles, UserCheck, Briefcase, BrainCircuit, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GuidedDemoSection({ onOpenExtensionModal }) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { title: 'Install & Open Profile', desc: 'Candidate installs extension and opens hiring platform profile.', icon: UserCheck },
    { title: 'Profile Extraction', desc: 'InterviewOS parses profile DOM data into structured candidate intelligence.', icon: Sparkles },
    { title: 'Open Target Job', desc: 'Candidate navigates to a job posting (e.g. OpenAI AI Backend Engineer).', icon: Briefcase },
    { title: 'Compute Match & Gaps', desc: 'Instant 78% match calculation highlighting Docker & Redis gaps.', icon: Briefcase },
    { title: 'Adaptive Interview', desc: 'Conducts live technical mock interview with adaptive follow-up probing.', icon: BrainCircuit },
    { title: 'Executive PDF Report', desc: 'Generates verified PDF report & recruiter summary with readiness score.', icon: FileText }
  ];

  return (
    <section id="demo" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-purple-400 bg-purple-950/60 border border-purple-500/30">
          <Play className="w-3.5 h-3.5 fill-purple-400" />
          <span>INTERACTIVE SYSTEM DEMO</span>
        </div>

        <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
          See InterviewOS in Action. <br />
          <span className="text-purple-400">Step-by-Step Experience.</span>
        </h2>

        <p className="text-slate-300 text-base font-sans">
          Click through the interactive workflow below or launch the full extension simulator.
        </p>
      </div>

      {/* Stepper Navigation Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
        {steps.map((step, idx) => {
          const isActive = currentStep === idx;
          return (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`p-3 rounded-2xl text-left border font-mono text-xs transition-all ${
                isActive
                  ? 'bg-purple-600/30 border-purple-500 text-white shadow-lg shadow-purple-950/60'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
              }`}
            >
              <span className="text-[9px] text-purple-400 block font-bold uppercase">STAGE {idx + 1}</span>
              <span className="font-semibold text-white block mt-1 line-clamp-1">{step.title}</span>
            </button>
          );
        })}
      </div>

      {/* Step Active Viewer Box */}
      <div className="ios-glass p-8 rounded-3xl space-y-6 border border-purple-500/30">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3 font-mono">
                <span className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 font-bold flex items-center justify-center">
                  {currentStep + 1}
                </span>
                <h3 className="font-bold text-xl text-white font-sans">{steps[currentStep].title}</h3>
              </div>
              <span className="text-xs font-mono text-emerald-400">● Simulated Pipeline</span>
            </div>

            <p className="text-sm text-slate-300 font-sans leading-relaxed">
              {steps[currentStep].desc}
            </p>

            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep((prev) => (prev + 1) % steps.length)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-all flex items-center gap-2 font-mono"
              >
                <span>Next Stage</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenExtensionModal}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition-all flex items-center gap-2 font-mono"
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Launch Full Extension Simulator</span>
              </button>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}
