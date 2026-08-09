import React, { useState, useEffect } from 'react';
import { Download, Cpu, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenExtensionModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('product');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ['product', 'story-journey', 'explainable-ai', 'architecture', 'guided-demo'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Product', href: '#product', id: 'product' },
    { name: 'Intelligence Flow', href: '#story-journey', id: 'story-journey' },
    { name: 'Explainable AI', href: '#explainable-ai', id: 'explainable-ai' },
    { name: 'Architecture', href: '#architecture', id: 'architecture' },
    { name: 'Interactive Demo', href: '#guided-demo', id: 'guided-demo' },
  ];
  const interviewUrl = 'https://interviewext.vercel.app/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3 ios-glass border-b border-white/10' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#product" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="InterviewOS Logo"
            className="w-8 h-8 object-contain mix-blend-screen rounded-full group-hover:scale-105 transition-transform"
            style={{ clipPath: 'circle(46% at 50% 50%)' }}
          />
          <div className="flex flex-col">
            <span className="font-display font-bold text-base text-white tracking-wider">INTERVIEWOS</span>
            <span className="text-[9px] font-mono text-purple-400 -mt-1 tracking-widest">AI INTERVIEW LAYER</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 ios-glass-pill px-4 py-1.5 rounded-full border border-white/10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs font-mono transition-colors rounded-full ${
                  isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-purple-500/20 border border-purple-500/40 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenExtensionModal}
            className="px-3.5 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center gap-2"
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            <span>Launch Simulator</span>
          </button>

          <a
            href={interviewUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg shadow-purple-950/50 flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Get InterviewOS</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300"
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden ios-glass border-b border-white/10 overflow-hidden px-4 py-6 space-y-4 font-mono text-xs"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-300 hover:text-white py-1 border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenExtensionModal();
                }}
                className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 flex items-center justify-center gap-2"
              >
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>Launch Simulator</span>
              </button>

              <a
                href={interviewUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Get InterviewOS Extension</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
