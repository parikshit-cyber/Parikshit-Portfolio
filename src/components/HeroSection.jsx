/**
 * HeroSection.jsx — Cybersecurity Portfolio Hero
 *
 * The opening section visitors see — a full-viewport hero with:
 *   • "Available for Hire" status badge
 *   • Name, title, and animated typing summary
 *   • Terminal-style mini-window with profile text
 *   • Stat counters (bugs reported, domains tracked, certifications)
 *   • 3D Spline scene on the right (desktop only)
 *   • Scroll-down indicator
 */

import React, { useEffect, useState } from 'react';
import { ChevronDown, Shield, Lock } from 'lucide-react';
import { profileData, stats } from '../data/mock';
import Spline from '@splinetool/react-spline';

const HeroSection = ({ onTerminalClick }) => {
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  const fullText = profileData.summary;

  // ── Typing animation ─────────────────────────────────
  // Characters appear one by one at 20 ms intervals, mimicking
  // someone typing in a terminal. A separate interval blinks
  // the cursor at 500 ms.

  useEffect(() => {
    let charIndex = 0;

    const typingInterval = setInterval(() => {
      if (charIndex < fullText.length) {
        setTypedText(fullText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 20);

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, [fullText]);

  return (
    <section className="min-h-screen relative flex items-center grid-background">
      {/* Scan line effect — a thin neon bar scrolling vertically */}
      <div className="scan-line"></div>

      {/* Gradient overlay fading into solid black at the bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ─── Left Column: Text Content ────────── */}
          <div className="space-y-8">

            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-[rgba(0,255,209,0.3)] bg-[rgba(0,255,209,0.05)]">
              <span className="w-2 h-2 bg-[#00FFD1] rounded-full animate-pulse"></span>
              <span className="font-mono text-xs text-[#00FFD1] tracking-wider">
                AVAILABLE FOR HIRE
              </span>
            </div>

            {/* Name & title */}
            <div>
              <p className="font-mono text-[#00FFD1] text-sm tracking-[0.3em] mb-3">
                // CYBERSECURITY PROFESSIONAL
              </p>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-4">
                {profileData.name.split(' ').map((word, i) => (
                  <span
                    key={i}
                    className={i === 0 ? 'text-[#00FFD1] glow-text-subtle' : 'text-white'}
                  >
                    {word}{' '}
                  </span>
                ))}
              </h1>

              <h2 className="text-xl lg:text-2xl text-[rgba(255,255,255,0.7)] font-light">
                {profileData.tagline}
              </h2>
            </div>

            {/* Terminal-style summary */}
            <div className="terminal-window max-w-xl">
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500"></div>
                <div className="terminal-dot bg-yellow-500"></div>
                <div className="terminal-dot bg-green-500"></div>
                <span className="font-mono text-xs text-[rgba(255,255,255,0.5)] ml-3">
                  about.sh
                </span>
              </div>

              <div className="p-4 font-mono text-sm text-[rgba(255,255,255,0.8)] leading-relaxed">
                <span className="text-[#00FFD1]">$ cat</span> profile.txt
                <br />
                <span className="text-[rgba(255,255,255,0.6)] mt-2 block">
                  {typedText}
                  <span
                    className={`inline-block w-2 h-4 bg-[#00FFD1] ml-1 ${
                      showCursor ? 'opacity-100' : 'opacity-0'
                    }`}
                  ></span>
                </span>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <button onClick={onTerminalClick} className="btn-cyber flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Try Live Tools
              </button>

              <a href="#contact" className="btn-cyber-outline flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Get In Touch
              </a>
            </div>

            {/* Quick stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-[rgba(255,255,255,0.1)]">
              {stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="text-2xl lg:text-3xl font-bold text-[#00FFD1] glow-text-subtle">
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono text-[rgba(255,255,255,0.5)] mt-1 tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Right Column: 3D Spline Scene ────── */}
          <div className="hidden lg:block relative">
            <div className="w-full h-[600px] relative overflow-visible">
              <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-[#00FFD1]" />
      </div>
    </section>
  );
};

export default HeroSection;
