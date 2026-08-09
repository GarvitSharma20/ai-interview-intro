import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function IntroExperience({ onComplete }) {
  const [shouldShow, setShouldShow] = useState(true);
  const [activeTooltip, setActiveTooltip] = useState(null);

  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const orbitalRingRef = useRef(null);
  const brandTitleRef = useRef(null);
  const brandSubRef = useRef(null);
  const statusRef = useRef(null);

  // Mouse Parallax Ref
  const parallaxBoxRef = useRef(null);

  // Environmental Metadata Signal refs
  const profileSignalRef = useRef(null);
  const jobSignalRef = useRef(null);
  const reasoningSignalRef = useRef(null);
  const interviewSignalRef = useRef(null);

  // SVG Data Streams ref
  const svgStreamsRef = useRef(null);

  useEffect(() => {
    // Accessibility: Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setShouldShow(false);
      onComplete();
      return;
    }

    // Master GSAP Cinematic 5-Second Timeline
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 1.08,
          duration: 0.5,
          ease: 'power3.inOut',
          onComplete: () => {
            setShouldShow(false);
            onComplete();
          }
        });
      }
    });

    // ----------------------------------------
    // 0.0 — 0.8 SEC: DEEP DARKNESS & MICROSCOPIC PARTICLES
    // ----------------------------------------
    tl.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.inOut' },
      0.0
    );

    // ----------------------------------------
    // 0.8 — 1.6 SEC: LOGO & ORBITAL RING RECONSTRUCTION
    // ----------------------------------------
    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.78, filter: 'blur(18px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' },
      0.8
    );
    tl.fromTo(
      orbitalRingRef.current,
      { opacity: 0, scale: 0.5, rotate: -45 },
      { opacity: 0.65, scale: 1, rotate: 0, duration: 1.0, ease: 'power2.out' },
      0.8
    );

    // ----------------------------------------
    // 1.2 — 2.0 SEC: BRAND TITLE EMERGENCE
    // ----------------------------------------
    tl.fromTo(
      brandTitleRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
      1.2
    );
    tl.fromTo(
      brandSubRef.current,
      { opacity: 0, y: 8 },
      { opacity: 0.85, y: 0, duration: 0.6, ease: 'power2.out' },
      1.8
    );

    // ----------------------------------------
    // 2.4 — 3.2 SEC: ENVIRONMENTAL DATA STREAMS CONVERGE
    // ----------------------------------------
    tl.fromTo(
      [
        profileSignalRef.current,
        jobSignalRef.current,
        reasoningSignalRef.current,
        interviewSignalRef.current
      ],
      { opacity: 0, y: 8 },
      { opacity: 0.75, y: 0, stagger: 0.1, duration: 0.6, ease: 'power2.out' },
      2.4
    );

    tl.fromTo(
      svgStreamsRef.current,
      { opacity: 0, strokeDashoffset: 400 },
      { opacity: 0.85, strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' },
      2.4
    );

    // ----------------------------------------
    // 3.2 — 4.0 SEC: INTELLIGENCE LAYER PEAK ILLUMINATION
    // ----------------------------------------
    tl.to(
      logoRef.current,
      { filter: 'drop-shadow(0 0 50px rgba(139, 92, 246, 0.95))', duration: 0.8, ease: 'sine.inOut' },
      3.2
    );
    tl.to(
      orbitalRingRef.current,
      { opacity: 0.9, scale: 1.12, borderColor: 'rgba(6, 182, 212, 0.75)', duration: 0.8 },
      3.2
    );

    // ----------------------------------------
    // 4.0 — 4.5 SEC: SYSTEM ONLINE STATUS
    // ----------------------------------------
    tl.fromTo(
      statusRef.current,
      { opacity: 0, y: 4 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      4.0
    );

    // ----------------------------------------
    // 4.5 — 5.0 SEC: CINEMATIC CAMERA PUSH INTO MAIN HERO
    // ----------------------------------------
    tl.to(
      logoRef.current,
      { scale: 1.35, opacity: 0, filter: 'blur(14px)', duration: 0.5, ease: 'power3.in' },
      4.5
    );
    tl.to(
      orbitalRingRef.current,
      { scale: 1.45, opacity: 0, duration: 0.5, ease: 'power3.in' },
      4.5
    );

    // Keydown Listener for Escape to Skip
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        tl.progress(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      tl.kill();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  // Spatial Mouse Parallax Effect
  const handleMouseMove = (e) => {
    if (!parallaxBoxRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    const rotX = ((clientY / innerHeight) - 0.5) * -12;
    const rotY = ((clientX / innerWidth) - 0.5) * 12;

    gsap.to(parallaxBoxRef.current, {
      rotateX: rotX,
      rotateY: rotY,
      duration: 0.6,
      ease: 'power1.out'
    });
  };

  const handleContainerClick = (e) => {
    if (e.target.closest('.interactive-signal')) return;
    setShouldShow(false);
    onComplete();
  };

  if (!shouldShow) return null;

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-50 bg-[#020305] flex flex-col items-center justify-center overflow-hidden opacity-0 select-none amphora-grid-bg cursor-pointer perspective-1000"
      title="Click anywhere or press Escape to skip intro"
    >
      {/* Volumetric Atmospheric Glow Fields */}
      <div className="absolute w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[190px] pointer-events-none" />
      <div className="absolute w-[550px] h-[550px] bg-cyan-600/10 rounded-full blur-[170px] pointer-events-none" />

      {/* Background Telemetry Logs (Monospace Overlay) */}
      <div className="absolute top-8 left-8 font-mono text-[9px] text-slate-600/80 space-y-1 hidden md:block pointer-events-none">
        <div>[0.2s] LOGIC_MATRIX_INITIALIZED</div>
        <div>[1.4s] PROFILE_GRAPH_EXTRACTED</div>
        <div>[2.8s] GEMINI_RAG_VECTOR_READY</div>
        <div>[4.2s] INTERVIEWOS_LAYER_ACTIVE</div>
      </div>

      <div className="absolute top-8 right-8 font-mono text-[9px] text-slate-600/80 text-right hidden md:block pointer-events-none">
        <div>LATENCY: 14ms • FPS: 60</div>
        <div>ENGINE: THREE.JS + GSAP</div>
        <div>SECURITY: MANIFEST_V3</div>
      </div>

      {/* Main 16:9 Parallax Container */}
      <div
        ref={parallaxBoxRef}
        className="relative flex flex-col items-center justify-center max-w-4xl w-full h-[550px] px-6 transform-gpu"
        style={{ transformStyle: 'preserve-3d' }}
      >
        
        {/* Converging Bezier Data Streams SVG */}
        <svg
          ref={svgStreamsRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-0 overflow-visible"
          viewBox="0 0 800 550"
        >
          <path
            d="M 180 150 C 260 150, 310 210, 370 255"
            fill="none"
            stroke="url(#profStreamAdv)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <path
            d="M 620 150 C 540 150, 490 210, 430 255"
            fill="none"
            stroke="url(#jobStreamAdv)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <path
            d="M 190 400 C 270 400, 320 340, 370 295"
            fill="none"
            stroke="url(#reasStreamAdv)"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <path
            d="M 610 400 C 530 400, 480 340, 430 295"
            fill="none"
            stroke="url(#intStreamAdv)"
            strokeWidth="2"
            strokeDasharray="5 3"
          />

          <defs>
            <linearGradient id="profStreamAdv" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="jobStreamAdv" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="reasStreamAdv" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="intStreamAdv" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>

        {/* Environmental 3D Typography Annotations with Interactive Tooltips */}
        <div
          ref={profileSignalRef}
          onMouseEnter={() => setActiveTooltip('PROFILE: Candidate LinkedIn + GitHub Evidence Vector')}
          onMouseLeave={() => setActiveTooltip(null)}
          className="interactive-signal absolute top-28 left-12 sm:left-24 opacity-0 text-[10px] font-mono tracking-widest text-purple-400 flex items-center gap-2 hover:text-purple-300 transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
          <span>PROFILE INTELLIGENCE</span>
        </div>

        <div
          ref={jobSignalRef}
          onMouseEnter={() => setActiveTooltip('JOB: Target Role Requirements & Competency Parser')}
          onMouseLeave={() => setActiveTooltip(null)}
          className="interactive-signal absolute top-28 right-12 sm:right-24 opacity-0 text-[10px] font-mono tracking-widest text-cyan-400 flex items-center gap-2 hover:text-cyan-300 transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>JOB INTELLIGENCE</span>
        </div>

        <div
          ref={reasoningSignalRef}
          onMouseEnter={() => setActiveTooltip('REASONING: Transparent Explainable AI Decision Engine')}
          onMouseLeave={() => setActiveTooltip(null)}
          className="interactive-signal absolute bottom-28 left-16 opacity-0 text-[9px] font-mono tracking-widest text-amber-400/90 hidden sm:flex items-center gap-2 hover:text-amber-300 transition-colors"
        >
          <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
          <span>AI REASONING</span>
        </div>

        <div
          ref={interviewSignalRef}
          onMouseEnter={() => setActiveTooltip('INTERVIEW: Real-Time Adaptive Mock Evaluator')}
          onMouseLeave={() => setActiveTooltip(null)}
          className="interactive-signal absolute bottom-28 right-16 opacity-0 text-[9px] font-mono tracking-widest text-emerald-400/90 hidden sm:flex items-center gap-2 hover:text-emerald-300 transition-colors"
        >
          <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
          <span>ADAPTIVE INTERVIEW</span>
        </div>

        {/* Hover Tooltip Overlay */}
        {activeTooltip && (
          <div className="absolute top-16 bg-slate-900/90 border border-white/20 text-xs font-mono text-purple-200 px-3.5 py-1.5 rounded-xl shadow-2xl backdrop-blur-md animate-fade-in pointer-events-none z-30">
            {activeTooltip}
          </div>
        )}

        {/* Hero Centerpiece: Authentic InterviewOS Logo (Pure Icon - No Black Box) */}
        <div className="relative flex items-center justify-center p-6">
          <div
            ref={orbitalRingRef}
            className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-purple-500/30 opacity-0 pointer-events-none shadow-[0_0_40px_rgba(139,92,246,0.25)]"
          />

          <img
            ref={logoRef}
            src="/logo.png"
            alt="InterviewOS Logo"
            className="w-44 h-44 sm:w-52 sm:h-52 object-contain opacity-0 mix-blend-screen filter contrast-125 brightness-110 rounded-full transition-all duration-500 z-10"
            style={{ clipPath: 'circle(44% at 50% 50%)' }}
          />
        </div>

        {/* Editorial Copy Sequence */}
        <div className="mt-4 text-center space-y-1 font-sans">
          <h2
            ref={brandTitleRef}
            className="text-xl sm:text-3xl font-display font-extrabold text-white tracking-wider uppercase opacity-0"
          >
            INTERVIEWOS
          </h2>
          <p
            ref={brandSubRef}
            className="text-xs sm:text-sm font-mono text-purple-300 tracking-widest uppercase opacity-0"
          >
            INTELLIGENCE LAYER
          </p>

          <div
            ref={statusRef}
            className="pt-2 opacity-0 text-[10px] font-mono text-emerald-400 flex items-center justify-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>SYSTEM ONLINE</span>
          </div>
        </div>

      </div>

      {/* Bottom Hint */}
      <div className="absolute bottom-6 text-[10px] font-mono text-slate-500 flex items-center gap-2">
        <span>PRESS ESCAPE OR CLICK ANYWHERE TO ENTER</span>
      </div>

    </div>
  );
}
