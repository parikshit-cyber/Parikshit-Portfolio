/**
 * CertificationsSection.jsx — Verified Credentials
 *
 * Renders a grid of professional certification badges. Each certification
 * includes an icon (mapped from string names), issuer, and a pulsing
 * "VERIFIED" indicator. Cards feature a hover glow effect.
 */

import React from 'react';
import { certifications } from '../data/mock';
import { Shield, Lock, Server, Award, Search, Code } from 'lucide-react';

/**
 * Map an icon name (stored as a string in the data) to its
 * corresponding Lucide React component.
 *
 * @param {string} iconName — One of "Shield", "Lock", "Server", etc.
 * @returns {JSX.Element} The rendered icon component.
 */
const iconMap = { Shield, Lock, Server, Award, Search, Code };

const getIcon = (iconName) => {
  const Icon = iconMap[iconName] || Shield;
  return <Icon className="w-8 h-8" />;
};

// ─── Component ────────────────────────────────────────────

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 bg-black relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(0,255,209,0.05)_0%,transparent_70%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-title">// Verified Credentials</p>
          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            <span className="text-[#00FFD1]">&lt;</span>
            Certifications
            <span className="text-[#00FFD1]">/&gt;</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.6)] mt-4 max-w-2xl mx-auto">
            Industry-recognized certifications validating expertise in cybersecurity, ethical hacking, and digital forensics.
          </p>
        </div>

        {/* Certification card grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className="cert-badge group relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,255,209,0.1)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-16 h-16 flex items-center justify-center border mb-4 transition-all duration-300"
                  style={{
                    borderColor: cert.color,
                    color: cert.color,
                    boxShadow: '0 0 0 rgba(0,255,209,0)',
                  }}
                >
                  {getIcon(cert.icon)}
                </div>

                {/* Cert name & issuer */}
                <h3 className="text-lg font-semibold text-white group-hover:text-[#00FFD1] transition-colors">
                  {cert.name}
                </h3>
                <p className="text-sm font-mono text-[rgba(255,255,255,0.5)] mt-2">
                  {cert.issuer}
                </p>

                {/* Verified badge */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[rgba(255,255,255,0.1)]">
                  <div className="w-2 h-2 bg-[#00FFD1] rounded-full animate-pulse"></div>
                  <span className="text-xs font-mono text-[#00FFD1]">VERIFIED</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
