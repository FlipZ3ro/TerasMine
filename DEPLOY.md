# Deploying TerasMine to Vercel

The website lives in `clients/website/` (monorepo). Vercel needs a few
clicks to find it; default auto-detect from repo root will fail because
the root is a Rust + TS workspace, not a Next.js project.

## One-time setup

1. **Import the GitHub repo** at https://vercel.com/new.
2. **Set "Root Directory" to `clients/website`** in the import step
   (or later in *Project Settings → General*).
3. *Framework Preset* should auto-detect as **Next.js**.
4. **Add Environment Variables** (Project Settings → Environment Variables):

   | Name | Value | Scope |
   |---|---|---|
   | `SOLANA_RPC_URL` | `https://api.devnet.solana.com` | All |
   | `NEXT_PUBLIC_CLUSTER` | `devnet` | All |
   | `NEXT_PUBLIC_RPC_URL` | `https://api.devnet.solana.com` | All |
   | `NEXT_PUBLIC_FORCE_CPU_SOLVER` | `1` | All |

   When you move to your own RPC (Helius, Triton, QuickNode):
   replace `SOLANA_RPC_URL` with the upstream URL — the browser only
   ever sees the `/api/rpc` proxy.

5. **Deploy**. First build typically takes ~2 min.

## After deploy

- The cron at `clients/website/vercel.json` hits `/api/cron/refresh`
  every minute (Vercel Pro plan minimum). On Hobby plan, drop the
  cron from `vercel.json` or it'll be ignored.
- Logo / OG images served from `clients/website/public/`.

## Troubleshooting

**"No Next.js version detected"** — Root Directory wasn't set to
`clients/website`. Fix in Project Settings.

**Build fails on `crypto-common 0.2.1` / Cargo.lock v4** — that's a
Rust build issue and only matters for `cargo build-sbf` (on-chain
program). Vercel never runs Cargo; if you see this, something is
trying to compile the Rust workspace. Double-check Root Directory.

**Build succeeds but pages 500 on first load** — usually missing env
vars. `/api/rpc` falls back to mainnet if `SOLANA_RPC_URL` is unset;
the `/explorer` page then 429s. Add the env vars above and redeploy.

**429s in build logs** — public devnet RPC limit; non-fatal. Pages
that need data fall back to empty state. To eliminate, use your own
RPC URL.

**Browser miner submits "invalid Equihash solution"** — the WebGPU
path is incompatible with on-chain SBF blake2b. Make sure
`NEXT_PUBLIC_FORCE_CPU_SOLVER=1` is set so it falls back to the
pure-WASM scalar solver.

## Local production build (sanity check before pushing)

```bash
cd clients/website
npm install
npm run build
npm start   # serves the built site on http://localhost:3000
```

If `npm run build` succeeds locally, Vercel will succeed too.
