import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import IntroExperience from './components/IntroExperience';
import PersistentWorldCanvas from './components/3d/PersistentWorldCanvas';
import CustomCursor from './components/3d/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContinuousStoryFlow from './components/ContinuousStoryFlow';
import ArchitectureAndTechSection from './components/ArchitectureAndTechSection';
import WhyInterviewOSSection from './components/WhyInterviewOSSection';
import FeaturesAndPrivacySection from './components/FeaturesAndPrivacySection';
import GuidedDemoSection from './components/GuidedDemoSection';
import DownloadCTASection from './components/DownloadCTASection';
import Footer from './components/Footer';
import ExtensionSimulatorModal from './components/ExtensionSimulatorModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Sparkles } from 'lucide-react';

export default function App() {
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isIntroComplete, setIsIntroComplete] = useState(false);
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  // Initialize Lenis Smooth Scroll & Track Scroll Position for Sticky CTA
  useEffect(() => {
    if (!isIntroComplete) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      if (window.scrollY > 600) {
        setShowStickyCTA(true);
      } else {
        setShowStickyCTA(false);
      }
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isIntroComplete]);

  return (
    <div className="relative min-h-screen bg-[#020305] text-slate-100 font-sans selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden">
      
      {/* 1. Persistent 3D WebGL World Canvas (Background) */}
      <PersistentWorldCanvas />

      {/* 2. Full-Screen Cinematic Boot Loading Screen */}
      <AnimatePresence mode="wait">
        {!isIntroComplete && (
          <IntroExperience key="intro" onComplete={() => setIsIntroComplete(true)} />
        )}
      </AnimatePresence>

      {/* 3. Main Product Website (Appears AFTER Loading Completes) */}
      {isIntroComplete && (
        <motion.div
          key="main-website"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10"
        >
          {/* Custom Intelligence Field Cursor */}
          <CustomCursor />

          {/* Minimal Transparent Navbar with Scroll-Spy & Mobile Menu */}
          <Navbar onOpenExtensionModal={() => setIsSimulatorOpen(true)} />

          {/* Main Hero Section with Platform Integration Marquee */}
          <div id="product">
            <Hero
              onOpenExtensionModal={() => setIsSimulatorOpen(true)}
              isIntroComplete={isIntroComplete}
            />
          </div>

          {/* Continuous Story Flow */}
          <ContinuousStoryFlow />

          {/* System Architecture Living Node Visualizer */}
          <ArchitectureAndTechSection />

          {/* Why InterviewOS (Workflow Comparison Matrix) */}
          <WhyInterviewOSSection />

          {/* Feature Grid & Manifest V3 Privacy Disclosure */}
          <FeaturesAndPrivacySection />

          {/* Guided Interactive Product Demo */}
          <GuidedDemoSection onOpenExtensionModal={() => setIsSimulatorOpen(true)} />

          {/* Closing CTA */}
          <DownloadCTASection />

          {/* Footer */}
          <Footer />

          {/* Persistent Non-Intrusive Sticky CTA Pill */}
          <AnimatePresence>
            {showStickyCTA && (
              <motion.a
                href="#download"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="fixed bottom-6 right-6 z-40 px-5 py-3 rounded-full ios-glass border border-purple-500/40 text-xs font-semibold text-white shadow-2xl hover:scale-105 transition-all flex items-center gap-2.5 font-mono"
              >
                <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                <span>Get Extension</span>
                <Download className="w-3.5 h-3.5 text-cyan-400" />
              </motion.a>
            )}
          </AnimatePresence>

          {/* Chrome Extension Simulator Overlay Window */}
          <ExtensionSimulatorModal
            isOpen={isSimulatorOpen}
            onClose={() => setIsSimulatorOpen(false)}
          />
        </motion.div>
      )}

    </div>
  );
}
