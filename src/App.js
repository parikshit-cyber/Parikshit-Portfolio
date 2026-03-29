/**
 * App.js — Root Application Component
 *
 * Defines the top-level routing for the multi-portfolio site.
 * Each route corresponds to a distinct portfolio experience:
 *   - /               → Landing page (portfolio selector hub)
 *   - /cybersecurity  → Cybersecurity / SOC Analyst portfolio
 *   - /social-media   → Social Media & Marketing portfolio
 *   - /ai-engineer    → AI / Machine Learning portfolio (coming soon)
 */

import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

// Page-level components
import LandingPage from './components/LandingPage';
import SocialMediaPortfolio from './components/SocialMediaPortfolio';
import AIEngineerPortfolio from './components/AIEngineerPortfolio';

// Cybersecurity portfolio sub-components
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import KeyAchievementsSection from './components/KeyAchievementsSection';
import CertificationsSection from './components/CertificationsSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import TerminalSection from './components/TerminalSection';
import Footer from './components/Footer';

/**
 * CybersecurityPortfolio
 *
 * The original — and most feature-rich — portfolio experience.
 * Includes a live terminal overlay that can be toggled into full-screen mode,
 * along with all the traditional portfolio sections (hero, skills, projects, etc.).
 */
function CybersecurityPortfolio() {
  const [showTerminal, setShowTerminal] = useState(false);
  const [isTerminalFullScreen, setIsTerminalFullScreen] = useState(false);

  /** Opens the terminal overlay */
  const handleTerminalOpen = () => {
    setShowTerminal(true);
  };

  /** Closes the terminal overlay and resets full-screen state */
  const handleTerminalClose = () => {
    setShowTerminal(false);
    setIsTerminalFullScreen(false);
  };

  /** Toggles the terminal between full-screen and default (60vh) mode */
  const handleTerminalToggleFullScreen = () => {
    setIsTerminalFullScreen(!isTerminalFullScreen);
  };

  return (
    <div className="App min-h-screen bg-black">
      <Header onTerminalClick={handleTerminalOpen} />

      <main>
        <HeroSection onTerminalClick={handleTerminalOpen} />
        <KeyAchievementsSection />
        <CertificationsSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Terminal Overlay — renders only when toggled open */}
      {showTerminal && (
        <TerminalSection
          isFullScreen={isTerminalFullScreen}
          onClose={handleTerminalClose}
          onToggleFullScreen={handleTerminalToggleFullScreen}
        />
      )}
    </div>
  );
}

/**
 * App
 *
 * Top-level router that maps URL paths to their respective portfolio pages.
 */
function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/cybersecurity" element={<CybersecurityPortfolio />} />
      <Route path="/social-media" element={<SocialMediaPortfolio />} />
      <Route path="/ai-engineer" element={<AIEngineerPortfolio />} />
    </Routes>
  );
}

export default App;
