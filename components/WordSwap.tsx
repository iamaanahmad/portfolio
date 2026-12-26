"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Zap, Globe, Languages, Terminal, Layers, Code2, Sparkles } from "lucide-react";

interface Pair {
  what: string;
  whatIcon: React.ReactNode;
  how: string;
  howIcon: React.ReactNode;
}

const ICON = "shrink-0";

const PAIRS: Pair[] = [
  { what: "AI agents", whatIcon: <Bot size={22} className={ICON} />, how: "MCP, Codex & Kiro", howIcon: <Terminal size={22} className={ICON} /> },
  { what: "Solana protocols", whatIcon: <Zap size={22} className={ICON} />, how: "Anchor & TLA+", howIcon: <Layers size={22} className={ICON} /> },
  { what: "web & mobile apps", whatIcon: <Globe size={22} className={ICON} />, how: "Next.js & React Native", howIcon: <Code2 size={22} className={ICON} /> },
  { what: "multilingual AI data", whatIcon: <Languages size={22} className={ICON} />, how: "Hindi, Urdu, English", howIcon: <Sparkles size={22} className={ICON} /> },
];

const INTERVAL = 2600;

/**
 * Pill whose content swipes horizontally: the old word leaves to the left,
 * the new one enters from the right. The pill resizes with a spring.
 */
const Pill = ({
  wordKey,
  icon,
  text,
  tone,
  onClick,
  label,
}: {
  wordKey: string;
  icon: React.ReactNode;
  text: string;
  tone: "light" | "dark";
  onClick: () => void;
  label: string;
}) => (
  <motion.button
    type="button"
    layout
    onClick={onClick}
    aria-label={label}
    transition={{ layout: { type: "spring", stiffness: 260, damping: 30 } }}
    className={`relative inline-flex items-center overflow-hidden align-middle rounded-full px-4 sm:px-5 py-1.5 cursor-pointer whitespace-nowrap ${
      tone === "light"
        ? "bg-[#ffffff] text-[#0f172a] border-2 border-[#0891b2] shadow-[0_4px_16px_-6px_rgba(8,145,178,0.5)]"
        : "bg-[#0f172a] text-[#ffffff] border-2 border-[#0f172a] shadow-[0_4px_16px_-6px_rgba(15,23,42,0.5)]"
    }`}
  >
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={wordKey}
        initial={{ x: "110%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "-110%", opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center gap-2.5"
        aria-hidden="true"
      >
        <span className={tone === "light" ? "text-[#0e7490]" : "text-[#22d3ee]"}>{icon}</span>
        {text}
      </motion.span>
    </AnimatePresence>
  </motion.button>
);

/**
 * "Building [what] with [how]" cycles on its own through the skills on this site.
 * Clicking a pill advances it immediately. Users with reduced motion get no auto-cycling.
 */
export default function WordSwap() {
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0); // bumps on manual advance so the timer restarts

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % PAIRS.length), INTERVAL);
    return () => clearInterval(id);
  }, [tick]);

  const next = () => {
    setI((v) => (v + 1) % PAIRS.length);
    setTick((t) => t + 1);
  };
  const p = PAIRS[i];

  return (
    <div className="flex flex-col items-center lg:items-start gap-y-3.5 leading-tight">
      <span className="sr-only">Building {PAIRS.map((x) => x.what).join(", ")} with {PAIRS.map((x) => x.how).join("; ")}.</span>
      <span aria-hidden="true">Building</span>
      <Pill wordKey={`w-${i}`} icon={p.whatIcon} text={p.what} tone="light" onClick={next} label={`Current focus: ${p.what}. Show next skill.`} />
      <span aria-hidden="true">with</span>
      <Pill wordKey={`h-${i}`} icon={p.howIcon} text={p.how} tone="dark" onClick={next} label={`Built with ${p.how}. Show next skill.`} />
    </div>
  );
}