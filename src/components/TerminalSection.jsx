/**
 * TerminalSection.jsx — Live IP Intelligence Terminal
 *
 * A fully interactive terminal overlay that lets visitors run real
 * cybersecurity analysis commands against a backend API:
 *
 *   • `help`           — Show available commands
 *   • `clear`          — Reset the terminal
 *   • `ip-intel <ip>`  — Full IP intelligence & threat analysis
 *   • `about`          — About this terminal & its author
 *   • `tools`          — List available security tools
 *
 * The terminal supports:
 *   • Command history navigation (↑ / ↓ arrow keys)
 *   • Loading states with a spinner
 *   • Full-screen toggle & close controls
 *   • Quick-command buttons for common queries
 *
 * Backend: Sends POST to /api/ip-intel (or REACT_APP_BACKEND_URL if set).
 */

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { terminalTools } from '../data/mock';
import { X, Minimize2, Maximize2, Terminal } from 'lucide-react';
import axios from 'axios';

/** Backend URL — falls back to the same-origin serverless function */
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

// ─── Component ────────────────────────────────────────────

const TerminalSection = ({ isFullScreen, onClose, onToggleFullScreen }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);

  const terminalRef = useRef(null);
  const inputRef = useRef(null);

  // ── Welcome banner (shown on mount and after "clear") ──

  const welcomeMessage = useMemo(() => ({
    type: 'system',
    content: `
╔══════════════════════════════════════════════════════════════════╗
║   🌍 CHECK MY TOOLS LIVE HERE              ║
║                By Parikshit Singh Baghel                         ║
╠══════════════════════════════════════════════════════════════════╣
║   Type 'help' for available commands                             ║
║   ⚠️  Educational Use Only - Real API Analysis                   ║
╚══════════════════════════════════════════════════════════════════╝
`,
  }), []);

  // Show welcome message and auto-focus the input on mount
  useEffect(() => {
    setHistory([welcomeMessage]);
    inputRef.current?.focus();
  }, [welcomeMessage]);

  // Auto-scroll to the bottom whenever new output is added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  // ── IP Analysis API Call ──────────────────────────────

  /**
   * Send an IP address to the backend for intelligence analysis.
   * @param {string} ip — IPv4 address to analyse.
   * @returns {{ type: string, content: string }} Terminal entry object.
   */
  const analyzeIP = async (ip) => {
    setIsLoading(true);
    const endpoint = BACKEND_URL ? `${BACKEND_URL}/api/ip-intel` : '/api/ip-intel';

    try {
      const response = await axios.post(endpoint, { ip });
      return { type: 'output', content: formatIPResult(response.data) };
    } catch (error) {
      // Distinguish between network errors (can't reach server) and API errors
      if (error.request && !error.response) {
        if (!BACKEND_URL) {
          return {
            type: 'error',
            content:
              'Error: Network Error - unable to reach serverless function. ' +
              'Ensure you set environment variables (IPINFO_TOKEN and ABUSEIPDB_API_KEY) ' +
              'on Netlify and that the function is deployed.',
          };
        }
        return {
          type: 'error',
          content: `Error: Network Error - could not reach backend at ${BACKEND_URL}`,
        };
      }

      const errorMsg =
        error.response?.data?.detail ||
        error.response?.data?.error ||
        error.message ||
        'Analysis failed';

      return { type: 'error', content: `Error: ${errorMsg}` };
    } finally {
      setIsLoading(false);
    }
  };

  // ── Format API Response into ASCII Table ──────────────

  /**
   * Turn the raw API response object into a nicely formatted
   * ASCII-art table for display inside the terminal.
   */
  const formatIPResult = (data) => {
    if (data.error) {
      return `\n⚠️ Error: ${data.error}\n`;
    }

    const vpnStatus = data.vpn_detected ? 'YES 🚨' : 'NO ✅';
    const riskEmoji =
      data.risk_level === 'HIGH' ? '🔴' :
      data.risk_level === 'MEDIUM' ? '🟠' : '🟢';

    return `
┌──────────────────────────────────────────────────────────────────┐
│                      TARGET PROFILE                              │
├──────────────────────────────────────────────────────────────────┤
│ 🌐 IP Address     : ${data.ip.padEnd(43)}│
│ 📍 Location       : ${(data.city + ', ' + data.region + ', ' + data.country).slice(0, 43).padEnd(43)}│
│ 🧭 Coordinates    : ${(data.latitude + ', ' + data.longitude).padEnd(43)}│
│ 🏷️ ASN            : ${data.asn.padEnd(43)}│
│ 🏢 Organization   : ${data.organization.slice(0, 43).padEnd(43)}│
├──────────────────────────────────────────────────────────────────┤
│                   NETWORK CHARACTERISTICS                        │
├──────────────────────────────────────────────────────────────────┤
│ 🔐 VPN Detected   : ${vpnStatus.padEnd(43)}│
│ 🧠 IP Type        : ${data.ip_type.slice(0, 43).padEnd(43)}│
│ 📡 TTL Value      : ${(data.ttl || 'Unavailable').toString().padEnd(43)}│
│ 🖥️ OS Hint        : ${data.os_hint.slice(0, 43).padEnd(43)}│
├──────────────────────────────────────────────────────────────────┤
│                    THREAT INTELLIGENCE                           │
├──────────────────────────────────────────────────────────────────┤
│ ⚠️ Abuse Score    : ${(data.abuse_score + ' %').padEnd(43)}│
│ 📄 Reports Count  : ${data.total_reports.toString().padEnd(43)}│
│ 🚦 Risk Level     : ${(riskEmoji + ' ' + data.risk_level).padEnd(43)}│
└──────────────────────────────────────────────────────────────────┘
`;
  };

  // ── Command Processor ─────────────────────────────────

  /**
   * Parse and execute a terminal command.
   * @param {string} cmd — Raw input string from the user.
   * @returns {{ type: string, content: string } | null}
   */
  const processCommand = async (cmd) => {
    const parts = cmd.trim().split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    switch (command) {

      case 'help':
        return {
          type: 'output',
          content: `
╔══════════════════════════════════════════════════════════════════╗
║                    AVAILABLE COMMANDS                            ║
╠══════════════════════════════════════════════════════════════════╣
║  help              Show this help message                        ║
║  clear             Clear terminal screen                         ║
║  ip-intel <ip>     Full IP intelligence & threat analysis        ║
║  about             About this terminal                           ║
╠══════════════════════════════════════════════════════════════════╣
║  Example: ip-intel 8.8.8.8                                       ║
╚══════════════════════════════════════════════════════════════════╝
`,
        };

      case 'clear':
        setHistory([welcomeMessage]);
        return null;

      case 'tools':
        return {
          type: 'output',
          content: `
┌──────────────────────────────────────────────────────────────────┐
│                  AVAILABLE SECURITY TOOL                         │
├──────────────────────────────────────────────────────────────────┤
${terminalTools.map((t) => `│ ${t.command.padEnd(16)} ${t.description.slice(0, 47).padEnd(47)}│`).join('\n')}
└──────────────────────────────────────────────────────────────────┘
`,
        };

      case 'ip-intel': {
        if (!args) {
          return { type: 'error', content: 'Usage: ip-intel <ip_address>\nExample: ip-intel 8.8.8.8' };
        }

        // Basic IPv4 validation
        const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
        if (!ipRegex.test(args)) {
          return { type: 'error', content: 'Invalid IP address format.\nExample: ip-intel 8.8.8.8' };
        }

        return await analyzeIP(args);
      }

      case 'about':
        return {
          type: 'output',
          content: `
┌──────────────────────────────────────────────────────────────────┐
│          PARIKSHIT'S IP INTELLIGENCE TERMINAL                    │
├──────────────────────────────────────────────────────────────────┤
│ Version: 1.0.0                                                   │
│ Author:  Parikshit Singh Baghel                                  │
│ Purpose: Real IP Intelligence & Threat Analysis                  │
│                                                                  │
│ This terminal provides REAL cybersecurity analysis:              │
│  • IPinfo API for geolocation & organization data                │
│  • AbuseIPDB for threat intelligence scoring                     │
│  • VPN/Proxy detection algorithms                                │
│  • OS fingerprinting via TTL analysis                            │
│                                                                  │
│ ⚠️  For educational and authorized use only                      │
└──────────────────────────────────────────────────────────────────┘
`,
        };

      default:
        return {
          type: 'error',
          content: `Command not found: ${command}\nType 'help' for available commands.`,
        };
    }
  };

  // ── Form Submission ───────────────────────────────────

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Add the typed command to the visible history
    const newHistory = [...history, { type: 'command', content: input }];
    setHistory(newHistory);
    setCommandHistory([...commandHistory, input]);
    setHistoryIndex(-1);

    const currentInput = input;
    setInput('');

    // Show a loading indicator for async commands
    if (currentInput.toLowerCase().startsWith('ip-intel')) {
      setHistory([...newHistory, { type: 'loading', content: 'Analyzing IP address... Please wait...' }]);
    }

    const result = await processCommand(currentInput);

    if (result) {
      // Replace any loading messages with the actual result
      setHistory((prev) => {
        const filtered = prev.filter((h) => h.type !== 'loading');
        return [...filtered, result];
      });
    }
  };

  // ── Arrow-key History Navigation ──────────────────────

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  // ── Render ────────────────────────────────────────────

  return (
    <div
      className={`fixed bg-black transition-all duration-300 z-50 ${
        isFullScreen
          ? 'inset-0'
          : 'bottom-0 left-0 right-0 h-[60vh] border-t border-[rgba(0,255,209,0.3)]'
      }`}
    >
      {/* ─── Terminal Header ─────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0a0a0a] border-b border-[rgba(0,255,209,0.2)]">

        {/* Traffic-light dots + title */}
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"
              aria-label="Close terminal"
            ></button>
            <button
              className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors"
              aria-label="Minimise terminal"
            ></button>
            <button
              onClick={onToggleFullScreen}
              className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors"
              aria-label="Toggle full-screen"
            ></button>
          </div>

          <div className="flex items-center gap-2 ml-4">
            <Terminal className="w-4 h-4 text-[#00FFD1]" />
            <span className="font-mono text-sm text-[rgba(255,255,255,0.7)]">
              ip-intel@parikshit:~
            </span>
            {isLoading && (
              <span className="ml-2 text-[#00FFD1] text-xs animate-pulse">● Analyzing...</span>
            )}
          </div>
        </div>

        {/* Maximise / Close buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleFullScreen}
            className="p-2 text-[rgba(255,255,255,0.5)] hover:text-white transition-colors"
            aria-label="Toggle full-screen"
          >
            {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-2 text-[rgba(255,255,255,0.5)] hover:text-white transition-colors"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ─── Terminal Body (scrollable output) ────────── */}
      <div
        ref={terminalRef}
        className="h-[calc(100%-100px)] overflow-y-auto p-4 font-mono text-sm"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((entry, index) => (
          <div key={index} className="mb-2">
            {/* Kali-style command prompt */}
            {entry.type === 'command' && (
              <div className="flex items-center gap-2">
                <span className="text-[#00FFD1]">┌──(parikshit㉿security)</span>
                <span className="text-white">-[~]</span>
              </div>
            )}
            {entry.type === 'command' && (
              <div className="flex items-center gap-2">
                <span className="text-[#00FFD1]">└─$</span>
                <span className="text-white">{entry.content}</span>
              </div>
            )}

            {/* System messages (in accent colour) */}
            {entry.type === 'system' && (
              <pre className="text-[#00FFD1] whitespace-pre-wrap">{entry.content}</pre>
            )}

            {/* Command output */}
            {entry.type === 'output' && (
              <pre className="text-[rgba(255,255,255,0.85)] whitespace-pre-wrap">{entry.content}</pre>
            )}

            {/* Error messages */}
            {entry.type === 'error' && (
              <pre className="text-red-400 whitespace-pre-wrap">{entry.content}</pre>
            )}

            {/* Loading spinner */}
            {entry.type === 'loading' && (
              <div className="flex items-center gap-2 text-[#00FFD1]">
                <span className="animate-spin">⟳</span>
                <span>{entry.content}</span>
              </div>
            )}
          </div>
        ))}

        {/* ─── Input Line ──────────────────────────── */}
        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-[#00FFD1]">┌──(parikshit㉿security)</span>
            <span className="text-white">-[~]</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#00FFD1]">└─$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-white caret-[#00FFD1]"
              autoFocus
              spellCheck={false}
              disabled={isLoading}
              placeholder={isLoading ? 'Processing...' : ''}
            />
            <span className="w-2 h-5 bg-[#00FFD1] animate-pulse"></span>
          </div>
        </form>
      </div>

      {/* ─── Quick Commands Bar ────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 px-4 py-2 bg-[#0a0a0a] border-t border-[rgba(255,255,255,0.1)] flex items-center gap-2 overflow-x-auto">
        <span className="text-xs text-[rgba(255,255,255,0.4)] font-mono">Quick:</span>

        {['help', 'ip-intel 8.8.8.8', 'ip-intel 1.1.1.1', 'about'].map((cmd) => (
          <button
            key={cmd}
            onClick={() => {
              if (!isLoading) {
                setInput(cmd);
                inputRef.current?.focus();
              }
            }}
            disabled={isLoading}
            className="px-3 py-1 text-xs font-mono bg-[rgba(0,255,209,0.1)] text-[#00FFD1] border border-[rgba(0,255,209,0.2)] hover:bg-[rgba(0,255,209,0.2)] transition-colors whitespace-nowrap disabled:opacity-50"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TerminalSection;
