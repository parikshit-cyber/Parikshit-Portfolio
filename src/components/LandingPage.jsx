/**
 * LandingPage.jsx — Portfolio Hub
 *
 * The gateway to all of Parikshit's portfolios. Visitors choose which
 * domain to explore (Cybersecurity, Social Media, or AI Engineer).
 *
 * Features:
 *   • Animated particle-network canvas background
 *   • Radial gradient overlays for visual depth
 *   • Three portfolio cards with per-card accent colours and hover effects
 *   • Staggered fade-in animations on card mount
 */

import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Megaphone, Brain, ArrowRight, Sparkles } from 'lucide-react';

// ─── Portfolio Definitions ────────────────────────────────
// Each object describes a portfolio card — its routing, copy, and colour scheme.

const portfolios = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'SOC Analyst • Digital Forensics • AppSec',
    description:
      'Explore my cybersecurity journey — certifications, threat analysis tools, OSINT capabilities, and real-world incident response experience.',
    icon: Shield,
    route: '/cybersecurity',
    accentColor: '#00FFD1',
    accentColorRGB: '0, 255, 209',
    gradientFrom: '#00FFD1',
    gradientTo: '#00D4FF',
    bgPattern: 'cyber',
  },
  {
    id: 'social-media',
    title: 'Social Media & Marketing',
    subtitle: 'Digital Strategy • Content • Growth',
    description:
      'Discover my digital marketing expertise — social media campaigns, content strategy, brand building, and audience growth tactics.',
    icon: Megaphone,
    route: '/social-media',
    accentColor: '#D946EF',
    accentColorRGB: '217, 70, 239',
    gradientFrom: '#D946EF',
    gradientTo: '#EC4899',
    bgPattern: 'social',
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    subtitle: 'Machine Learning • Deep Learning • LLMs',
    description:
      'Dive into my AI engineering work — machine learning models, neural networks, natural language processing, and intelligent automation.',
    icon: Brain,
    route: '/ai-engineer',
    accentColor: '#F59E0B',
    accentColorRGB: '245, 158, 11',
    gradientFrom: '#F59E0B',
    gradientTo: '#EF4444',
    bgPattern: 'ai',
  },
];

// ─── Component ────────────────────────────────────────────

const LandingPage = () => {
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  // ── Animated particle-network background ──────────────
  // Creates floating dots that drift around the viewport.
  // When two particles are close enough (<120 px) a faint
  // connecting line is drawn between them.

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    // Resize canvas to always match the viewport
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed 80 particles with random positions, velocities, and sizes
    const particles = [];
    const PARTICLE_COUNT = 80;
    const CONNECTION_DISTANCE = 120; // px — max distance to draw a line

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    // Main render loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        // Move particle & bounce off edges
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Draw dot
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
        ctx.fill();

        // Draw connection lines to nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particle.x - particles[j].x;
          const dy = particle.y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < CONNECTION_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 * (1 - distance / CONNECTION_DISTANCE)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // ── Render ────────────────────────────────────────────

  return (
    <div className="landing-page min-h-screen bg-black relative overflow-hidden">
      {/* Particle canvas — sits behind everything */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Radial gradient overlays — one per portfolio accent colour */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[radial-gradient(circle,rgba(0,255,209,0.06)_0%,transparent_70%)]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.06)_0%,transparent_70%)]" />
        <div className="absolute top-[30%] right-[20%] w-[40%] h-[40%] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.04)_0%,transparent_70%)]" />
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 z-0 grid-background opacity-40" />

      {/* ─── Main Content ─────────────────────────────── */}
      <div className="relative z-10 min-h-screen flex flex-col">

        {/* Header / Title */}
        <header className="pt-10 pb-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#00FFD1] animate-pulse" />
            <span className="font-mono text-xs tracking-[4px] text-[rgba(255,255,255,0.4)] uppercase">
              Portfolio Hub
            </span>
            <Sparkles className="w-5 h-5 text-[#00FFD1] animate-pulse" />
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-3">
            <span className="text-white">PARIKSHIT</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00FFD1] via-[#D946EF] to-[#F59E0B]">
              SINGH BAGHEL
            </span>
          </h1>

          <p className="text-[rgba(255,255,255,0.5)] text-base md:text-lg max-w-xl mx-auto font-light">
            Choose a portfolio to explore my work
          </p>
        </header>

        {/* Portfolio Cards Grid */}
        <div className="flex-1 flex items-center justify-center px-4 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl w-full">
            {portfolios.map((portfolio, index) => {
              const Icon = portfolio.icon;

              return (
                <button
                  key={portfolio.id}
                  onClick={() => navigate(portfolio.route)}
                  className="portfolio-card group relative text-left"
                  style={{
                    '--card-accent': portfolio.accentColor,
                    '--card-accent-rgb': portfolio.accentColorRGB,
                    '--card-gradient-from': portfolio.gradientFrom,
                    '--card-gradient-to': portfolio.gradientTo,
                    animationDelay: `${index * 150}ms`,
                  }}
                >
                  {/* Glow halo behind the card on hover */}
                  <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-b from-[var(--card-gradient-from)] to-[var(--card-gradient-to)] opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-sm" />

                  {/* Card body */}
                  <div className="relative bg-[#0a0a0a] border border-[rgba(255,255,255,0.08)] rounded-xl p-8 h-full flex flex-col group-hover:border-[rgba(var(--card-accent-rgb),0.4)] transition-all duration-500 overflow-hidden">

                    {/* Background decoration — radial glow in top-right corner */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[radial-gradient(circle,rgba(var(--card-accent-rgb),0.08)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    {/* Icon */}
                    <div className="relative mb-6">
                      <div className="w-14 h-14 rounded-lg bg-[rgba(var(--card-accent-rgb),0.1)] border border-[rgba(var(--card-accent-rgb),0.2)] flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(var(--card-accent-rgb),0.3)] transition-all duration-500">
                        <Icon className="w-7 h-7" style={{ color: portfolio.accentColor }} />
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h2 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-[var(--card-accent)] transition-colors duration-300">
                      {portfolio.title}
                    </h2>
                    <p className="text-xs font-mono tracking-wider mb-4 uppercase" style={{ color: portfolio.accentColor, opacity: 0.7 }}>
                      {portfolio.subtitle}
                    </p>
                    <p className="text-[rgba(255,255,255,0.5)] text-sm leading-relaxed mb-8 flex-1">
                      {portfolio.description}
                    </p>

                    {/* Call-to-action */}
                    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--card-accent)] group-hover:gap-4 transition-all duration-300">
                      <span>Enter Portfolio</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>

                    {/* Bottom accent line */}
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--card-accent)] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <footer className="pb-6 text-center">
          <p className="text-[rgba(255,255,255,0.25)] text-xs font-mono">
            © 2026 Parikshit Singh Baghel — All Rights Reserved
          </p>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
