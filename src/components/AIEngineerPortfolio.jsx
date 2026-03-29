/**
 * AIEngineerPortfolio.jsx — AI Engineer Portfolio (Coming Soon)
 *
 * A visually polished placeholder page for the upcoming AI / ML
 * portfolio. Includes a floating brain icon, "Coming Soon" badge,
 * teaser cards for planned content areas (ML Models, Neural Nets,
 * Data Pipelines, Automation), and a CTA to go back to the hub.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, Cpu, Database, Network, Workflow, Sparkles } from 'lucide-react';

/** Teaser items shown as mini-cards hinting at upcoming content */
const TEASER_ITEMS = [
  { icon: Cpu,      label: 'ML Models' },
  { icon: Network,  label: 'Neural Nets' },
  { icon: Database, label: 'Data Pipelines' },
  { icon: Workflow, label: 'Automation' },
];

// ─── Component ────────────────────────────────────────────

const AIEngineerPortfolio = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">

      {/* ─── Background Effects ───────────────────── */}
      <div className="absolute inset-0">
        <div className="absolute top-[-15%] right-[15%] w-[60%] h-[60%] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.08)_0%,transparent_70%)]" />
        <div className="absolute bottom-[-15%] left-[10%] w-[50%] h-[50%] rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.06)_0%,transparent_70%)]" />
      </div>
      <div className="absolute inset-0 grid-background opacity-30" />

      {/* ─── Content ──────────────────────────────── */}
      <div className="relative z-10 min-h-screen flex flex-col">

        {/* Back navigation */}
        <nav className="p-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[rgba(255,255,255,0.5)] hover:text-[#F59E0B] transition-colors duration-300 group"
            aria-label="Back to portfolio hub"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-mono">Back to Home</span>
          </button>
        </nav>

        {/* Hero — centred coming-soon message */}
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center max-w-3xl">

            {/* Floating brain icon */}
            <div className="mb-8 flex justify-center">
              <div className="w-24 h-24 rounded-2xl bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.25)] flex items-center justify-center coming-soon-float">
                <Brain className="w-12 h-12 text-[#F59E0B]" />
              </div>
            </div>

            {/* "Coming Soon" badge */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#F59E0B] animate-pulse" />
              <span className="font-mono text-xs tracking-[4px] text-[rgba(245,158,11,0.6)] uppercase">
                Coming Soon
              </span>
              <Sparkles className="w-4 h-4 text-[#F59E0B] animate-pulse" />
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              AI{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] to-[#EF4444]">
                Engineer
              </span>
            </h1>

            <p className="text-[rgba(255,255,255,0.5)] text-lg mb-12 max-w-lg mx-auto">
              This portfolio is under construction. Exciting AI/ML projects, models, and research coming soon.
            </p>

            {/* Teaser cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-12">
              {TEASER_ITEMS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="p-4 rounded-lg bg-[rgba(245,158,11,0.05)] border border-[rgba(245,158,11,0.12)] flex flex-col items-center gap-2"
                >
                  <Icon className="w-5 h-5 text-[#F59E0B] opacity-60" />
                  <span className="text-xs text-[rgba(255,255,255,0.4)] font-mono">{label}</span>
                </div>
              ))}
            </div>

            {/* CTA — navigate back to the hub */}
            <button
              onClick={() => navigate('/')}
              className="px-8 py-3 bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] transition-all duration-300 hover:scale-105"
            >
              ← Explore Other Portfolios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIEngineerPortfolio;
