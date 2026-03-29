/**
 * EducationSection.jsx — Academic Background
 *
 * A single-card section displaying Parikshit's university degree,
 * institution, period, current status, and specialization.
 */

import React from 'react';
import { education } from '../data/mock';
import { GraduationCap, BookOpen, Code } from 'lucide-react';

const EducationSection = () => {
  return (
    <section id="education" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-title">// Academic Background</p>
          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            <span className="text-[#00FFD1]">&lt;</span>
            Education
            <span className="text-[#00FFD1]">/&gt;</span>
          </h2>
        </div>

        {/* Education card */}
        <div className="max-w-3xl mx-auto">
          <div className="cyber-card p-8">
            <div className="flex flex-col md:flex-row items-start gap-6">

              {/* Icon */}
              <div className="w-20 h-20 flex items-center justify-center border border-[rgba(0,255,209,0.3)] bg-[rgba(0,255,209,0.05)] flex-shrink-0">
                <GraduationCap className="w-10 h-10 text-[#00FFD1]" />
              </div>

              {/* Details */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white">{education.degree}</h3>
                <p className="text-[#00FFD1] font-mono text-lg mt-2">{education.major}</p>

                <p className="text-[rgba(255,255,255,0.7)] mt-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  {education.institution}
                </p>

                {/* Period & status */}
                <div className="flex flex-wrap items-center gap-4 mt-6">
                  <span className="font-mono text-sm px-4 py-2 bg-[rgba(0,255,209,0.1)] text-[#00FFD1] border border-[rgba(0,255,209,0.3)]">
                    {education.period}
                  </span>
                  <span className="font-mono text-sm text-[rgba(255,255,255,0.5)]">
                    {education.status}
                  </span>
                </div>

                {/* Specialization */}
                <div className="mt-6 pt-6 border-t border-[rgba(255,255,255,0.1)]">
                  <div className="flex items-center gap-2 text-sm text-[rgba(255,255,255,0.6)]">
                    <Code className="w-4 h-4 text-[#00FFD1]" />
                    <span>Specialization in Blockchain Technology</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
