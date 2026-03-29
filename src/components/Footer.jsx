/**
 * Footer.jsx — Site Footer
 *
 * Three-column footer containing:
 *   1. Brand mark with a short description
 *   2. Quick navigation links to page sections
 *   3. A mini terminal window showing a "whoami" snippet
 *   4. Copyright line at the bottom
 */

import React from 'react';
import { Shield } from 'lucide-react';
import { profileData } from '../data/mock';

/** Quick-link labels — mapped to lowercase anchors for in-page navigation */
const QUICK_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Certifications', 'Contact'];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-[rgba(0,255,209,0.1)] py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid md:grid-cols-3 gap-8 mb-8">

          {/* ─── Brand Column ───────────────────── */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-[#00FFD1]" />
              <span className="font-mono text-lg font-semibold">
                <span className="text-[#00FFD1]">&lt;</span>
                PSB
                <span className="text-[#00FFD1]">/&gt;</span>
              </span>
            </div>
            <p className="text-sm text-[rgba(255,255,255,0.5)] font-mono leading-relaxed">
              Cybersecurity Professional specializing in SOC operations, digital forensics, and application security.
            </p>
          </div>

          {/* ─── Quick Links Column ─────────────── */}
          <div>
            <h4 className="font-mono text-sm text-[#00FFD1] mb-4 tracking-wider">// QUICK LINKS</h4>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm text-[rgba(255,255,255,0.5)] hover:text-[#00FFD1] transition-colors font-mono"
                >
                  &gt; {link}
                </a>
              ))}
            </div>
          </div>

          {/* ─── Mini Terminal Column ───────────── */}
          <div>
            <h4 className="font-mono text-sm text-[#00FFD1] mb-4 tracking-wider">// SECURITY TOOLS</h4>
            <div className="terminal-window">
              <div className="p-3 font-mono text-xs">
                <span className="text-[#00FFD1]">$</span>{' '}
                <span className="text-[rgba(255,255,255,0.7)]">whoami</span>
                <br />
                <span className="text-white">
                  {profileData.name.toLowerCase().replace(' ', '_')}
                </span>
                <br />
                <span className="text-[#00FFD1]">$</span>{' '}
                <span className="text-[rgba(255,255,255,0.7)]">cat status.txt</span>
                <br />
                <span className="text-white">
                  Available for hire <span className="text-green-500">●</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Bottom Bar ──────────────────────── */}
        <div className="pt-8 border-t border-[rgba(255,255,255,0.1)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-[rgba(255,255,255,0.4)]">
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
