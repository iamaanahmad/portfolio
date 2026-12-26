"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import {
  Box, Github, ExternalLink, ChevronRight, Zap,
  Mail, MapPin, Send, Linkedin, Twitter, Star, GitFork,
  Menu, X, ArrowUpRight, Code2, Sparkles, Globe, Cpu,
  Search, BookOpen, Languages, Copy, Check, ArrowUp,
  FileText, Feather, Bot, Target
} from 'lucide-react';
import GitHubActivity from '@/components/GitHubActivity';
import { useGithubStats } from '@/lib/useGithubStats';
import Image from 'next/image';
import DotGlobe from '@/components/DotGlobe';
import WordSwap from '@/components/WordSwap';

// ============================================================
//  CONFIG — single source of truth for personal data
// ============================================================
const PROFILE = {
  name: "Amaan Ahmad",
  role: "Full-Stack & AI Engineer · Founder, CIT India",
  handle: "iamaanahmad",
  tagline:
    "Architecting high-performance Web & Mobile Applications to drive digital growth for clients, backed by specialized depth in autonomous AI agents, Solana protocols, and multilingual AI models.",
  location: "New Delhi, India",
  email: "amaan@cit.org.in",
  resume: "/Resume.Techie.pdf",
  photo: "/amaan-photo.jpg",
  links: {
    github: "https://github.com/iamaanahmad",
    linkedin: "https://linkedin.com/in/iamaanahmad",
    twitter: "https://x.com/i_amaanahmad",
    company: "https://www.cit.org.in/",
    amazonAuthor: "https://www.amazon.com/author/amaan",
    amazonBooks: "http://amazon.com/stores/author/B0F9TNJJVL/allbooks",
    knowledgeSense: "https://www.knowledgesense.in/author/administer/",
  },
};

// ============================================================
//  HOOKS & UTILITIES
// ============================================================
const useScrambleText = (text: string, speed = 45) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((letter, index) => {
            if (letter === " ") return " ";
            if (index < iterations) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      if (iterations >= text.length) clearInterval(interval);
      iterations += 1 / 3;
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, chars]);

  return displayText;
};

const DecryptedText = ({ text, className }: { text: string; className?: string }) => {
  const displayText = useScrambleText(text);
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
}

const MagneticButton = ({ children, className, onClick, variant = "primary" }: MagneticButtonProps) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((clientX - (left + width / 2)) * 0.25);
    y.set((clientY - (top + height / 2)) * 0.25);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  const baseStyles =
    "relative px-6 py-3 rounded-md font-mono text-sm uppercase tracking-wider transition-colors duration-300 border overflow-hidden group cursor-pointer";
  const variants = {
    primary: "bg-cyan-500/10 border-cyan-600 text-cyan-300 hover:text-[#ffffff]",
    secondary: "bg-transparent border-slate-700 text-slate-300 hover:border-white hover:text-white",
    outline: "bg-transparent border-white/15 text-white hover:bg-white/10",
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`${baseStyles} ${variants[variant]} ${className ?? ""}`}
      onClick={onClick}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
      {variant === "primary" && (
        <div className="absolute inset-0 -z-0 bg-cyan-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      )}
    </motion.button>
  );
};

// ============================================================
//  VISUAL EFFECTS
// ============================================================
const CornerBrackets = () => (
  <>
    <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-cyan-500/50" />
    <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-cyan-500/50" />
    <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-cyan-500/50" />
    <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-cyan-500/50" />
  </>
);

const BootSequence = ({ onComplete }: { onComplete: () => void }) => {
  const [lines, setLines] = useState<string[]>([]);
  const bootText = [
    "INITIALIZING_CORE_SYSTEMS...",
    "LOADING_KERNEL_MODULES [OK]",
    "CONNECTING_TO_MAINNET...",
    "LOADING_GITHUB_DATA & AUTHOR_PROFILE...",
    "SYSTEM_READY",
  ];

  useEffect(() => {
    let delay = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    bootText.forEach((line, index) => {
      delay += Math.random() * 180 + 90;
      timers.push(
        setTimeout(() => {
          setLines((prev) => [...prev, line]);
          if (index === bootText.length - 1) timers.push(setTimeout(onComplete, 500));
        }, delay)
      );
    });
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="dark-surface fixed inset-0 bg-black z-[100] flex items-center justify-center font-mono text-emerald-400 p-8"
    >
      <div className="w-full max-w-lg">
        <div className="text-cyan-600 mb-4 text-xs">{`> ${PROFILE.handle}@portfolio — secure shell`}</div>
        {lines.map((line, i) => (
          <div key={i} className="mb-1 border-b border-emerald-900/30 pb-1 text-sm">
            <span className="opacity-50 mr-4">{`00${i + 1}`}</span>
            {line}
          </div>
        ))}
        <div className="animate-pulse mt-4">_</div>
        <button
          onClick={onComplete}
          className="mt-8 text-[10px] uppercase tracking-widest text-slate-600 hover:text-cyan-400 transition-colors cursor-pointer"
        >
          [ press to skip ]
        </button>
      </div>
    </motion.div>
  );
};

// ============================================================
//  PROJECT DATA & TYPES
// ============================================================
const TechBadge = ({ text }: { text: string }) => (
  <span className="inline-flex items-center px-2 py-1 rounded text-[11px] font-mono font-bold bg-slate-800/80 text-cyan-300 border border-slate-700 uppercase tracking-wider mr-1.5 mb-1.5">
    {text}
  </span>
);

interface Project {
  title: string;
  desc: string;
  tech: string[];
  status: string;
  link: string;
  metric: string;
  stars?: number;
  forks?: number;
  longDesc?: string;
  /** ISO month (YYYY-MM) of the last push on GitHub. Drives the "Latest" tab. */
  pushed?: string;
}

const formatPushed = (iso?: string) => {
  if (!iso) return null;
  const [y, m] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
};

const statusStyle = (status: string) => {
  switch (status) {
    case 'Production': return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    case 'Open Source': return 'bg-sky-500/10 text-[#0369a1] border-sky-500/30';
    case 'Research': return 'bg-blue-500/15 text-blue-300 border-blue-500/30';
    case 'Social Impact': return 'bg-pink-500/15 text-pink-300 border-pink-500/30';
    case 'Language AI': return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
    default: return 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30';
  }
};

const ProjectCard = ({ project, index, onSelect }: { project: Project; index: number; onSelect: (p: Project) => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay: (index % 3) * 0.08, duration: 0.4 }}
    onMouseMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
    }}
    className="glow-card spotlight-card group relative bg-slate-900/70 shadow-sm border border-slate-800 hover:border-cyan-500/50 rounded-lg transition-all duration-300 overflow-hidden flex flex-col h-full"
  >
    <div className="p-6 relative z-10 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-mono uppercase">
          <Box size={14} />
          <span>{formatPushed(project.pushed) ? `Updated ${formatPushed(project.pushed)}` : `PRJ-${(index + 1).toString().padStart(3, '0')}`}</span>
        </div>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${statusStyle(project.status)}`}>
          {project.status}
        </span>
      </div>

      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors font-mono flex items-center justify-between">
        <span className="flex items-center gap-2">
          {project.title}
        </span>
        <button
          onClick={() => onSelect(project)}
          aria-label={`View details for ${project.title}`}
          className="p-1 rounded text-slate-500 hover:text-cyan-400 hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ArrowUpRight className="w-5 h-5 text-cyan-400" />
        </button>
      </h3>

      <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
        {project.desc}
      </p>

      <div className="flex flex-wrap mb-5">
        {project.tech.map((t) => <TechBadge key={t} text={t} />)}
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-800 pt-4 mt-auto">
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-mono text-cyan-300 hover:text-white flex items-center gap-1.5"
        >
          {project.link.includes('github.com') ? <Github size={13} /> : <ExternalLink size={13} />}
          {project.link.includes('github.com') ? 'REPOS' : 'LIVE'}
        </a>
        <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
          {typeof project.stars === 'number' && project.stars > 0 && (
            <span className="flex items-center gap-1"><Star size={12} className="text-yellow-500 fill-yellow-500/20" /> {project.stars}</span>
          )}
          {typeof project.forks === 'number' && project.forks > 0 && (
            <span className="flex items-center gap-1"><GitFork size={12} /> {project.forks}</span>
          )}
          <span className="flex items-center gap-1 text-cyan-600"><Zap size={12} /> {project.metric}</span>
        </div>
      </div>
    </div>
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-[1200ms] pointer-events-none" />
  </motion.div>
);

const ProjectModal = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-slate-900 border border-cyan-500/40 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl font-mono text-slate-200"
        >
          <CornerBrackets />
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 p-2.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3 mb-3">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${statusStyle(project.status)}`}>
              {project.status}
            </span>
            <span className="text-xs text-cyan-600 uppercase tracking-widest">{project.metric}</span>
          </div>

          <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-white mb-4 pr-10">{project.title}</h3>

          <p className="text-slate-300 text-sm leading-relaxed mb-6">
            {project.longDesc || project.desc}
          </p>

          <div className="mb-6">
            <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Tech used:</h4>
            <div className="flex flex-wrap">
              {project.tech.map((t) => <TechBadge key={t} text={t} />)}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800 pt-6">
            <div className="flex items-center gap-4 text-xs text-slate-400">
              {typeof project.stars === 'number' && (
                <span className="flex items-center gap-1"><Star size={14} className="text-yellow-500" /> {project.stars} Stars</span>
              )}
              {typeof project.forks === 'number' && (
                <span className="flex items-center gap-1"><GitFork size={14} /> {project.forks} Forks</span>
              )}
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2 rounded bg-cyan-500 text-black font-bold text-xs hover:bg-[#22d3ee] transition-colors flex items-center gap-2"
            >
              Open Link <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ============================================================
//  INTERACTIVE CLI TERMINAL COMPONENT (Internal Scroll Fixed)
// ============================================================
const InteractiveTerminal = ({ onToast }: { onToast: (msg: string) => void }) => {
  const [history, setHistory] = useState<Array<{ type: 'input' | 'output'; text: string }>>([
    { type: 'output', text: "Amaan Ahmad CLI [Version 3.2.0]" },
    { type: 'output', text: "Type 'help' to list available system commands." },
  ]);
  const [inputVal, setInputVal] = useState('');
  const terminalScrollRef = useRef<HTMLDivElement>(null);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { type: 'input' as const, text: `$ ${cmd}` }];

    switch (trimmed) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `COMMANDS:
  whoami    - Short bio and focus areas
  projects  - List top open-source repositories & products
  skills    - Technical skills and languages
  books     - View published Amazon eBooks & KnowledgeSense articles
  contact   - Email and social links
  resume    - Download technical resume PDF
  github    - Open GitHub profile in new tab
  latest    - Show the most recently updated repos
  coffee    - You earned it
  sudo hire - Quick hire directive
  clear     - Clear terminal buffer`,
        });
        break;
      case 'whoami':
        newHistory.push({
          type: 'output',
          text: "Amaan Ahmad — AI-Native Full-Stack Engineer & Founder @ CIT India.\nPrimary Focus: Custom Web & Mobile Application Engineering.\nSpecialized Pillars: Autonomous AI Tooling, Solana Protocols, Multilingual AI Datasets & Technical Publishing.",
        });
        break;
      case 'projects':
        newHistory.push({
          type: 'output',
          text: "TOP REPOS:\n- kiro-pro-free (176★) - Educational Kiro IDE tool\n- everything-muse (93★) - Meta Muse AI agent guide\n- agents-video-editing-skills (58★) - Video editing skills for AI agents\n- everything-kiro (32★) - Kiro IDE agents & configs\n- everything-codex (4★) - Codex skills, plugins & AGENTS.md\n- AgentMarket - On-chain AI agent marketplace (Solana)\n- Alpenglow Verifier (4★) - Solana consensus TLA+ verification",
        });
        break;
      case 'skills':
        newHistory.push({
          type: 'output',
          text: "PRIMARY ENGINE: TypeScript, Next.js, React, React Native, Python, Node.js, Cloud APIs.\nSPECIALIZED PILLARS: Solana, Anchor, Rust, TLA+, MCP, AI Agents, RLHF & Multilingual Datasets (Hindi, Urdu, English).",
        });
        break;
      case 'books':
      case 'writing':
        newHistory.push({
          type: 'output',
          text: `PUBLISHING & ARTICLES:\n- Amazon Kindle Author: ${PROFILE.links.amazonAuthor}\n- KnowledgeSense Writer: ${PROFILE.links.knowledgeSense}`,
        });
        break;
      case 'resume':
        window.open(PROFILE.resume, '_blank');
        newHistory.push({ type: 'output', text: "Downloading resume PDF..." });
        break;
      case 'contact':
        newHistory.push({
          type: 'output',
          text: `Email: ${PROFILE.email}\nGitHub: ${PROFILE.links.github}\nLinkedIn: ${PROFILE.links.linkedin}\nTwitter: ${PROFILE.links.twitter}`,
        });
        break;
      case 'github':
        window.open(PROFILE.links.github, '_blank');
        newHistory.push({ type: 'output', text: "Opening GitHub profile..." });
        break;
      case 'sudo hire':
        onToast("Redirecting to contact form...");
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        newHistory.push({ type: 'output', text: "ACCESS GRANTED: Opening contact form." });
        break;
      case 'latest':
        newHistory.push({
          type: 'output',
          text: `LATEST PUSHES:\n${latestProjects.slice(0, 5).map((p) => `- ${p.title} (${formatPushed(p.pushed)}) - ${p.metric}`).join('\n')}`,
        });
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'coffee':
        newHistory.push({ type: 'output', text: "   ( (\n    ) )\n  .______.\n  |      |]\n  \\      /\n   `----'\nBrewing... build passes on the second try." });
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      default:
        newHistory.push({
          type: 'output',
          text: `command not found: ${trimmed}. Type 'help' for available commands.`,
        });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  // Scroll internal terminal box only — NOT window scrollIntoView
  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className="dark-surface rounded-md bg-[#0c0c0c] border border-slate-800 overflow-hidden font-mono text-sm shadow-2xl relative flex flex-col h-[420px]">
      <CornerBrackets />
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
          <span className="text-slate-500 text-xs ml-2">amaan@cit-india: ~ interactive shell</span>
        </div>
        <span className="text-[10px] text-cyan-400 uppercase">CLI 3.2</span>
      </div>

      <div ref={terminalScrollRef} className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3 text-slate-300">
        {history.map((item, i) => (
          <div key={i} className={item.type === 'input' ? 'text-cyan-400 font-bold' : 'text-slate-400 whitespace-pre-wrap leading-relaxed'}>
            {item.text}
          </div>
        ))}
      </div>

      {/* Command suggestion buttons */}
      <div className="px-4 py-2 border-t border-slate-800/60 bg-slate-950/60 flex items-center gap-2 overflow-x-auto text-[11px]">
        <span className="text-slate-400 shrink-0 font-bold">Click to run:</span>
        {['whoami', 'projects', 'latest', 'skills', 'books', 'resume', 'contact', 'coffee', 'sudo hire', 'clear'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => handleCommand(cmd)}
            className="px-3 py-2 rounded bg-slate-800 text-cyan-300 hover:bg-cyan-500 hover:text-black transition-colors shrink-0 cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Input row */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(inputVal);
        }}
        className="flex items-center px-4 py-3 bg-slate-900 border-t border-slate-800"
      >
        <span className="text-emerald-500 mr-2 font-bold">➜</span>
        <input
          type="text"
          aria-label="Terminal command"
          autoComplete="off"
          spellCheck={false}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Type command ('help', 'projects', 'skills', 'books', 'resume')..."
          className="w-full bg-transparent text-white focus:outline-none font-mono text-sm placeholder:text-slate-500"
        />
        <button type="submit" aria-label="Run command" className="p-2 text-slate-400 hover:text-cyan-400 cursor-pointer">
          <ChevronRight size={16} />
        </button>
      </form>
    </div>
  );
};

const ExperienceTimeline = () => {
  const items = [
    { year: "2026", role: "AI-Native Full-Stack & Tooling Architect", desc: "Author of kiro-pro-free (176★), everything-muse (93★), agents-video-editing-skills (58★), and everything-kiro (32★). Building multi-agent AI tooling around skills, plugins, AGENTS.md, and MCP." },
    { year: "2025", role: "Founder & Lead Developer @ CIT India", desc: "Delivering high-performance Web & Mobile platforms, Solana protocols, and enterprise software (AgentMarket, FirstStep SDK)." },
    { year: "2024", role: "Web3 & AI Verification Engineer", desc: "Wrote a TLA+ specification of Solana's Alpenglow consensus protocol and model-checked it (alpenglow-verifier, 100% verification success)." },
    { year: "2023", role: "Multilingual AI & Translation Specialist", desc: "Specializing in Data Annotation, AI Model Training, Transliteration, Subtitling, and localization across Hindi, Urdu and English." },
    { year: "2022", role: "Community Lead & Full-Stack Developer", desc: "Grew the Free Fire Community to 450K+ members and created FreeFireItems explorer with open data APIs." },
  ];

  return (
    <div className="relative border-l border-slate-800 ml-4 space-y-8 py-2">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="relative pl-8 group"
        >
          <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-600 group-hover:bg-cyan-500 group-hover:border-cyan-400 transition-colors" />
          <div className="font-mono text-xs text-cyan-600 mb-1">{item.year}</div>
          <h4 className="text-lg font-bold text-white mb-1">{item.role}</h4>
          <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  );
};

const EducationTimeline = () => {
  const educationItems = [
    {
      year: "Feb 2025 – Apr 2028",
      degree: "Bachelor of Information Technology",
      institution: "Maulana Mazharul Haque Arabic and Persian University (MMHAPU), Patna",
      field: "Computer Science",
      desc: "Currently pursuing Bachelor's degree in Information Technology with focus on Computer Science fundamentals and modern software development practices.",
    },
    {
      year: "Jun 2020 – Jul 2023",
      degree: "Diploma in Electrical and Electronics Engineering",
      institution: "Maulana Azad National Urdu University, Hyderabad",
      field: "Electrical & Electronics Engineering",
      desc: "Core coursework in Electrical & Electronics Engineering fundamentals. Practical experience in technical systems, hardware, and IT concepts.",
    },
  ];

  return (
    <div className="relative border-l border-slate-800 ml-4 space-y-8 py-2">
      {educationItems.map((item, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="relative pl-8 group">
          <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-600 group-hover:bg-cyan-500 group-hover:border-cyan-400 transition-colors" />
          <div className="font-mono text-xs text-cyan-600 mb-1">{item.year}</div>
          <h4 className="text-lg font-bold text-white mb-1">{item.degree}</h4>
          <p className="text-sm text-slate-300 mb-1 font-semibold">{item.institution}</p>
          <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  );
};

const TechMarquee = ({ items, reverse = false }: { items: string[]; reverse?: boolean }) => (
  <div className="flex overflow-hidden py-4 group relative select-none">
    <div className={`flex gap-6 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} group-hover:[animation-play-state:paused]`}>
      {[...items, ...items, ...items, ...items].map((tech, i) => (
        <div
          key={`${tech}-${i}`}
          className="px-6 py-3 rounded-full bg-slate-900/60 shadow-sm border border-cyan-500/20 text-cyan-300 font-mono text-sm whitespace-nowrap backdrop-blur-md hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.05)] flex items-center gap-2.5"
        >
          <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" aria-hidden="true" />
          {tech}
        </div>
      ))}
    </div>
  </div>
);

// ============================================================
//  REAL CURATED GITHUB PROJECTS & CATEGORIES
// ============================================================
const aiProjects: Project[] = [
  {
    title: "everything-muse",
    desc: "Guide to Meta's Muse AI agent: Muse Code CLI, Meta Model API, connectors, MCP, Chrome extension, skills and examples.",
    tech: ["Meta Muse", "MCP", "Skills", "Guide"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/everything-muse",
    metric: "93★ Stars", stars: 93, forks: 17, pushed: "2026-12",
  },
  {
    title: "agents-video-editing-skills",
    desc: "Video editing skills for AI coding agents (Claude Code, Codex, Kiro, Copilot, Antigravity, Cursor) using FFmpeg, Remotion, captions and voiceover.",
    tech: ["Python", "FFmpeg", "Remotion", "Agent Skills"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/agents-video-editing-skills",
    metric: "58★ Stars", stars: 58, forks: 20, pushed: "2026-12",
  },
  {
    title: "iloveweb",
    desc: "Free browser extension for web developers: CSS inspector, color eyedropper, responsive preview, asset downloader, screenshots and page debugging.",
    tech: ["JavaScript", "Browser Extension", "DevTools", "MCP"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/iloveweb",
    metric: "Extension", pushed: "2026-12",
  },
  {
    title: "iloveweb-mcp",
    desc: "MCP server that lets AI coding agents inspect and debug live pages in a real browser: overflow, matched CSS, accessibility, SEO and screenshots.",
    tech: ["TypeScript", "MCP", "Accessibility", "Browser Automation"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/iloveweb-mcp",
    metric: "MCP Server", pushed: "2026-12",
  },
  {
    title: "agent-relay",
    desc: "Secure task delegation between AI agents over MCP, with human-in-the-loop approvals.",
    tech: ["TypeScript", "MCP", "AI Agents", "Approvals"],
    status: "Production",
    link: "https://agentrelay.cit.org.in/",
    metric: "Agent Ops", pushed: "2026-11",
  },
  {
    title: "bughunter-skills",
    desc: "85 bug bounty and pentest SKILL.md files for Kiro, Claude Code, Codex, Windsurf, Antigravity and OpenCode.",
    tech: ["Python", "Agent Skills", "Security Research"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/bughunter-skills",
    metric: "85 Skills", stars: 2, forks: 1, pushed: "2026-11",
  },
  {
    title: "polished-ui-skills",
    desc: "Agent Skill and one-command installer that steers AI coding agents toward polished UI instead of generic, vibe-coded output.",
    tech: ["JavaScript", "Agent Skills", "UI/UX", "CLI"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/polished-ui-skills",
    metric: "UI Skill", stars: 5, pushed: "2026-11",
  },
  {
    title: "agentforge",
    desc: "Self-hosted AI operator platform with specialist workers, durable task execution, sandboxed code and browser tools, and strict human approval controls.",
    tech: ["Python", "AI Agents", "Sandboxing", "Self-hosted"],
    status: "Research",
    link: "https://github.com/iamaanahmad/agentforge",
    metric: "Operator Platform", pushed: "2026-10",
  },
  {
    title: "kiro-pro-free",
    desc: "Educational open-source developer tool demonstrating IDE techniques, machine ID reset, and auto-update management for Kiro IDE.",
    tech: ["Python", "Kiro IDE", "Developer Tools", "Agentic Tooling"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/kiro-pro-free",
    metric: "176★ Stars", stars: 176, forks: 50,
    longDesc: "kiro-pro-free is a widely popular open-source educational utility built for Kiro IDE power users. Features automatic machine ID resetting, auto-update management, and token optimization.",
  },
  {
    title: "everything-kiro",
    desc: "The complete ecosystem of Kiro IDE configs, custom agents, skills, hooks, and MCP integrations for developer productivity.",
    tech: ["Kiro IDE", "MCP", "Skills", "Hooks", "LLM"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/everything-kiro",
    metric: "32★ Stars", stars: 32, forks: 6,
    longDesc: "Comprehensive collection of agent workflows, custom MCP servers, automation hooks, and developer skills tailored for Kiro IDE environment.",
  },
  {
    title: "everything-antigravity",
    desc: "The definitive collection of production-ready agents, skills, and configurations for Google's Antigravity IDE.",
    tech: ["Antigravity", "AI Agents", "Skills", "Developer Tools"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/everything-antigravity",
    metric: "Antigravity IDE", stars: 4, forks: 1,
    longDesc: "Specialized skill packs, background agent workflows, and automation rules engineered specifically for Google Antigravity IDE.",
  },
  {
    title: "everything-codex",
    desc: "Production-ready Codex workflows built around skills, plugins, AGENTS.md, hooks, and MCP for repo setup and agent automation.",
    tech: ["Codex", "AGENTS.md", "Plugins", "MCP", "Skills"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/everything-codex",
    metric: "Codex Ops", stars: 4, forks: 1,
    longDesc: "Battle-tested Codex infrastructure including AGENTS.md standards, custom plugins, execution hooks, and MCP server integrations.",
  },
  {
    title: "AgoraCare",
    desc: "Voice-first healthcare companion that helps elderly users and caregivers manage medications and appointments through natural conversation.",
    tech: ["TypeScript", "Agora", "Healthcare AI", "Voice AI"],
    status: "Production",
    link: "https://github.com/iamaanahmad/AgoraCare",
    metric: "Voice AI",
    longDesc: "AI voice assistant using real-time audio streams to aid patients in medication tracking, symptom logging, and emergency contact alerts.",
  },
  {
    title: "ClinAssist Gemini",
    desc: "Gemini-powered clinical AI assistant converting patient histories and voice notes into structured insights safely and explainably.",
    tech: ["TypeScript", "Gemini", "Healthcare AI"],
    status: "Research",
    link: "https://github.com/iamaanahmad/ClinAssistGemini",
    metric: "Clinical AI",
  },
  {
    title: "AI Resume Maker",
    desc: "AI-powered resume builder for creating ATS-friendly resumes with instant formatting. Free and open source.",
    tech: ["Next.js", "Gemini", "ATS", "React"],
    status: "Production",
    link: "https://freeresumebuilderai.hindustan.site/",
    metric: "ATS-Ready",
  },
  {
    title: "Certificate Generator",
    desc: "Open-source web tool for bulk certificate generation, custom layouts, and AI-assisted credential verification.",
    tech: ["TypeScript", "Gemini", "Canvas"],
    status: "Production",
    link: "https://iamaanahmad.github.io/CertificateGenerator/",
    metric: "Bulk Gen",
  },
];

const web3Projects: Project[] = [
  {
    title: "PegLens",
    desc: "Sizes tokenized stock purchases on Solana within your premium limit.",
    tech: ["TypeScript", "Solana", "Tokenized Stocks"],
    status: "Production",
    link: "https://peglense.vercel.app",
    metric: "Solana DeFi", pushed: "2026-12",
  },
  {
    title: "ProofQuest",
    desc: "Request real-world evidence, receive a signed proof packet, and release USDC when you approve. Built for Solana Mobile.",
    tech: ["TypeScript", "Solana", "USDC", "Mobile"],
    status: "Production",
    link: "https://github.com/iamaanahmad/proofquest",
    metric: "Proof Escrow", pushed: "2026-11",
  },
  {
    title: "AgentMarket",
    desc: "Decentralized marketplace to hire autonomous AI agents on Solana with native SOL micro-payments and smart contract verification.",
    tech: ["Python", "Solana", "Smart Contracts", "AI Marketplace"],
    status: "Production",
    link: "https://github.com/iamaanahmad/agentmarket",
    metric: "Solana AI", stars: 1,
    longDesc: "An on-chain protocol where autonomous AI agents register capabilities, execute requested tasks, and verify deliverables via Solana smart contracts.",
  },
  {
    title: "FirstStep SDK",
    desc: "Open-source Solana SDK removing Web3 onboarding friction through guest accounts, embedded wallets, and sponsored gas transactions.",
    tech: ["TypeScript", "Solana", "SDK", "Web3 UX"],
    status: "Production",
    link: "https://github.com/iamaanahmad/firststep",
    metric: "Web3 SDK",
    longDesc: "Developer framework for Web3 apps on Solana that allows instant friction-free user onboarding without requiring upfront wallet setup.",
  },
  {
    title: "Alpenglow Verifier",
    desc: "Mathematical proof of Solana's Alpenglow consensus protocol with 100% verification success using TLA+ formal methods.",
    tech: ["TLA+", "Formal Verification", "Solana", "Consensus"],
    status: "Research",
    link: "https://github.com/iamaanahmad/alpenglow-verifier",
    metric: "100% Verified", stars: 4,
    longDesc: "Formal mathematical specification and model verification of Solana's Alpenglow protocol using TLA+ to prove fault tolerance guarantees.",
  },
  {
    title: "AIArtify",
    desc: "Generative AI art platform validated by a 5-node consensus AI jury with prompt metadata stored permanently on-chain.",
    tech: ["TypeScript", "LazAI", "Solana", "NFT"],
    status: "Production",
    link: "https://ai-artify.xyz/",
    metric: "AI Jury",
  },
  {
    title: "AI Smart Contract Generator",
    desc: "Generates production-ready Solidity smart contracts from natural language prompts with security checks.",
    tech: ["TypeScript", "Gemini", "Solidity", "Web3"],
    status: "Production",
    link: "https://iamaanahmad.github.io/ai-smart-contract-generator/",
    metric: "Dev Tool",
  },
  {
    title: "CodeCup HQ",
    desc: "Web3 competitive coding platform on Solana featuring live coding duels, automated scoring, and on-chain badges.",
    tech: ["Solana", "Web3", "Next.js", "Community"],
    status: "Production",
    link: "https://www.codecup.cc/",
    metric: "Code Battles",
  },
];

const web2Projects: Project[] = [
  {
    title: "OpenHackathons",
    desc: "Open-source, daily-updated list of hackathons worldwide with prize pools, deadlines and travel grants.",
    tech: ["HTML", "Open Data", "GitHub Pages"],
    status: "Open Source",
    link: "https://iamaanahmad.github.io/OpenHackathons/",
    metric: "Daily Updates", pushed: "2026-12",
  },
  {
    title: "awaaz-kit",
    desc: "Offline-first Hindi, Hinglish and English voice workflow kit with Order Awaaz and Bill Awaaz. Built for Kiroween 2026.",
    tech: ["TypeScript", "Voice", "Offline-first", "Hindi"],
    status: "Production",
    link: "https://awaazkit.vercel.app",
    metric: "Voice Kit", pushed: "2026-12",
  },
  {
    title: "BolSite",
    desc: "Speak for 60 seconds and get a live mobile website. Built on the Meta Model API for the Meta Global AI Developer Hackathon 2026.",
    tech: ["JavaScript", "Meta Model API", "Voice", "Hackathon"],
    status: "Production",
    link: "https://bolsite.vercel.app",
    metric: "Voice to Site", pushed: "2026-11",
  },
  {
    title: "Krishi-Vani AI",
    desc: "Open-source rice-triage prototype for Odia-speaking farmers. Gives one cited non-chemical next step or escalates to a KVK extension office.",
    tech: ["Python", "Odia", "Agriculture", "Voice AI"],
    status: "Social Impact",
    link: "https://krishi-vani-ai.vercel.app/",
    metric: "Prototype", pushed: "2026-11",
  },
  {
    title: "student-ambassador-programs",
    desc: "Global directory of student and campus ambassador programs in AI, tech and Web3, with official links and eligibility.",
    tech: ["Python", "Directory", "Students"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/student-ambassador-programs",
    metric: "Directory", pushed: "2026-12",
  },
  {
    title: "Zakereen",
    desc: "Chrome extension with gentle dhikr reminders, prayer times and a calm Islamic environment for working online.",
    tech: ["JavaScript", "Chrome Extension", "Prayer Times"],
    status: "Production",
    link: "https://chromewebstore.google.com/detail/zakereen-%E2%80%94-islamic-mindfu/befoalgijlfecahebaklakneklommjbd",
    metric: "Chrome Store", pushed: "2026-11",
  },
  {
    title: "git-indexer",
    desc: "A beautiful command-line and web tool to explore GitHub profiles, repositories, and files with syntax highlighting and interactive menus.",
    tech: ["TypeScript", "GitHub API", "CLI", "HTML"],
    status: "Open Source",
    link: "https://github.com/iamaanahmad/git-indexer",
    metric: "CLI Tool", stars: 0,
    longDesc: "Command-line and browser tool designed for developers to index, preview, and inspect remote GitHub code repositories seamlessly.",
  },
  {
    title: "ReviewQR-Pro",
    desc: "Generate custom printable QR code posters for Google Business Profiles to boost authentic customer reviews.",
    tech: ["TypeScript", "Google Business", "QR Code"],
    status: "Production",
    link: "https://github.com/iamaanahmad/ReviewQR-Pro",
    metric: "Business Tool", stars: 3, forks: 1, pushed: "2026-12",
  },
  {
    title: "FreeFireItems Explorer",
    desc: "Comprehensive database and interactive browser for 5,000+ Free Fire in-game items with open data REST APIs.",
    tech: ["HTML", "Open Data", "REST API"],
    status: "Production",
    link: "https://arsenal.freefirecommunity.com/",
    metric: "5K+ Items", stars: 16, forks: 12,
  },
  {
    title: "CIT India",
    desc: "Digital agency platform delivering web development, cloud architectures, AI tools, and enterprise software solutions.",
    tech: ["Next.js", "Enterprise", "Agency"],
    status: "Production",
    link: "https://www.cit.org.in/",
    metric: "Agency Site",
  },
  {
    title: "Free Fire Community",
    desc: "Connecting gamers worldwide — a 450K+ member gaming Q&A and content ecosystem.",
    tech: ["WordPress", "Community", "Gaming"],
    status: "Production",
    link: "https://www.freefirecommunity.com/",
    metric: "450K+ Members",
  },
  {
    title: "Eventola",
    desc: "No-code event microsite builder converting event details into conversion-optimized landing pages instantly.",
    tech: ["TypeScript", "Appwrite", "SaaS"],
    status: "Production",
    link: "https://eventola.appwrite.network/",
    metric: "SaaS Platform", stars: 1,
  },
  {
    title: "Gaza Aid Trust",
    desc: "Community-powered crisis map and humanitarian direct aid coordination platform.",
    tech: ["Next.js", "Humanitarian", "Maps"],
    status: "Social Impact",
    link: "https://gaza-aid-trust.vercel.app/",
    metric: "Crisis Aid", stars: 2,
  },
  {
    title: "UPI Payment Gateway",
    desc: "Zero-fee Indian UPI payment QR & link generator for freelancers and local businesses.",
    tech: ["Next.js", "FinTech", "UPI"],
    status: "Production",
    link: "https://upipg.cit.org.in/",
    metric: "Instant Pay", stars: 1,
  },
];

const translationServices: Project[] = [
  {
    title: "Multilingual AI Model Training",
    desc: "Curating high-quality evaluation benchmarks, domain-specific terminologies, and dialectal nuances for LLMs in South Asian & Middle Eastern languages.",
    tech: ["AI Training", "LLM Alignment", "Hindi", "Urdu", "Arabic"],
    status: "Language AI",
    link: PROFILE.links.github,
    metric: "Model Tuning",
    longDesc: "Fine-tuning and evaluating Large Language Models for high accuracy in Hindi, Urdu, and English context comprehension.",
  },
  {
    title: "Data Annotation & RLHF",
    desc: "Precision dataset curation, prompt-response annotation, toxicity filtering, and RLHF alignment across Hindi, Urdu, and English.",
    tech: ["Data Annotation", "RLHF", "Dataset Curation", "Quality Control"],
    status: "Language AI",
    link: PROFILE.links.github,
    metric: "RLHF Datasets",
  },
  {
    title: "Cross-Language Translation & Localization",
    desc: "Human-in-the-loop professional translation for technical documentation, legal agreements, software UI, and media content.",
    tech: ["Translation", "Hindi", "Urdu", "Arabic", "English"],
    status: "Language AI",
    link: PROFILE.links.github,
    metric: "Human-reviewed",
  },
];

type Category = 'latest' | 'web2' | 'ai' | 'web3' | 'translation';

const latestProjects: Project[] = [...aiProjects, ...web3Projects, ...web2Projects]
  .filter((p) => p.pushed)
  .sort((a, b) => (b.pushed as string).localeCompare(a.pushed as string))
  .slice(0, 9);

const PROJECT_GROUPS: Record<Category, { label: string; icon: React.ReactNode; data: Project[] }> = {
  latest: { label: "Latest", icon: <Zap size={14} />, data: latestProjects },
  web2: { label: "Full-Stack & Mobile Apps", icon: <Globe size={14} />, data: web2Projects },
  ai: { label: "AI Agents & Tooling", icon: <Sparkles size={14} />, data: aiProjects },
  web3: { label: "Solana & Web3 Systems", icon: <Cpu size={14} />, data: web3Projects },
  translation: { label: "Multilingual AI & Datasets", icon: <Languages size={14} />, data: translationServices },
};

// ============================================================
//  STATS
// ============================================================
interface Stat { value: number; suffix: string; label: string; }

const StatCard = ({ stat }: { stat: Stat }) => {
  return (
    <div className="bg-slate-900/50 shadow-sm p-4 border border-slate-800 rounded-md hover:border-cyan-500/40 transition-colors">
      <div className="text-3xl font-bold text-white font-mono">
        {stat.value}
        <span className="text-cyan-600 text-sm">{stat.suffix}</span>
      </div>
      <div className="text-[11px] text-slate-400 uppercase tracking-widest mt-1">{stat.label}</div>
    </div>
  );
};

// ============================================================
//  TOAST NOTIFICATION
// ============================================================
const Toast = ({ message }: { message: string | null }) => (
  <AnimatePresence>
    {message && (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        role="status"
        aria-live="polite"
        className="fixed bottom-6 right-6 z-[120] bg-slate-900 border border-cyan-500 text-cyan-300 font-mono text-xs px-4 py-3 rounded shadow-xl flex items-center gap-2"
      >
        <Check size={14} className="text-emerald-400" />
        {message}
      </motion.div>
    )}
  </AnimatePresence>
);

// ============================================================
//  SCROLL TO TOP BUTTON
// ============================================================
const ScrollToTopButton = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-slate-900/90 border border-cyan-500/40 text-cyan-400 flex items-center justify-center shadow-lg hover:border-cyan-400 hover:bg-cyan-500 hover:text-black transition-all cursor-pointer"
    >
      <ArrowUp size={16} />
      <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 36 36">
        <path
          className="text-slate-800"
          strokeWidth="2"
          stroke="currentColor"
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path
          className="text-cyan-400"
          strokeDasharray={`${scrollProgress}, 100`}
          strokeWidth="2"
          stroke="currentColor"
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
      </svg>
    </button>
  );
};

// ============================================================
//  ABOUT PHOTO, FEATURED PRODUCTS, OPEN-SOURCE IMPACT
// ============================================================
const PortraitFrame = () => (
  <figure className="relative w-full">
    <div aria-hidden="true" className="absolute left-3 top-3 -right-3 -bottom-3 rounded-xl border-2 border-cyan-600/40" />
    <div className="relative rounded-xl border border-slate-800 bg-slate-900 p-3 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.35)]">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-950">
        <Image
          src="/amaan-photo.jpg"
          alt="Portrait of Amaan Ahmad"
          width={716}
          height={716}
          sizes="(min-width: 1024px) 420px, 90vw"
          priority
          className="h-full w-full object-cover object-top"
        />
        <CornerBrackets />
      </div>
      <figcaption className="flex items-center justify-between gap-3 px-1 pt-3">
        <div>
          <div className="font-bold text-white">Amaan Ahmad</div>
          <div className="font-mono text-xs text-slate-400">Founder, CIT India</div>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
          <MapPin size={13} aria-hidden="true" /> New Delhi, India
        </div>
      </figcaption>
    </div>
  </figure>
);

const GlobeFrame = () => (
  <div className="relative mx-auto lg:mx-0 w-full max-w-[420px]">
    <DotGlobe />
    <p className="mt-3 text-center font-mono text-[11px] text-slate-500">
      Move your cursor over the globe. Drag to spin it.
    </p>
  </div>
);
interface FeaturedProduct {
  title: string;
  summary: string;
  image: string;
  live: string;
  repo: string;
  stack: string[];
  context: string;
}

// Screenshots in /public/screens were captured from the live sites. Copy comes from each site and repo.
const FEATURED: FeaturedProduct[] = [
  {
    title: "Agent Relay",
    summary: "Secure task delegation between AI agents over MCP. Tasks move through queued, running, completed, failed and cancelled states, with a human approving anything that matters.",
    image: "/screens/agent-relay.jpg",
    live: "https://agentrelay.cit.org.in/",
    repo: "https://github.com/iamaanahmad/agent-relay",
    stack: ["TypeScript", "MCP", "Human approvals"],
    context: "Live product",
  },
  {
    title: "BolSite",
    summary: "Speak about your business for 60 seconds and get a live mobile website. Works in English and Urdu, with no code.",
    image: "/screens/bolsite.jpg",
    live: "https://bolsite.vercel.app",
    repo: "https://github.com/iamaanahmad/BolSite",
    stack: ["JavaScript", "Meta Model API", "Voice"],
    context: "Meta Global AI Developer Hackathon 2026",
  },
  {
    title: "PegLens",
    summary: "Finds the largest tokenized stock purchase on Solana that stays within your premium limit, using verified Jupiter quotes against a CoinGecko reference price.",
    image: "/screens/peglens.jpg",
    live: "https://peglense.vercel.app",
    repo: "https://github.com/iamaanahmad/PegLens",
    stack: ["TypeScript", "Solana", "Jupiter"],
    context: "Live product",
  },
  {
    title: "Awaaz Kit",
    summary: "Offline-first voice tools for shops in Hindi, Hinglish and English. Order Awaaz captures orders, and Bill Awaaz gives an exact total and a printable receipt.",
    image: "/screens/awaaz-kit.jpg",
    live: "https://awaazkit.vercel.app",
    repo: "https://github.com/iamaanahmad/awaaz-kit",
    stack: ["TypeScript", "Speech", "Offline-first"],
    context: "Kiroween 2026",
  },
];

const FeaturedCard = ({ item, index }: { item: FeaturedProduct; index: number }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay: (index % 2) * 0.08, duration: 0.4 }}
    className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-[0_12px_30px_-18px_rgba(15,23,42,0.35)] hover:border-cyan-600/60 transition-colors"
  >
    <a href={item.live} target="_blank" rel="noreferrer" aria-label={`Open ${item.title} live site`} className="block">
      <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
        <span className="ml-3 truncate font-mono text-[11px] text-slate-500">{item.live.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
        <Image
          src={item.image}
          alt={`${item.title} home page screenshot`}
          width={1280}
          height={800}
          sizes="(min-width: 1024px) 560px, 92vw"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </a>
    <div className="flex flex-1 flex-col p-6">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-white">{item.title}</h3>
        <span className="shrink-0 rounded border border-slate-700 px-2 py-0.5 font-mono text-[11px] text-slate-400">{item.context}</span>
      </div>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-400">{item.summary}</p>
      <div className="mb-5 flex flex-wrap">{item.stack.map((s) => <TechBadge key={s} text={s} />)}</div>
      <div className="flex items-center gap-4 border-t border-slate-800 pt-4 font-mono text-xs">
        <a href={item.live} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-cyan-300 hover:underline">
          <ExternalLink size={13} /> Live site
        </a>
        <a href={item.repo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-slate-400 hover:text-white">
          <Github size={13} /> Source
        </a>
      </div>
    </div>
  </motion.article>
);
const TOP_OPEN_SOURCE = ['kiro-pro-free', 'everything-muse', 'agents-video-editing-skills']
  .map((name) => aiProjects.find((p) => p.title === name))
  .filter((p): p is Project => Boolean(p));

// Add real quotes here (with permission) and the Testimonials section appears automatically.
const TESTIMONIALS: { quote: string; name: string; role: string }[] = [];
// ============================================================
//  COMMAND PALETTE (Ctrl/Cmd + K)
// ============================================================
interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  keywords?: string;
  run: () => void;
}

const CommandPalette = ({ open, onClose, actions }: { open: boolean; onClose: () => void; actions: PaletteAction[] }) => {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = actions.filter((a) => {
    const q = query.trim().toLowerCase();
    return !q || `${a.label} ${a.hint} ${a.keywords ?? ''}`.toLowerCase().includes(q);
  });

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const runAt = (i: number) => {
    const action = results[i];
    if (!action) return;
    onClose();
    setQuery('');
    setActive(0);
    setTimeout(action.run, 50);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((v) => Math.min(v + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((v) => Math.max(v - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); runAt(active); }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[130] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="w-full max-w-xl bg-slate-950 border border-cyan-500/40 rounded-lg shadow-2xl overflow-hidden font-mono"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800">
          <Search size={16} className="text-cyan-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            placeholder="Jump to a section, project tab, or action..."
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <kbd className="text-[10px] text-slate-400 border border-slate-700 rounded px-1.5 py-0.5">ESC</kbd>
        </div>
        <ul id="palette-list" role="listbox" className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 && (
            <li className="px-4 py-6 text-sm text-slate-400 text-center">Nothing matches &ldquo;{query}&rdquo;. Try &ldquo;github&rdquo; or &ldquo;contact&rdquo;.</li>
          )}
          {results.map((a, i) => (
            <li
              key={a.id}
              id={`palette-${a.id}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => runAt(i)}
              className={`flex items-center justify-between gap-4 px-4 py-2.5 text-sm cursor-pointer ${i === active ? 'bg-cyan-500/15 text-white' : 'text-slate-300'}`}
            >
              <span>{a.label}</span>
              <span className="text-[11px] text-slate-400">{a.hint}</span>
            </li>
          ))}
        </ul>
        <div className="px-4 py-2 border-t border-slate-800 text-[11px] text-slate-400 flex gap-4">
          <span>↑↓ navigate</span><span>↵ run</span><span>esc close</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ============================================================
//  MAIN COMPONENT
// ============================================================
export default function Home() {
  const [booted, setBooted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [category, setCategory] = useState<Category>('latest');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const stackRow1 = ["TypeScript", "Rust", "Python", "Solidity", "Next.js", "React", "Tailwind CSS"];
  const stackRow2 = ["Solana", "Anchor", "Gemini AI", "TLA+", "Node.js", "Appwrite", "Codex", "MCP"];

  const closeProject = useCallback(() => setSelectedProject(null), []);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  // Global shortcuts: Ctrl/Cmd+K opens the palette, Konami code is a small easter egg.
  useEffect(() => {
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let progress = 0;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      const target = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA'].includes(target.tagName)) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      progress = key === konami[progress] ? progress + 1 : key === konami[0] ? 1 : 0;
      if (progress === konami.length) {
        progress = 0;
        setToastMsg('Konami code accepted. No extra lives, but thanks for reading the source.');
        setTimeout(() => setToastMsg(null), 3500);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const { stats: ghStats, live: ghLive } = useGithubStats();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats: Stat[] = [
    { value: 450, suffix: 'K+', label: 'Free Fire Community members' },
    { value: ghStats.repos, suffix: '', label: 'Public repositories' },
    { value: ghStats.followers, suffix: '', label: 'GitHub followers' },
    { value: 3, suffix: '+', label: 'Amazon eBooks' },
  ];

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#featured', label: 'Featured' },
    { href: '#projects', label: 'Projects' },
    { href: '#github-stats', label: 'GitHub' },
    { href: '#author', label: 'Writing' },
    { href: '#stack', label: 'Tech Stack' },
    { href: '#contact', label: 'Contact' },
  ];

  // Smooth scroll handler with offset for navbar
  const scrollTo = useCallback((id: string) => {
    setMenuOpen(false);
    const targetId = id.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      const yOffset = -80; // height of fixed navbar
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  // Filter projects by current category and search query
  const rawProjects = PROJECT_GROUPS[category].data;
  const filteredProjects = rawProjects.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q))
    );
  });

  const goToProjects = (cat: Category) => { setCategory(cat); setSearchQuery(''); scrollTo('#projects'); };
  const paletteActions: PaletteAction[] = [
    ...navLinks.map((l) => ({ id: `nav-${l.href.slice(1)}`, label: `Go to ${l.label}`, hint: 'Section', run: () => scrollTo(l.href) })),
    { id: 'tab-latest', label: 'Show latest projects', hint: 'Projects', keywords: 'new recent', run: () => goToProjects('latest') },
    { id: 'tab-ai', label: 'Show AI agents & tooling', hint: 'Projects', keywords: 'mcp skills kiro codex', run: () => goToProjects('ai') },
    { id: 'tab-web3', label: 'Show Solana & Web3', hint: 'Projects', keywords: 'solana blockchain', run: () => goToProjects('web3') },
    { id: 'tab-web2', label: 'Show full-stack & mobile apps', hint: 'Projects', keywords: 'next react web', run: () => goToProjects('web2') },
    { id: 'resume', label: 'Open resume (PDF)', hint: 'Link', keywords: 'cv', run: () => window.open(PROFILE.resume, '_blank') },
    { id: 'github', label: 'Open GitHub profile', hint: 'Link', run: () => window.open(PROFILE.links.github, '_blank') },
    { id: 'linkedin', label: 'Open LinkedIn', hint: 'Link', run: () => window.open(PROFILE.links.linkedin, '_blank') },
    {
      id: 'copy-email', label: 'Copy email address', hint: PROFILE.email, keywords: 'contact',
      run: () => {
        navigator.clipboard.writeText(PROFILE.email).then(
          () => showToast('Email address copied to clipboard!'),
          () => showToast(`Copy blocked by the browser. Email: ${PROFILE.email}`)
        );
      },
    },
  ];

  return (
    <>
      <AnimatePresence>
        {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      </AnimatePresence>

      <CommandPalette open={paletteOpen} onClose={closePalette} actions={paletteActions} />

      <Toast message={toastMsg} />
      <ScrollToTopButton />
      <ProjectModal project={selectedProject} onClose={closeProject} />

      <div className="min-h-screen bg-paper text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-slate-100 overflow-x-hidden relative">
        <a href="#about" className="skip-link">Skip to content</a>


        {/* Scroll progress */}
        <motion.div className="fixed top-0 left-0 right-0 h-0.5 bg-cyan-500 origin-left z-[55] shadow-[0_0_10px_#06b6d4]" style={{ scaleX }} />

        {/* Navbar */}
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-paper/90 backdrop-blur-md py-3 border-white/10' : 'py-4 bg-paper/85 backdrop-blur-md border-slate-800'}`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
            <a href="#top" onClick={(e) => { e.preventDefault(); scrollTo('#top'); }} className="flex items-center gap-1 py-2 font-mono font-bold text-xl tracking-tighter cursor-pointer">
              <span className="text-cyan-600">&lt;</span>Amaan<span className="text-cyan-600">/&gt;</span>
            </a>

            <div className="hidden xl:flex items-center gap-6">
              <div className="flex gap-6 text-xs font-mono uppercase tracking-widest text-slate-400">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
                    className="py-2 hover:text-cyan-400 transition-colors cursor-pointer"
                  >
                    /{l.label}
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="px-2.5 py-1.5 rounded border border-slate-700 text-slate-300 text-xs font-mono hover:border-cyan-500/60 hover:text-cyan-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Search size={13} /> <kbd className="text-[10px]">Ctrl K</kbd>
              </button>
              <a
                href={PROFILE.resume}
                download="Amaan_Ahmad_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs font-mono hover:bg-emerald-500 hover:text-black transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <FileText size={13} /> Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                className="px-4 py-1.5 rounded bg-cyan-500 text-black text-xs font-mono font-bold hover:bg-[#22d3ee] transition-all flex items-center gap-2 cursor-pointer"
              >
                Hire Me
              </a>
            </div>

            <button className="xl:hidden text-white cursor-pointer p-2.5 -mr-2.5" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="xl:hidden overflow-hidden bg-paper/95 backdrop-blur-md border-t border-white/10"
              >
                <div className="flex flex-col px-6 py-4 gap-4 font-mono text-sm uppercase tracking-widest text-slate-300">
                  {navLinks.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
                      className="text-left hover:text-cyan-400 transition-colors cursor-pointer"
                    >
                      /{l.label}
                    </a>
                  ))}
                  <a
                    href={PROFILE.resume}
                    download="Amaan_Ahmad_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="text-left text-emerald-400 flex items-center gap-2"
                  >
                    <FileText size={14} /> /Download Resume
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                    className="text-left text-cyan-400"
                  >
                    /Hire Me
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* HERO */}
        <section id="top" className="hero-grid relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20 lg:min-h-[100vh] flex items-center border-b border-slate-800">
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-12 lg:gap-8 max-w-6xl mx-auto">
              {/* Left: identity, skills headline, actions */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full border border-cyan-600/40 bg-cyan-500/10 text-cyan-300 text-[11px] font-mono uppercase tracking-widest">
                  Available for hire · Enterprise software engineering
                </div>

                <h1 className="mb-8">
                  <span className="block text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
                    <DecryptedText text="Amaan Ahmad" />
                  </span>
                  <span className="mt-3 block font-mono text-sm text-slate-400">{PROFILE.role}</span>
                </h1>

                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-7">
                  <WordSwap />
                </div>

                <p className="text-base leading-relaxed text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0">
                  I build production-ready web applications, AI agent infrastructure, and developer tools. Passionate about solving real-world problems through scalable technology and open-source innovation.
                </p>

                <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
                  <MagneticButton variant="primary" onClick={() => scrollTo('#projects')}>
                    Explore Projects <ChevronRight size={16} />
                  </MagneticButton>
                  <a
                    href={PROFILE.resume}
                    download="Amaan_Ahmad_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-md font-mono text-sm uppercase tracking-wider border border-emerald-600/50 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-600 hover:text-[#ffffff] transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <FileText size={16} /> Download CV
                  </a>
                  <MagneticButton variant="secondary" onClick={() => scrollTo('#contact')}>
                    <Mail size={16} /> Get in Touch
                  </MagneticButton>
                </div>

                <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                  {[
                    { icon: <Github size={16} />, href: PROFILE.links.github, label: 'GitHub' },
                    { icon: <Linkedin size={16} />, href: PROFILE.links.linkedin, label: 'LinkedIn' },
                    { icon: <Twitter size={16} />, href: PROFILE.links.twitter, label: 'Twitter' },
                    { icon: <BookOpen size={16} />, href: PROFILE.links.amazonAuthor, label: 'Amazon Author' },
                    { icon: <Feather size={16} />, href: PROFILE.links.knowledgeSense, label: 'KnowledgeSense' },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      className="w-10 h-10 rounded-md border border-slate-700 bg-slate-900 text-slate-400 flex items-center justify-center hover:text-cyan-300 hover:border-cyan-600 hover:-translate-y-0.5 transition-all"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right: portrait */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]"
              >
                <PortraitFrame />
              </motion.div>
            </div>
          </div>
        </section>
        {/* ABOUT & INTERACTIVE CLI TERMINAL */}
        <section id="about" className="py-24 md:py-32 relative border-b border-white/5 bg-paper-2">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
              {/* Interactive Terminal */}
              <div className="w-full lg:w-1/2 space-y-8">
                <InteractiveTerminal onToast={showToast} />
                <GlobeFrame />
              </div>

              {/* Narrative + stats + timeline */}
              <div className="w-full lg:w-1/2">
                <div className="text-cyan-600 font-mono text-xs uppercase tracking-widest mb-2">/ About Me</div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Full-stack engineer building <span className="text-cyan-600">web, mobile and AI products</span>
                </h2>
                <p className="text-slate-400 mb-6 text-base leading-relaxed">
                  I am the founder of <strong className="text-white">CIT India</strong>, where I build <strong className="text-cyan-300">web and mobile applications</strong> for clients. Alongside that, I publish open-source tooling for AI coding agents, build Solana projects verified with TLA+, write technical books, and offer Hindi, Urdu, Arabic and English translation and AI data services.
                </p>

                {/* Capability Architecture Summary */}
                <div className="mb-8 p-4 rounded-lg bg-slate-900/60 shadow-sm border border-slate-800 font-mono text-xs text-slate-300 space-y-3 relative overflow-hidden">
                  <CornerBrackets />
                  <div className="text-cyan-400 font-bold uppercase tracking-wider text-[11px] flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="flex items-center gap-1.5"><Sparkles size={13} /> Areas of Expertise</span>
                    <span className="text-[11px] text-slate-400">Main focus + 4 areas</span>
                  </div>
                  <div className="space-y-2 text-slate-300">
                    <div className="flex items-start gap-2 bg-cyan-500/10 p-2.5 rounded border border-cyan-500/30">
                      <Target size={16} className="text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <strong className="text-white font-mono uppercase text-[11px] tracking-wider block text-cyan-300">Main focus: Full-stack & mobile development</strong>
                        <p className="text-[11px] text-slate-300 leading-snug">Custom web apps, mobile solutions, cloud platforms, and agency leadership @ CIT India.</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300 pt-1">
                      <div className="flex items-center gap-2"><Bot size={14} className="text-cyan-400 shrink-0" aria-hidden="true" /> <span><strong>AI Agents:</strong> Antigravity, Kiro, Codex, MCP</span></div>
                      <div className="flex items-center gap-2"><Zap size={14} className="text-cyan-400 shrink-0" aria-hidden="true" /> <span><strong>Solana Web3:</strong> Protocols & TLA+ Verification</span></div>
                      <div className="flex items-center gap-2"><Languages size={14} className="text-cyan-400 shrink-0" aria-hidden="true" /> <span><strong>Multilingual AI:</strong> Data Annotation & RLHF</span></div>
                      <div className="flex items-center gap-2"><BookOpen size={14} className="text-cyan-400 shrink-0" aria-hidden="true" /> <span><strong>Authoring:</strong> Amazon eBooks & Articles</span></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                  {stats.map((s) => <StatCard key={s.label} stat={s} />)}
                </div>
                <p className="-mt-6 mb-10 text-[11px] leading-relaxed text-slate-500">Repository and follower counts come from the GitHub API{ghLive ? '' : ' (last known values are shown while it is unreachable)'}. The community figure is the approximate member count of the Free Fire Community I lead.</p>

                <ExperienceTimeline />

                {/* Education Section */}
                <div className="mt-16 pt-8 border-t border-slate-800">
                  <div className="mb-8">
                    <div className="text-cyan-600 font-mono text-xs uppercase tracking-widest mb-2">/ Education</div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">
                      Academic <span className="text-cyan-600">Background</span>
                    </h3>
                    <p className="text-slate-400 text-sm">
                      Formal education in engineering and computer science.
                    </p>
                  </div>
                  <EducationTimeline />
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* FEATURED PRODUCTS */}
        <section id="featured" className="py-24 md:py-32 border-b border-slate-800 bg-paper relative">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <div className="text-cyan-600 font-mono text-xs uppercase tracking-widest mb-2">/ Featured Products</div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Products I have built and shipped</h2>
              <p className="text-slate-400 text-base md:text-lg">
                Four live products from the last year. Each one links to the running site and its source code.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {FEATURED.map((item, i) => <FeaturedCard key={item.title} item={item} index={i} />)}
            </div>

            {/* Open-source traction */}
            <div className="mt-14">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-400">Open-source projects people use</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {TOP_OPEN_SOURCE.map((p) => (
                  <a
                    key={p.title}
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-lg border border-slate-800 bg-slate-900 p-5 shadow-sm hover:border-cyan-600/60 transition-colors"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">{p.title}</span>
                      <ArrowUpRight size={16} className="text-slate-500" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-4 font-mono text-sm text-slate-300">
                      <span className="flex items-center gap-1.5"><Star size={14} className="text-yellow-500" aria-hidden="true" /> {p.stars}</span>
                      <span className="flex items-center gap-1.5"><GitFork size={14} aria-hidden="true" /> {p.forks}</span>
                    </div>
                  </a>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-slate-500">Star and fork counts from GitHub, last updated Dec 2026.</p>
            </div>

            {TESTIMONIALS.length > 0 && (
              <div className="mt-16">
                <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-slate-400">What people say</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {TESTIMONIALS.map((q) => (
                    <figure key={q.name} className="rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-sm">
                      <blockquote className="text-slate-300 leading-relaxed">&ldquo;{q.quote}&rdquo;</blockquote>
                      <figcaption className="mt-4 text-sm"><span className="font-bold text-white">{q.name}</span> <span className="text-slate-400">· {q.role}</span></figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
        {/* PROJECTS WITH IMPROVED CATEGORY FILTER BAR */}
        <section id="projects" className="py-24 md:py-32 border-b border-white/5 bg-paper relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-900/5 blur-[120px] pointer-events-none" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col items-start gap-6 mb-10">
              <div>
                <div className="text-cyan-600 font-mono text-xs uppercase tracking-widest mb-2">/ Selected Work</div>
                <h2 className="text-3xl md:text-5xl font-bold">Projects</h2>
              </div>

              {/* Improved Category Filter Box UI (Agency Design System) */}
              <div className="w-full bg-slate-900/80 shadow-sm border border-slate-800 p-1.5 rounded-xl shadow-2xl backdrop-blur-md relative overflow-hidden">
                <CornerBrackets />
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 font-mono text-xs">
                  {(Object.keys(PROJECT_GROUPS) as Category[]).map((key) => {
                    const isSelected = category === key;
                    const group = PROJECT_GROUPS[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setCategory(key)}
                        className={`relative px-4 py-2.5 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border ${
                          isSelected
                            ? 'bg-cyan-500 text-black border-cyan-400 font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                            : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <span>{group.icon}</span>
                        <span className="truncate">{group.label}</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${isSelected ? 'bg-[#ffffff]/30 text-black' : 'bg-slate-800 text-slate-400'}`}>
                          {group.data.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Search bar & statistics */}
            <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/40 shadow-sm p-4 border border-slate-800 rounded-md">
              <div className="relative w-full sm:w-80">
                <Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input
                  type="search"
                  aria-label="Filter projects by tech or keyword"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by tech or keyword (e.g. Solana, MCP, Kiro)..."
                  className="w-full bg-slate-950 border border-slate-600 pl-9 pr-4 py-2 text-xs text-white rounded font-mono focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-400 w-full sm:w-auto justify-between">
                <span role="status" aria-live="polite">Showing {filteredProjects.length} of {rawProjects.length} entries</span>
                <MagneticButton variant="outline" className="text-[11px] py-1.5 px-3" onClick={() => window.open(`${PROFILE.links.github}?tab=repositories`, '_blank')}>
                  <Code2 size={13} /> View All Repos
                </MagneticButton>
              </div>
            </div>

            {/* Grid */}
            {filteredProjects.length === 0 && (
              <div className="border border-dashed border-slate-700 rounded-md p-10 text-center font-mono text-sm text-slate-400">
                <p className="mb-4">No projects match &ldquo;{searchQuery}&rdquo; in this category.</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 rounded border border-cyan-500/50 text-cyan-300 hover:bg-cyan-500 hover:text-black transition-colors cursor-pointer"
                >
                  Clear filter
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((p, i) => (
                  <ProjectCard
                    key={`${category}-${p.title}`}
                    project={p}
                    index={i}
                    onSelect={(proj) => setSelectedProject(proj)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* LIVE GITHUB STATS & CONTRIBUTION MATRIX */}
        <GitHubActivity />

        {/* AMAZON AUTHOR & KNOWLEDGESENSE WRITING SECTION */}
        <section id="author" className="py-24 md:py-32 bg-paper-2 border-b border-white/5 relative">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 border border-yellow-500/30 rounded-full bg-yellow-500/5 text-yellow-400 text-xs font-mono uppercase tracking-widest">
                <BookOpen size={14} /> Publications & Editorial Writing
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Published Author & Content Writer</h2>
              <p className="text-slate-400 text-base md:text-lg">
                Authoring technical handbooks on the <strong className="text-white">Amazon Kindle Store</strong> and publishing articles on <strong className="text-cyan-300">KnowledgeSense</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Amazon Kindle Author Card */}
              <div className="bg-slate-900/60 shadow-sm border border-yellow-500/30 hover:border-yellow-500/60 rounded-xl p-6 sm:p-8 relative overflow-hidden font-mono transition-colors flex flex-col justify-between">
                <CornerBrackets />
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-md text-yellow-400">
                        <BookOpen size={24} />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg">Amazon Kindle Store</h4>
                        <p className="text-slate-500 text-xs">Author Handle: Amaan Ahmad</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-yellow-500/10 text-yellow-400 px-2.5 py-1 rounded border border-yellow-500/30 font-bold">KINDLE AUTHOR</span>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                    Author of technical books and developer reference manuals published globally on the Amazon Kindle store.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-800/80">
                  <a
                    href={PROFILE.links.amazonAuthor}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded bg-yellow-500 text-black font-bold text-xs hover:bg-yellow-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen size={14} /> Amazon Author Profile <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={PROFILE.links.amazonBooks}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded border border-slate-700 text-slate-300 text-xs hover:border-white hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    eBooks Store <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              {/* KnowledgeSense Content Writer Card */}
              <div className="bg-slate-900/60 shadow-sm border border-cyan-500/30 hover:border-cyan-500/60 rounded-xl p-6 sm:p-8 relative overflow-hidden font-mono transition-colors flex flex-col justify-between">
                <CornerBrackets />
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-md text-cyan-400">
                        <Feather size={24} />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg">KnowledgeSense</h4>
                        <p className="text-slate-500 text-xs">Editorial Content Writer</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2.5 py-1 rounded border border-cyan-500/30 font-bold">CONTENT WRITER</span>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                    Content writer and editor at KnowledgeSense crafting in-depth articles, technology tutorials, and insightful guides.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80">
                  <a
                    href={PROFILE.links.knowledgeSense}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded bg-cyan-500 text-black font-bold text-xs hover:bg-[#22d3ee] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Feather size={14} /> KnowledgeSense Author Page <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STACK MARQUEE */}
        <section id="stack" className="py-24 md:py-32 bg-paper-2 relative overflow-hidden border-b border-white/5">
          <div className="container mx-auto px-6 text-center relative z-10 mb-12">
            <h4 className="text-cyan-600 font-mono text-xs uppercase tracking-widest mb-4">/ Technical Skills</h4>
            <h2 className="text-3xl md:text-6xl font-bold text-white">
              Tech Stack
            </h2>
          </div>
          <div className="relative w-full overflow-hidden space-y-6">
            <TechMarquee items={stackRow1} />
            <TechMarquee items={stackRow2} reverse />
            <div className="absolute inset-y-0 left-0 w-16 md:w-24 bg-gradient-to-r from-paper-2 to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 md:w-24 bg-gradient-to-l from-paper-2 to-transparent pointer-events-none" />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24 md:py-32 bg-paper relative">
          <div className="container mx-auto px-6 max-w-4xl relative z-10">
            <div className="text-center mb-14">
              <div className="inline-block px-3 py-1 mb-4 border border-cyan-500/30 rounded-full bg-cyan-500/5 text-cyan-400 text-xs font-mono uppercase tracking-widest">
                / Get in Touch
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Let&apos;s work together</h2>
              <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
                Have a project, open-source initiative, or need AI/Web3 software development or translation services? Reach out directly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-md text-cyan-600"><Mail size={22} /></div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Email</h4>
                    <p className="text-slate-400 text-sm mb-2">Primary contact point.</p>
                    <div className="flex items-center gap-2">
                      <a href={`mailto:${PROFILE.email}`} className="text-cyan-400 font-mono hover:text-white transition-colors break-all text-sm">{PROFILE.email}</a>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(PROFILE.email).then(
                            () => showToast("Email address copied to clipboard!"),
                            () => showToast(`Copy blocked by the browser. Email: ${PROFILE.email}`)
                          );
                        }}
                        title="Copy email"
                        aria-label="Copy email address"
                        className="p-2 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-md text-purple-500"><MapPin size={22} /></div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Location</h4>
                    <p className="text-slate-400 text-sm">{PROFILE.location}</p>
                    <p className="text-slate-500 text-xs mt-1 font-mono">Available worldwide remotely</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-md text-yellow-500"><BookOpen size={22} /></div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Connect with Me</h4>
                    <p className="text-slate-400 text-sm mb-2">Connect across platforms.</p>
                    <div className="flex flex-wrap gap-3 font-mono text-xs">
                      <a href={PROFILE.links.amazonAuthor} target="_blank" rel="noreferrer" className="text-yellow-400 hover:text-white">Amazon Author</a>
                      <span className="text-slate-500" aria-hidden="true">·</span>
                      <a href={PROFILE.links.knowledgeSense} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-white">KnowledgeSense</a>
                      <span className="text-slate-500" aria-hidden="true">·</span>
                      <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-white">GitHub</a>
                      <span className="text-slate-500" aria-hidden="true">·</span>
                      <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-white">LinkedIn</a>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={PROFILE.resume}
                    download="Amaan_Ahmad_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 font-mono text-xs hover:bg-emerald-500 hover:text-black transition-colors"
                  >
                    <FileText size={16} /> Download Full Resume PDF
                  </a>
                </div>
              </div>

              <div className="space-y-4 p-6 bg-slate-900/40 shadow-sm border border-white/10 rounded-lg relative overflow-hidden">
                <CornerBrackets />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-xs font-mono text-cyan-400 uppercase">Name</label>
                    <input
                      id="contact-name" autoComplete="name"
                      type="text" placeholder="Your name" value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-600 p-3 text-sm text-white rounded focus:border-cyan-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-xs font-mono text-cyan-400 uppercase">Email</label>
                    <input
                      id="contact-email" autoComplete="email"
                      type="email" placeholder="you@email.com" value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-600 p-3 text-sm text-white rounded focus:border-cyan-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-xs font-mono text-cyan-400 uppercase">Message</label>
                  <textarea
                    id="contact-message" rows={4} placeholder="Describe your project, software need, or translation request..." value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-600 p-3 text-sm text-white rounded focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                  />
                </div>
                <MagneticButton
                  className="w-full flex justify-center items-center gap-2 cursor-pointer"
                  onClick={() => {
                    if (!formData.message.trim()) {
                      showToast("Add a short message first. Your details are kept.");
                      document.getElementById('contact-message')?.focus();
                      return;
                    }
                    const subject = encodeURIComponent(`Inquiry from ${formData.name || 'Portfolio Visitor'}`);
                    const body = encodeURIComponent(`Hi Amaan,\n\n${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`);
                    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_blank');
                    showToast("Opening your default mail client...");
                  }}
                >
                  <Send size={16} /> Send Message
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-10 border-t border-white/5 bg-paper font-mono text-xs text-slate-400">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              &copy; {new Date().getFullYear()} {PROFILE.name} ·{' '}
              <a href={PROFILE.links.company} target="_blank" rel="noreferrer" className="hover:text-cyan-400">CIT India</a>
            </div>
            <div className="flex gap-6 flex-wrap">
              <a href={PROFILE.links.amazonAuthor} target="_blank" rel="noreferrer" className="hover:text-yellow-400">AMAZON AUTHOR</a>
              <a href={PROFILE.links.knowledgeSense} target="_blank" rel="noreferrer" className="hover:text-cyan-400">KNOWLEDGESENSE</a>
              <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400">GITHUB</a>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400">LINKEDIN</a>
              <a href={PROFILE.links.twitter} target="_blank" rel="noreferrer" className="hover:text-cyan-400">TWITTER</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
