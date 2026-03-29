/**
 * Header.jsx — Cybersecurity Portfolio Navigation Bar
 *
 * A fixed header that becomes translucent when the user scrolls down.
 * Includes:
 *   • Back-to-home arrow (navigates to the landing hub)
 *   • <PSB/> branded logo with a shield icon
 *   • Desktop nav links that smooth-scroll to page sections
 *   • "Enter Terminal" CTA button
 *   • Responsive mobile hamburger menu
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Shield, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { profileData } from '../data/mock';

const Header = ({ onTerminalClick }) => {
  const navigate = useNavigate();

  // Track whether the user has scrolled past the initial hero area
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toggle header background opacity on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section anchors for in-page navigation
  const navLinks = [
    { name: 'Achievements',   href: '#achievements' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Skills',         href: '#skills' },
    { name: 'Experience',     href: '#experience' },
    { name: 'Projects',       href: '#projects' },
    { name: 'Education',      href: '#education' },
    { name: 'Contact',        href: '#contact' },
  ];

  /**
   * Smooth-scroll to a section and close the mobile menu if open.
   * @param {string} href — CSS selector for the target section (e.g. "#skills")
   */
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-sm border-b border-[rgba(0,255,209,0.1)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ─── Logo & Back Button ─────────────────── */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="text-[rgba(255,255,255,0.5)] hover:text-[#00FFD1] transition-colors"
              aria-label="Back to portfolio hub"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <Shield className="w-8 h-8 text-[#00FFD1]" />

            <span className="font-mono text-lg font-semibold tracking-wider">
              <span className="text-[#00FFD1]">&lt;</span>
              PSB
              <span className="text-[#00FFD1]">/&gt;</span>
            </span>
          </div>

          {/* ─── Desktop Navigation ─────────────────── */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-[rgba(255,255,255,0.6)] hover:text-white font-mono text-sm tracking-wide transition-colors duration-300"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* ─── Terminal CTA (Desktop) ─────────────── */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onTerminalClick}
              className="btn-cyber flex items-center gap-2 text-sm"
            >
              <Terminal className="w-4 h-4" />
              Enter Terminal
            </button>
          </div>

          {/* ─── Mobile Menu Toggle ─────────────────── */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen
              ? <X className="w-6 h-6" />
              : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ─── Mobile Menu Drawer ───────────────────── */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-black/98 border-t border-[rgba(0,255,209,0.1)]">
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left text-[rgba(255,255,255,0.8)] hover:text-[#00FFD1] font-mono text-sm py-2 transition-colors"
              >
                <span className="text-[#00FFD1] mr-2">&gt;</span>
                {link.name}
              </button>
            ))}

            <button
              onClick={onTerminalClick}
              className="btn-cyber w-full flex items-center justify-center gap-2 mt-4"
            >
              <Terminal className="w-4 h-4" />
              Enter Terminal
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
