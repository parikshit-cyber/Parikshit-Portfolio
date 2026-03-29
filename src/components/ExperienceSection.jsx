/**
 * ExperienceSection.jsx — Career Timeline
 *
 * Renders professional work experience in a timeline-like layout.
 * Each entry shows the role title, company name, period, and a
 * list of key highlights — styled as a cybersecurity "cyber-card".
 */

import React from 'react';
import { experience } from '../data/mock';
import { Briefcase, ChevronRight } from 'lucide-react';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-title">// Career Timeline</p>
          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            <span className="text-[#00FFD1]">&lt;</span>
            Work Experience
            <span className="text-[#00FFD1]">/&gt;</span>
          </h2>
        </div>

        {/* Experience entries */}
        <div className="max-w-4xl mx-auto">
          {experience.map((exp) => (
            <div key={exp.id} className="cyber-card p-8">
              <div className="flex items-start gap-6">

                {/* Icon — visible on medium+ screens */}
                <div className="w-16 h-16 flex items-center justify-center border border-[rgba(0,255,209,0.3)] text-[#00FFD1] flex-shrink-0 hidden md:flex">
                  <Briefcase className="w-8 h-8" />
                </div>

                {/* Content */}
                <div className="flex-1">

                  {/* Title, company, & period */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-[#00FFD1]">{exp.title}</h3>
                      <p className="text-lg text-[rgba(255,255,255,0.7)] mt-1">{exp.company}</p>
                    </div>

                    <span className="font-mono text-sm px-4 py-2 bg-[rgba(0,255,209,0.1)] text-[#00FFD1] border border-[rgba(0,255,209,0.3)] self-start">
                      {exp.period}
                    </span>
                  </div>

                  {/* Highlight bullets */}
                  <ul className="space-y-4">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-[rgba(255,255,255,0.8)]">
                        <ChevronRight className="w-5 h-5 text-[#00FFD1] mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
