/**
 * SocialMediaPortfolio.jsx — Social Media & Marketing Portfolio
 *
 * An Instagram-inspired portfolio page that showcases Parikshit's social
 * media management and influencer marketing experience. Built to feel like
 * a real social-media profile with:
 *
 *   • Profile section (avatar, stats, bio)
 *   • Story highlights (Instagram-style circles)
 *   • Tab bar (Experience / Showcase / Skills)
 *   • Experience entries styled as social media posts (with likes, comments, shares)
 *   • Work showcase as gradient-banner cards
 *   • Skills displayed as trending topics with progress rings
 *   • Certifications section
 *   • Education card
 *   • Contact links (Email, Phone, Location, LinkedIn)
 *   • Floating bottom nav bar (mobile-app style)
 *
 * All data is co-located within this component for self-containment.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Megaphone, TrendingUp, Users, BarChart3, Rocket,
  Youtube, Instagram, Brain, Mail, Phone, MapPin,
  Linkedin, Star, Zap, Target, Eye, Heart,
  MessageCircle, Share2, Award, GraduationCap,
  Calendar, Play, Bookmark, Send, Search,
  Hash, Home, Grid3x3, Repeat2, Globe,
} from 'lucide-react';


// ═══════════════════════════════════════════════════════════
//  DATA — Self-contained within this portfolio component
// ═══════════════════════════════════════════════════════════

const profileData = {
  name: "Parikshit Singh Baghel",
  handle: "@parikshit.social",
  title: "Social Media Manager | Influencer Marketing | Creator Growth Strategist",
  tagline: "Social Media Manager • Influencer Marketing • Creator Growth",
  email: "parikshits.baghel@gmail.com",
  phone: "+91 7389782635",
  location: "India",
  linkedin: "https://linkedin.com/in/parikshit-siingh",
  summary:
    "Data-driven Social Media Manager and Influencer Marketing Specialist experienced in " +
    "managing gaming creators with 150K+ YouTube subscribers and campaigns reaching 1M+ audience. " +
    "Former Talent Manager at LiT Official handling influencer partnerships, brand collaborations, " +
    "and creator growth strategies. Skilled with AI tools and creator analytics dashboards to " +
    "optimize content performance and engagement.",
  bio:
    "📊 Data-Driven Social Media Strategist\n" +
    "🎮 Gaming Creator Growth Expert\n" +
    "🤝 Influencer Marketing @ LiT Official\n" +
    "🤖 AI-Powered Content Optimization\n" +
    "📍 India",
};

const stats = [
  { label: "Audience Reached",     value: "1M+",  icon: Eye },
  { label: "Subscribers Managed",  value: "150K+", icon: Youtube },
  { label: "Brand Campaigns",      value: "50+",  icon: Target },
  { label: "Creators Managed",     value: "10+",  icon: Users },
];

const storyHighlights = [
  { name: "YouTube",    icon: Youtube,    color: "#FF0000",  bg: "from-red-500 to-orange-500" },
  { name: "Instagram",  icon: Instagram,  color: "#E1306C",  bg: "from-pink-500 via-red-500 to-yellow-500" },
  { name: "Strategy",   icon: TrendingUp, color: "#6366F1",  bg: "from-indigo-500 to-purple-500" },
  { name: "Analytics",  icon: BarChart3,  color: "#10B981",  bg: "from-emerald-400 to-teal-500" },
  { name: "AI Tools",   icon: Brain,      color: "#8B5CF6",  bg: "from-violet-500 to-fuchsia-500" },
  { name: "Campaigns",  icon: Rocket,     color: "#F59E0B",  bg: "from-amber-400 to-orange-500" },
  { name: "Business",   icon: Globe,      color: "#10B981",  bg: "from-teal-500 to-emerald-500" },
];

const skills = [
  { name: "Social Media Management",  desc: "Content Strategy, Audience Growth, Community Management",          level: 95, icon: Megaphone },
  { name: "Influencer Marketing",     desc: "Creator Partnerships, Brand Collaborations, Campaign Execution",   level: 92, icon: Star },
  { name: "Analytics & Reporting",    desc: "YouTube Analytics, Social Media Insights, Performance Reporting",   level: 88, icon: BarChart3 },
  { name: "Platform Expertise",       desc: "YouTube, Instagram, Twitter (X), Creator Communities",             level: 90, icon: Share2 },
  { name: "AI & Automation",          desc: "ChatGPT, Claude, AI Content Tools, Creator Dashboard Analytics",   level: 85, icon: Brain },
  { name: "Content Strategy",         desc: "Content Calendars, Trend Analysis, Engagement Optimization",       level: 90, icon: Zap },
];

const experience = [
  {
    title: "Talent Manager / Influencer Manager",
    company: "LiT Official",
    period: "1 Year",
    avatar: "LO",
    highlights: [
      "Managed social media influencers and creators while coordinating brand collaborations and campaigns",
      "Worked with creators whose content reached 1M+ audience across social platforms",
      "Assisted creators with content strategy, posting schedules, and engagement optimization",
      "Tracked campaign performance using creator analytics dashboards",
    ],
    engagement: { likes: "2.4K", comments: "186", shares: "94" },
  },
  {
    title: "Social Media Manager / Creator Growth Manager",
    company: "Freelance",
    period: "Ongoing",
    avatar: "PS",
    highlights: [
      "Managed growth strategy for gaming creators including HYDRA WRATH and Bitty",
      "Supported creators with 150K+ YouTube subscribers to improve engagement and reach",
      "Built content calendars, performance reports, and data-driven growth strategies",
    ],
    engagement: { likes: "3.1K", comments: "247", shares: "128" },
  },
  {
    title: "Digital Marketing & Online Business Manager",
    company: "Chahat Villa Palampur",
    period: "Project",
    avatar: "CV",
    highlights: [
      "Created and managed the complete online presence including website, Google Business profile, and social media accounts",
      "Managed internet listings across booking platforms to maximize visibility and bookings",
      "Built and optimized social media accounts for brand awareness and guest engagement",
      "Handled online reputation management and review responses",
    ],
    engagement: { likes: "1.8K", comments: "156", shares: "87" },
  },
];

const showcaseWork = [
  {
    creator: "HYDRA WRATH",
    platform: "YouTube",
    category: "Gaming Creator",
    subs: "150K+",
    description: "Full growth strategy — content calendars, thumbnail optimization, audience engagement, and posting schedule management.",
    tags: ["#ContentStrategy", "#GamingYT", "#Growth"],
    gradient: "from-red-500 to-orange-500",
    engagement: { likes: "12.8K", comments: "1.2K", shares: "534" },
  },
  {
    creator: "Bitty",
    platform: "YouTube",
    category: "Gaming Creator",
    subs: "Growing",
    description: "Data-driven content strategy with posting schedule optimization to boost channel growth and viewer retention rates.",
    tags: ["#Analytics", "#CreatorGrowth", "#Gaming"],
    gradient: "from-violet-500 to-fuchsia-500",
    engagement: { likes: "8.6K", comments: "847", shares: "312" },
  },
  {
    creator: "LiT Official",
    platform: "Multi-Platform",
    category: "Brand Campaigns",
    subs: "1M+ Reach",
    description: "End-to-end influencer-brand partnerships, campaign execution across platforms, and detailed performance analytics.",
    tags: ["#BrandDeals", "#Campaigns", "#Influencer"],
    gradient: "from-pink-500 to-rose-500",
    engagement: { likes: "18.2K", comments: "2.1K", shares: "876" },
  },
  {
    creator: "Chahat Villa Palampur",
    platform: "Google + Social",
    category: "Hospitality Business",
    subs: "Full Setup",
    description: "Built the complete online presence from scratch — website creation, Google Business profile setup, social media account management, internet listing optimization, and booking platform management.",
    tags: ["#GoogleBusiness", "#WebDesign", "#Bookings", "#Hospitality"],
    gradient: "from-teal-500 to-emerald-500",
    engagement: { likes: "6.2K", comments: "518", shares: "342" },
  },
  {
    creator: "AI Content Lab",
    platform: "Multi-Platform",
    category: "Innovation",
    subs: "2x Efficiency",
    description: "Leveraged ChatGPT, Claude, and AI content tools for scalable ideation, caption generation, and engagement optimization.",
    tags: ["#AITools", "#Automation", "#Innovation"],
    gradient: "from-indigo-500 to-cyan-500",
    engagement: { likes: "5.4K", comments: "432", shares: "267" },
  },
];

const certifications = [
  { name: "Google Generative AI",            issuer: "Google",      gradient: "from-blue-500 to-indigo-500" },
  { name: "Digital Marketing Masterclass",   issuer: "Google",      gradient: "from-green-500 to-emerald-500" },
  { name: "Cybersecurity Professional",      issuer: "Google",      gradient: "from-red-500 to-pink-500" },
  { name: "Certified Ethical Hacker",        issuer: "EC-Council",  gradient: "from-amber-500 to-orange-500" },
  { name: "Cybersecurity Analyst (C3SA)",    issuer: "Cyberwarfare", gradient: "from-violet-500 to-purple-500" },
];


// ═══════════════════════════════════════════════════════════
//  COMPONENT
// ═══════════════════════════════════════════════════════════

const SocialMediaPortfolio = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('posts');
  const [likedPosts, setLikedPosts] = useState({});
  const [savedPosts, setSavedPosts] = useState({});

  /** Toggle the "liked" state for a given post ID */
  const toggleLike = (id) =>
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));

  /** Toggle the "saved" (bookmarked) state for a given post ID */
  const toggleSave = (id) =>
    setSavedPosts((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="min-h-screen sm-bg text-white">

      {/* ═══ TOP NAV BAR — Instagram-style ═══════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 sm-nav-glass">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="text-[rgba(255,255,255,0.5)] hover:text-white transition-colors"
              aria-label="Back to portfolio hub"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-lg font-bold sm-text-gradient">PSB Social</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-[rgba(255,255,255,0.6)] hover:text-white transition-colors"
              aria-label="Jump to showcase"
            >
              <Grid3x3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-[rgba(255,255,255,0.6)] hover:text-white transition-colors"
              aria-label="Jump to contact"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>


      {/* ═══ PROFILE SECTION ════════════════════════════ */}
      <section className="pt-20 pb-6 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">

            {/* Profile avatar with animated gradient ring */}
            <div className="flex-shrink-0">
              <div className="sm-avatar-ring p-[3px] rounded-full">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-[3px] border-[#0f172a]">
                  <img
                    src="/dp.jpg"
                    alt="Parikshit Singh Baghel"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Profile info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-xl font-semibold">{profileData.name}</h1>
                <span className="sm-verified-badge">✓</span>
                <a href="#contact" className="sm-follow-btn">
                  <Mail className="w-3.5 h-3.5" /> Contact
                </a>
              </div>

              {/* Stats row */}
              <div className="flex gap-6 mb-3">
                {stats.map((s, i) => (
                  <div key={i} className="text-center">
                    <span className="font-bold text-white text-sm">{s.value}</span>
                    <span className="block text-[11px] text-[rgba(255,255,255,0.5)]">
                      {s.label.split(' ').slice(-1)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bio */}
              <div className="text-sm leading-relaxed">
                <p className="font-semibold text-white mb-0.5">Social Media & Growth Strategist</p>
                {profileData.bio.split('\n').map((line, i) => (
                  <p key={i} className="text-[rgba(255,255,255,0.7)]">{line}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ═══ STORY HIGHLIGHTS ═══════════════════════════ */}
      <section className="pb-6 px-4 border-b border-[rgba(255,255,255,0.06)]">
        <div className="max-w-3xl mx-auto">
          <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
            {storyHighlights.map((story, i) => {
              const Icon = story.icon;
              return (
                <div key={i} className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group">
                  <div className={`p-[2px] rounded-full bg-gradient-to-br ${story.bg}`}>
                    <div className="w-16 h-16 rounded-full bg-[#0f172a] flex items-center justify-center group-hover:bg-[#1a1a2e] transition-colors">
                      <Icon className="w-6 h-6" style={{ color: story.color }} />
                    </div>
                  </div>
                  <span className="text-[10px] text-[rgba(255,255,255,0.6)] font-medium">
                    {story.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ═══ TAB BAR ════════════════════════════════════ */}
      <section className="border-b border-[rgba(255,255,255,0.06)]">
        <div className="max-w-3xl mx-auto flex">
          {[
            { id: 'posts',  label: 'Experience', icon: Grid3x3 },
            { id: 'reels',  label: 'Showcase',   icon: Play },
            { id: 'tagged', label: 'Skills',     icon: Hash },
          ].map((tab) => {
            const Icon = tab.icon;
            const sectionId = tab.id === 'posts' ? 'experience' : tab.id === 'reels' ? 'showcase' : 'skills';

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-white text-white'
                    : 'border-transparent text-[rgba(255,255,255,0.35)] hover:text-[rgba(255,255,255,0.6)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>


      {/* ═══ EXPERIENCE — as Social Media Posts ═════════ */}
      <section id="experience" className="py-8 px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          {experience.map((exp, i) => (
            <article key={i} className="sm-post-card rounded-xl overflow-hidden">

              {/* Post header — avatar, company, title, period */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                    i === 0 ? 'from-pink-500 to-orange-500' : 'from-indigo-500 to-purple-500'
                  } flex items-center justify-center text-white font-bold text-sm`}>
                    {exp.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-sm text-white">{exp.company}</span>
                      <span className="sm-verified-badge text-[10px]">✓</span>
                    </div>
                    <span className="text-[11px] text-[rgba(255,255,255,0.4)]">{exp.title}</span>
                  </div>
                </div>
                <span className="text-xs text-[rgba(255,255,255,0.3)] font-mono">{exp.period}</span>
              </div>

              {/* Post content — highlight bullets */}
              <div className="px-4 pb-3">
                <ul className="space-y-2.5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-[rgba(255,255,255,0.75)]">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engagement bar — like, comment, share, bookmark */}
              <div className="px-4 py-3 border-t border-[rgba(255,255,255,0.04)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button onClick={() => toggleLike(`exp-${i}`)} className="flex items-center gap-1.5 group">
                      <Heart className={`w-5 h-5 transition-all ${
                        likedPosts[`exp-${i}`]
                          ? 'fill-red-500 text-red-500 scale-110'
                          : 'text-[rgba(255,255,255,0.6)] group-hover:text-white'
                      }`} />
                      <span className="text-xs text-[rgba(255,255,255,0.5)]">{exp.engagement.likes}</span>
                    </button>
                    <div className="flex items-center gap-1.5">
                      <MessageCircle className="w-5 h-5 text-[rgba(255,255,255,0.6)]" />
                      <span className="text-xs text-[rgba(255,255,255,0.5)]">{exp.engagement.comments}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Send className="w-5 h-5 text-[rgba(255,255,255,0.6)]" />
                      <span className="text-xs text-[rgba(255,255,255,0.5)]">{exp.engagement.shares}</span>
                    </div>
                  </div>
                  <button onClick={() => toggleSave(`exp-${i}`)}>
                    <Bookmark className={`w-5 h-5 transition-all ${
                      savedPosts[`exp-${i}`]
                        ? 'fill-white text-white'
                        : 'text-[rgba(255,255,255,0.6)] hover:text-white'
                    }`} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>


      {/* ═══ WORK SHOWCASE ═════════════════════════════ */}
      <section id="showcase" className="py-8 px-4 sm-section-divider">
        <div className="max-w-3xl mx-auto">

          {/* Section heading */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-pink-500 to-orange-500" />
            <h2 className="text-lg font-bold">Work Showcase</h2>
            <span className="text-xs text-[rgba(255,255,255,0.3)] ml-2">Featured</span>
          </div>

          <div className="space-y-6">
            {showcaseWork.map((work, i) => (
              <article key={i} className="sm-post-card rounded-xl overflow-hidden">

                {/* Gradient banner */}
                <div className={`h-28 bg-gradient-to-r ${work.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-between px-6">
                    <div>
                      <h3 className="text-2xl font-black text-white drop-shadow-lg">{work.creator}</h3>
                      <span className="text-sm text-white/80 font-medium">{work.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-white drop-shadow-lg">{work.subs}</div>
                      <span className="text-xs text-white/70">{work.platform}</span>
                    </div>
                  </div>

                  {/* Decorative circles */}
                  <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
                  <div className="absolute -left-4 -bottom-4 w-20 h-20 rounded-full bg-white/5" />
                </div>

                {/* Description & tags */}
                <div className="p-5">
                  <p className="text-sm text-[rgba(255,255,255,0.7)] mb-4">{work.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {work.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium text-blue-400 hover:text-blue-300 cursor-pointer transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Engagement bar */}
                <div className="px-5 py-3 border-t border-[rgba(255,255,255,0.04)]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button onClick={() => toggleLike(`work-${i}`)} className="flex items-center gap-1.5 group">
                        <Heart className={`w-5 h-5 transition-all ${
                          likedPosts[`work-${i}`]
                            ? 'fill-red-500 text-red-500 scale-110'
                            : 'text-[rgba(255,255,255,0.6)] group-hover:text-white'
                        }`} />
                        <span className="text-xs text-[rgba(255,255,255,0.5)]">{work.engagement.likes}</span>
                      </button>
                      <div className="flex items-center gap-1.5">
                        <MessageCircle className="w-5 h-5 text-[rgba(255,255,255,0.6)]" />
                        <span className="text-xs text-[rgba(255,255,255,0.5)]">{work.engagement.comments}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Repeat2 className="w-5 h-5 text-[rgba(255,255,255,0.6)]" />
                        <span className="text-xs text-[rgba(255,255,255,0.5)]">{work.engagement.shares}</span>
                      </div>
                    </div>
                    <button onClick={() => toggleSave(`work-${i}`)}>
                      <Bookmark className={`w-5 h-5 transition-all ${
                        savedPosts[`work-${i}`]
                          ? 'fill-white text-white'
                          : 'text-[rgba(255,255,255,0.6)] hover:text-white'
                      }`} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      {/* ═══ SKILLS — as Trending Topics ═══════════════ */}
      <section id="skills" className="py-8 px-4 sm-section-divider">
        <div className="max-w-3xl mx-auto">

          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-indigo-500 to-purple-500" />
            <h2 className="text-lg font-bold">Trending Skills</h2>
            <TrendingUp className="w-4 h-4 text-blue-400 ml-1" />
          </div>

          <div className="space-y-1">
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <div key={i} className="sm-trending-item group">
                  <div className="flex items-center gap-4 py-3.5 px-4">

                    {/* Rank number */}
                    <span className="text-xs text-[rgba(255,255,255,0.25)] font-mono w-5">{i + 1}</span>

                    {/* Icon */}
                    <div className="w-9 h-9 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center group-hover:bg-[rgba(99,102,241,0.15)] transition-colors">
                      <Icon className="w-4 h-4 text-[rgba(255,255,255,0.5)] group-hover:text-indigo-400 transition-colors" />
                    </div>

                    {/* Name, description, level badge */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-white">{skill.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[rgba(99,102,241,0.15)] text-indigo-400 font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <p className="text-xs text-[rgba(255,255,255,0.4)] truncate">{skill.desc}</p>
                    </div>

                    {/* SVG progress ring */}
                    <div className="w-8 h-8 flex-shrink-0">
                      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none" stroke="url(#skillGrad)" strokeWidth="3"
                          strokeDasharray={`${skill.level}, 100`}
                          className="transition-all duration-1000"
                        />
                        <defs>
                          <linearGradient id="skillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#ec4899" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ═══ CERTIFICATIONS ═════════════════════════════ */}
      <section id="certifications" className="py-8 px-4 sm-section-divider">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-amber-500 to-orange-500" />
            <h2 className="text-lg font-bold">Achievements</h2>
            <Award className="w-4 h-4 text-amber-400 ml-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {certifications.map((cert, i) => (
              <div key={i} className="sm-post-card rounded-xl p-4 flex items-center gap-3 group cursor-pointer">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cert.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white truncate group-hover:text-indigo-400 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-[11px] text-[rgba(255,255,255,0.4)]">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ═══ EDUCATION ══════════════════════════════════ */}
      <section className="py-8 px-4 sm-section-divider">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-emerald-500 to-teal-500" />
            <h2 className="text-lg font-bold">Education</h2>
          </div>

          <div className="sm-post-card rounded-xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Bachelor of Engineering — Computer Science</h3>
              <p className="text-sm text-[rgba(255,255,255,0.5)]">Chandigarh University</p>
              <div className="flex items-center gap-1.5 mt-1 text-xs text-[rgba(255,255,255,0.35)]">
                <Calendar className="w-3.5 h-3.5" />
                <span>2022 – 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ═══ CONTACT — DM-style section ═════════════════ */}
      <section id="contact" className="py-8 px-4 sm-section-divider">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1 h-6 rounded-full bg-gradient-to-b from-blue-500 to-cyan-500" />
            <h2 className="text-lg font-bold">Send a Message</h2>
            <Send className="w-4 h-4 text-blue-400 ml-1" />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { icon: Mail,    label: "Email",    value: profileData.email,    href: `mailto:${profileData.email}`,  gradient: "from-pink-500 to-rose-500" },
              { icon: Phone,   label: "Phone",    value: profileData.phone,    href: `tel:${profileData.phone}`,     gradient: "from-green-500 to-emerald-500" },
              { icon: MapPin,  label: "Location", value: profileData.location,                                      gradient: "from-orange-500 to-amber-500" },
              { icon: Linkedin, label: "LinkedIn", value: "parikshit-siingh",   href: profileData.linkedin,           gradient: "from-blue-500 to-indigo-500" },
            ].map(({ icon: Icon, label, value, href, gradient }, i) => (
              <a
                key={i}
                href={href}
                target={href?.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="sm-post-card rounded-xl p-4 flex items-center gap-3 group cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-[rgba(255,255,255,0.4)] uppercase tracking-wider">{label}</div>
                  <div className="text-sm text-white truncate group-hover:text-blue-400 transition-colors">{value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* ═══ FOOTER ═════════════════════════════════════ */}
      <footer className="pb-6 pt-4 px-4 border-t border-[rgba(255,255,255,0.06)]">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="text-xs text-[rgba(255,255,255,0.25)] font-mono">
            © 2026 @parikshit.social
          </span>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-xs text-[rgba(255,255,255,0.35)] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Portfolio Hub
          </button>
        </div>
      </footer>


      {/* ═══ FLOATING BOTTOM NAV ═══════════════════════ */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 sm-bottom-nav">
        <div className="flex items-center gap-1 px-2 py-1.5">
          {[
            { icon: Home,   label: 'Home',     action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
            { icon: Search, label: 'Skills',    action: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
            { icon: Play,   label: 'Showcase',  action: () => document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' }) },
            { icon: Heart,  label: 'Certs',     action: () => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' }) },
            { icon: Send,   label: 'Contact',   action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
          ].map(({ icon: Icon, label, action }, i) => (
            <button
              key={i}
              onClick={action}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[rgba(255,255,255,0.4)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-all"
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px]">{label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default SocialMediaPortfolio;
