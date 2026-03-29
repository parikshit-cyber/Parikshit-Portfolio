/**
 * ProjectsSection.jsx — Featured Security Projects
 *
 * Showcases cybersecurity projects in a two-column grid. Each card
 * includes an icon, title, description, key features (pill badges),
 * and tech stack tags — all wrapped in the signature cyber-card style.
 */

import React from 'react';
import { projects } from '../data/mock';
import { ExternalLink, Cpu, Lock, Globe, Server } from 'lucide-react';

// Cycle through project icons by index
const PROJECT_ICONS = [Cpu, Lock, Globe, Server];

/**
 * Returns a Lucide icon component for a project based on its index.
 * @param {number} index
 */
const getProjectIcon = (index) => {
  const Icon = PROJECT_ICONS[index % PROJECT_ICONS.length];
  return <Icon className="w-8 h-8" />;
};

// ─── Component ────────────────────────────────────────────

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-[#0a0a0a] relative">

      {/* Background grid pattern */}
      <div className="absolute inset-0 grid-background opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-title">// Featured Work</p>
          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            <span className="text-[#00FFD1]">&lt;</span>
            Security Projects
            <span className="text-[#00FFD1]">/&gt;</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.6)] mt-4 max-w-2xl mx-auto">
            Real-world cybersecurity tools and applications built to solve actual security challenges.
          </p>
        </div>

        {/* Project cards grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={project.id} className="cyber-card group overflow-hidden">

              {/* ─── Card Header: Icon + Demo Link ──── */}
              <div className="p-6 border-b border-[rgba(255,255,255,0.1)]">
                <div className="flex items-start justify-between">
                  <div className="w-16 h-16 flex items-center justify-center border border-[rgba(0,255,209,0.3)] bg-[rgba(0,255,209,0.05)] text-[#00FFD1] group-hover:bg-[rgba(0,255,209,0.1)] transition-all">
                    {getProjectIcon(index)}
                  </div>

                  <div className="flex gap-2">
                    {project.demo && (
                      <button className="w-10 h-10 flex items-center justify-center border border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.5)] hover:border-[#00FFD1] hover:text-[#00FFD1] transition-all">
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Title & description */}
                <h3 className="text-2xl font-bold mt-4 text-white group-hover:text-[#00FFD1] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[rgba(255,255,255,0.6)] mt-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* ─── Key Features ───────────────────── */}
              <div className="p-6 bg-[rgba(0,0,0,0.3)]">
                <h4 className="text-sm font-mono text-[#00FFD1] mb-3">// KEY FEATURES</h4>
                <div className="flex flex-wrap gap-2">
                  {project.features.map((feature, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-3 py-1 bg-[rgba(255,255,255,0.05)] text-[rgba(255,255,255,0.7)] border border-[rgba(255,255,255,0.1)]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* ─── Tech Stack ─────────────────────── */}
              <div className="p-6 border-t border-[rgba(255,255,255,0.1)]">
                <h4 className="text-sm font-mono text-[rgba(255,255,255,0.5)] mb-3">// TECH STACK</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-3 py-1 bg-[rgba(0,255,209,0.1)] text-[#00FFD1] border border-[rgba(0,255,209,0.2)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
