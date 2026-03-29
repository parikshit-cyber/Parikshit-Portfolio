/**
 * KeyAchievementsSection.jsx — Impact & Results
 *
 * Displays headline metrics that quantify Parikshit's cybersecurity impact:
 *   • Bugs reported, scam domains tracked, certifications earned, etc.
 *   • Each card features a coloured icon, large stat value, and short description.
 *   • A subtle radial gradient adds depth to the section background.
 */

import React from 'react';
import { Award, Bug, Globe, Shield, Zap } from 'lucide-react';

// ─── Achievement Data ─────────────────────────────────────

const achievements = [
  {
    icon: Bug,
    value: "10+",
    label: "Bugs Reported",
    description: "",
    color: "#00FFD1",
  },
  {
    icon: Globe,
    value: "50+",
    label: "Scam Domains Tracked",
    description: "Using Python & Maltego",
    color: "#00D4FF",
  },
  {
    icon: Shield,
    value: "6",
    label: "Industry Certifications",
    description: "C3SA, DFE & more",
    color: "#00FFD1",
  },
  {
    icon: Zap,
    value: "Real-time",
    label: "Incident Response",
    description: "Deepfake & fraud cases",
    color: "#00D4FF",
  },
  {
    icon: Award,
    value: "Law Enforcement",
    label: "Collaboration",
    description: "Digital forensics support",
    color: "#00FFD1",
  },
];

// ─── Component ────────────────────────────────────────────

const KeyAchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 bg-[#0a0a0a] relative">

      {/* Background radial glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,255,209,0.08)_0%,transparent_70%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-title">// Impact & Results</p>
          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            <span className="text-[#00FFD1]">&lt;</span>
            Key Achievements
            <span className="text-[#00FFD1]">/&gt;</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.6)] mt-4 max-w-2xl mx-auto">
            Measurable impact in cybersecurity through bug hunting, threat research, and incident response.
          </p>
        </div>

        {/* Achievement cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <div key={index} className="cyber-card p-6 text-center group">

                {/* Icon */}
                <div
                  className="w-16 h-16 mx-auto flex items-center justify-center border mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ borderColor: achievement.color, color: achievement.color }}
                >
                  <Icon className="w-8 h-8" />
                </div>

                {/* Stat value */}
                <div
                  className="text-3xl lg:text-4xl font-bold mb-2 glow-text-subtle"
                  style={{ color: achievement.color }}
                >
                  {achievement.value}
                </div>

                {/* Label */}
                <h3 className="text-lg font-semibold text-white mb-2">
                  {achievement.label}
                </h3>

                {/* Description */}
                <p className="text-sm font-mono text-[rgba(255,255,255,0.5)]">
                  {achievement.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyAchievementsSection;
