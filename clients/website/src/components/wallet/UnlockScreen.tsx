"use client";

import { useState } from "react";
import { useWallet } from "@/lib/wallet-context";

export function UnlockScreen() {
  const wallet = useWallet();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmForget, setConfirmForget] = useState(false);

  const submit = async () => {
    if (!password) return;
    setBusy(true);
    try {
      await wallet.unlock(password);
    } catch {
      // error visible from context
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 max-w-5xl mx-auto">
      {/* Left: Brand pane */}
      <aside className="lg:col-span-2 ring-aurora rounded-3xl glass-strong p-8 md:p-9 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -inset-32 opacity-50 blur-3xl pointer-events-none"
          style={{
            background:
              "conic-gradient(from 90deg at 50% 50%, rgba(167,139,250,0.5), rgba(34,211,238,0.36), rgba(232,90,141,0.32), rgba(251,191,36,0.24), rgba(167,139,250,0.5))",
          }}
        />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-[10px] font-mono uppercase tracking-[0.22em] text-[var(--color-fg-soft)] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-mint)] live-dot" />
            CPU-mineable · devnet
          </div>
          <h1 className="mt-6 text-[40px] md:text-[52px] leading-[0.95] font-black tracking-[-0.04em]">
            <span className="text-aurora">$TRS</span>
            <br />
            Browser
            <br />
            Miner.
          </h1>
          <p className="mt-5 text-[14px] leading-[1.6] text-[var(--color-fg-dim)] max-w-xs">
            Your wallet lives encrypted in this browser. Unlock to keep
            earning Teras on every Equihash round.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3 max-w-xs">
            <MetaPill label="Reward" value="25 TRS" accent="gold" />
            <MetaPill label="Cap" value="21M" accent="rose" />
          </div>
        </div>
      </aside>

      {/* Right: Unlock form */}
      <section className="lg:col-span-3 ring-aurora rounded-3xl glass-strong p-8 md:p-10 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-32 -right-20 w-80 h-80 rounded-full pointer-events-none blur-3xl opacity-40"
          style={{ background: "radial-gradient(circle, rgba(167,139,250,0.55), transparent 70%)" }}
        />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass mb-5">
            <LockGlyph />
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--color-fg-soft)] font-semibold">
              Wallet locked
            </span>
          </div>
          <h2 className="text-[34px] md:text-[44px] font-black mb-2 text-aurora leading-[1.05]">
            Welcome back.
          </h2>
          <p className="text-[14px] text-[var(--color-fg-dim)] mb-7">
            Mining as{" "}
            <span className="font-mono text-[var(--color-teal)] font-semibold">
              {wallet.stored ? short(wallet.stored.pubkey) : "—"}
            </span>
          </p>

          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              wallet.clearError();
            }}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Password"
            autoFocus
            className="w-full rounded-2xl bg-[var(--color-bg)]/60 border border-[var(--color-border-bright)] px-5 py-4 text-[15px] text-[var(--color-fg)] focus:border-[var(--color-rose)] focus:ring-2 focus:ring-[var(--color-rose)]/30 outline-none mb-3 transition-shadow"
          />
          {wallet.error && (
            <p className="text-[13px] text-[var(--color-rose)] mb-3">
              {wallet.error}
            </p>
          )}
          <button
            disabled={busy || !password}
            onClick={submit}
            className="relative w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full text-[15px] font-bold text-[var(--color-bg)] hover:scale-[1.02] active:scale-[0.99] transition-transform disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #c4b5fd 0%, #a78bfa 35%, #22d3ee 100%)",
              boxShadow: "0 18px 38px -12px rgba(167,139,250,0.55)",
            }}
          >
            {busy ? "Unlocking…" : "Unlock"}
          </button>

          <div className="mt-7 pt-5 border-t border-[var(--color-border)] text-center">
            {!confirmForget ? (
              <button
                onClick={() => setConfirmForget(true)}
                className="text-[12px] text-[var(--color-fg-dim)] hover:text-[var(--color-rose)] transition-colors"
              >
                Forgot password? Remove this wallet
              </button>
            ) : (
              <div className="text-[12px]">
                <p className="text-[var(--color-fg-soft)] mb-2">
                  This will <span className="text-[var(--color-rose)] font-bold">permanently delete</span> the stored
                  wallet. You'll need your secret key to recover it.
                </p>
                <div className="flex justify-center gap-2 mt-3">
                  <button
                    onClick={() => setConfirmForget(false)}
                    className="px-3 py-1.5 rounded-full text-[var(--color-fg-soft)] hover:bg-white/[0.04]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => wallet.forget()}
                    className="px-3 py-1.5 rounded-full bg-[var(--color-rose)] text-[var(--color-bg)] font-semibold"
                  >
                    Yes, remove it
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function MetaPill({ label, value, accent }: { label: string; value: string; accent: "rose" | "gold" }) {
  const palette = accent === "rose"
    ? { fg: "var(--color-rose)", glow: "rgba(167,139,250,0.42)" }
    : { fg: "var(--color-gold)", glow: "rgba(251,191,36,0.36)" };
  return (
    <div className="rounded-2xl glass px-4 py-3" style={{ boxShadow: `0 10px 26px -16px ${palette.glow}` }}>
      <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--color-fg-dim)] font-semibold">{label}</div>
      <div className="mt-1 text-[20px] font-black tracking-[-0.025em]" style={{ color: palette.fg, textShadow: `0 0 18px ${palette.glow}` }}>
        {value}
      </div>
    </div>
  );
}

function LockGlyph() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-rose)]">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function short(s: string): string {
  return `${s.slice(0, 4)}…${s.slice(-4)}`;
}
