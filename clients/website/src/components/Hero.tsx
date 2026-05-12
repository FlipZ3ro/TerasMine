"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MAINNET_MINT } from "@/lib/constants";

export function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={wrapRef}
      className="relative pt-28 md:pt-36 pb-20 md:pb-28 px-5 md:px-8 overflow-hidden"
      style={
        {
          "--mx": "50%",
          "--my": "30%",
        } as CSSProperties
      }
    >
      {/* Cursor spotlight */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none transition-opacity"
        style={{
          background:
            "radial-gradient(720px circle at var(--mx) var(--my), rgba(167,139,250,0.20), transparent 50%)",
        }}
      />
      {/* Animated grid */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(167,139,250,.4) 1px, transparent 1px),linear-gradient(90deg, rgba(34,211,238,.3) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at 50% 35%, black 0%, transparent 78%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Eyebrow */}
        <div className="flex justify-center mb-7 fade-up" style={{ animationDelay: "30ms" }}>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--color-fg-soft)] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-mint)] live-dot" />
            Devnet · live now · CPU-mineable
          </span>
        </div>

        {/* Bento grid — asymmetric layout */}
        <div className="grid grid-cols-12 gap-4 md:gap-5">
          {/* Headline + CTAs — spans 7 cols */}
          <div className="col-span-12 lg:col-span-7 relative ring-aurora rounded-[28px] glass-strong p-7 md:p-10 overflow-hidden fade-up" style={{ animationDelay: "80ms" }}>
            <OrbBackdrop />
            <h1 className="relative text-[48px] sm:text-[64px] md:text-[80px] leading-[0.95] font-black text-balance">
              A token you
              <br />
              <span className="text-aurora">actually mine.</span>
            </h1>
            <p className="relative mt-6 max-w-xl text-[16px] md:text-[18px] leading-[1.55] text-[var(--color-fg-dim)]">
              Teras{" "}
              <span className="font-mono text-[var(--color-rose)]">($TRS)</span>{" "}
              is a fair-launch Solana token. 21M hard cap. Halving forever.
              Equihash proof-of-work runs on any CPU.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/mine"
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-[15px] font-bold text-[var(--color-bg)] glow-rose hover:scale-[1.04] transition-transform"
                style={{
                  background:
                    "linear-gradient(135deg, #c4b5fd 0%, #a78bfa 35%, #22d3ee 100%)",
                }}
              >
                <PickaxeIcon />
                Start mining
                <ArrowIcon className="opacity-80 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/explorer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass text-[14px] font-semibold text-[var(--color-fg-soft)] hover:text-[var(--color-fg)] transition-colors"
              >
                View explorer
                <ArrowIcon className="opacity-50" />
              </Link>
            </div>
            <div className="relative mt-6">
              <MintPill mint={MAINNET_MINT} />
            </div>
          </div>

          {/* Live mining visualization — spans 5 cols */}
          <div className="col-span-12 lg:col-span-5 relative ring-aurora rounded-[28px] glass-strong p-7 md:p-8 overflow-hidden min-h-[320px] fade-up flex flex-col justify-between" style={{ animationDelay: "140ms" }}>
            <CoinViz />
          </div>

          {/* Bento stats row */}
          <SpecCell label="Total supply" value="21M" sub="hard cap" accent="rose" delay={180} />
          <SpecCell label="Block reward" value="25 TRS" sub="halving" accent="gold" delay={220} />
          <SpecCell label="Block time" value="~1 min" sub="cadence" accent="mint" delay={260} />
          <SpecCell label="Halving" value="378k" sub="blocks / era" accent="teal" delay={300} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Live mining viz ---------- */

function CoinViz() {
  return (
    <>
      {/* Spinning ring with glow */}
      <div className="relative mx-auto w-[180px] h-[180px] md:w-[220px] md:h-[220px]">
        <div className="absolute inset-0 rounded-full" style={{
          background:
            "conic-gradient(from 0deg, rgba(167,139,250,0.85), rgba(34,211,238,0.7), rgba(232,90,141,0.7), rgba(251,191,36,0.5), rgba(167,139,250,0.85))",
          animation: "ring-spin 8s linear infinite",
          filter: "blur(8px)",
        }} />
        <div className="absolute inset-[12px] rounded-full glass-strong grid place-items-center">
          <span className="text-aurora font-black text-[44px] md:text-[56px] tracking-[-0.04em]">$TRS</span>
        </div>
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[var(--color-mint)] live-dot" />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-center">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-fg-dim)] mb-1">Network</div>
          <div className="font-semibold text-[14px] text-[var(--color-fg)]">Solana devnet</div>
        </div>
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-fg-dim)] mb-1">PoW</div>
          <div className="font-semibold text-[14px] text-[var(--color-fg)]">Equihash (96, 5)</div>
        </div>
      </div>

    </>
  );
}

function OrbBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="absolute -top-32 -right-24 w-80 h-80 rounded-full pointer-events-none blur-3xl opacity-50"
        style={{ background: "radial-gradient(circle, rgba(167,139,250,0.55), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full pointer-events-none blur-3xl opacity-40"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.5), transparent 70%)" }}
      />
    </>
  );
}

function MintPill({ mint }: { mint: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(mint);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  const short = `${mint.slice(0, 6)}…${mint.slice(-6)}`;
  return (
    <button
      onClick={copy}
      title={mint}
      className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass hover:scale-[1.02] transition-transform"
    >
      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--color-fg-dim)] font-semibold">
        $TRS mint
      </span>
      <span className="font-mono text-[12.5px] text-[var(--color-teal)] font-semibold">
        {short}
      </span>
      <span
        className={`text-[10px] font-mono font-semibold transition-colors ${
          copied ? "text-[var(--color-mint)]" : "text-[var(--color-fg-faint)] group-hover:text-[var(--color-fg-soft)]"
        }`}
      >
        {copied ? "✓ copied" : "copy"}
      </span>
    </button>
  );
}

function SpecCell({
  label,
  value,
  sub,
  accent,
  delay,
}: {
  label: string;
  value: string;
  sub: string;
  accent: "rose" | "gold" | "mint" | "teal";
  delay: number;
}) {
  const palette = {
    rose: { fg: "var(--color-rose)", glow: "rgba(167,139,250,0.4)" },
    gold: { fg: "var(--color-gold)", glow: "rgba(251,191,36,0.32)" },
    mint: { fg: "var(--color-mint)", glow: "rgba(52,211,153,0.32)" },
    teal: { fg: "var(--color-teal)", glow: "rgba(34,211,238,0.34)" },
  }[accent];
  return (
    <div
      className="col-span-6 md:col-span-3 ring-aurora rounded-2xl glass p-5 md:p-6 hover:scale-[1.025] transition-transform fade-up relative overflow-hidden"
      style={{
        boxShadow: `0 14px 32px -18px ${palette.glow}`,
        animationDelay: `${delay}ms`,
      }}
    >
      <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--color-fg-dim)] mb-2 font-semibold">
        {label}
      </div>
      <div
        className="text-[28px] md:text-[36px] font-black tracking-[-0.03em] leading-none"
        style={{ color: palette.fg, textShadow: `0 0 24px ${palette.glow}` }}
      >
        {value}
      </div>
      <div className="text-[11px] font-mono text-[var(--color-fg-faint)] mt-2 uppercase tracking-[0.15em]">
        {sub}
      </div>
    </div>
  );
}

function PickaxeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 4l6 6" />
      <path d="M17 7l-5.5 5.5" />
      <path d="M11.5 12.5L3 21" />
      <path d="M11.5 12.5l3 3" />
      <path d="M9.5 14.5l3 3" />
    </svg>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
