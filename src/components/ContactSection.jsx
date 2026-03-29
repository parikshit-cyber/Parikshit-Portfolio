/**
 * ContactSection.jsx — Get In Touch
 *
 * A contact form that composes a WhatsApp message with the visitor's
 * name, email, subject, and message. On submission it opens a new
 * WhatsApp chat window pre-filled with the form data.
 */

import React, { useState } from 'react';
import { Terminal } from 'lucide-react';

/** Parikshit's WhatsApp number (with country code, no symbols) */
const WHATSAPP_NUMBER = '917389782635';

const ContactSection = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  /** Update a single form field by its `name` attribute */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /**
   * Build a WhatsApp deep-link from the form data and open it
   * in a new tab.
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
👋 New Contact Message from Portfolio

 Name: ${form.name}
 Email: ${form.email}
 Subject: ${form.subject}

💬 Message:
${form.message}
    `.trim();

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16">
          <p className="section-title">// Get In Touch</p>
          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            <span className="text-[#00FFD1]">&lt;</span>
            Contact Me
            <span className="text-[#00FFD1]">/&gt;</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact form card */}
          <div className="cyber-card p-6">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-[#00FFD1]">//</span> Send a Message
            </h3>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-4 py-3 bg-black border border-white/10 text-white font-mono text-sm"
                required
              />

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-black border border-white/10 text-white font-mono text-sm"
                required
              />

              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Job Opportunity / Collaboration"
                className="w-full px-4 py-3 bg-black border border-white/10 text-white font-mono text-sm"
                required
              />

              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Your message..."
                className="w-full px-4 py-3 bg-black border border-white/10 text-white font-mono text-sm resize-none"
                required
              />

              <button
                type="submit"
                className="btn-cyber w-full flex items-center justify-center gap-2"
              >
                <Terminal className="w-4 h-4" />
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;