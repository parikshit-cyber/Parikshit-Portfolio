/**
 * SkillsSection.jsx — Technical Arsenal
 *
 * Displays a grid of cybersecurity skills, each with:
 *   • An icon and name
 *   • Associated tools / technologies
 *   • Proficiency level as a percentage
 *   • An animated progress bar (fills in on scroll via IntersectionObserver)
 *
 * Cards fade up with staggered delays when the section enters the viewport.
 */

import React, { useEffect, useRef, useState } from 'react';
import { skills } from '../data/mock';
import { Cpu, Database, Shield, Terminal, Code, Globe } from 'lucide-react';

// Icons are cycled through based on index position
const SKILL_ICONS = [Cpu, Database, Shield, Terminal, Code, Globe];

/**
 * Returns a Lucide icon component based on the skill's index.
 * @param {number} index — Position in the skills array.
 */
const getIcon = (index) => {
  const Icon = SKILL_ICONS[index % SKILL_ICONS.length];
  return <Icon className="w-5 h-5" />;
};

// ─── Component ────────────────────────────────────────────

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Trigger animation when 20% of the section is in the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-[#0a0a0a] relative">

      {/* Subtle dot-grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, #00FFD1 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-title">// Technical Arsenal</p>
          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            <span className="text-[#00FFD1]">&lt;</span>
            Skills & Expertise
            <span className="text-[#00FFD1]">/&gt;</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.6)] mt-4 max-w-2xl mx-auto">
            Battle-tested skills in cybersecurity operations, threat hunting, and digital forensics.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="cyber-card p-6 transition-all duration-500"
              style={{
                animationDelay: `${index * 100}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s ease ${index * 100}ms`,
              }}
            >
              {/* Skill header — icon, name, tools, percentage */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center border border-[rgba(0,255,209,0.3)] text-[#00FFD1]">
                    {getIcon(index)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{skill.name}</h3>
                    <p className="text-xs font-mono text-[rgba(255,255,255,0.5)]">{skill.tools}</p>
                  </div>
                </div>
                <span className="font-mono text-[#00FFD1] text-sm">{skill.level}%</span>
              </div>

              {/* Animated progress bar */}
              <div className="skill-bar">
                <div
                  className="skill-bar-fill"
                  style={{
                    width: isVisible ? `${skill.level}%` : '0%',
                    transitionDelay: `${index * 100 + 300}ms`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
