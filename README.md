# TerasMine

> CPU-mineable Solana token (devnet). Equihash PoW, Bitcoin-style fixed supply.

Teras (**$TRS**) is a fair-launched token on Solana devnet that you mine — like Bitcoin, but with a CPU and a wallet. Forked from [HannaPrints/equium](https://github.com/HannaPrints/equium) with a fresh program ID, fresh mint, and fresh admin.

| | |
|---|---|
| **Network** | Solana **devnet** |
| **Total supply** | 21,000,000 TRS (forever capped) |
| **Mineable** | 18,900,000 TRS (90%) |
| **Premine** | 2,100,000 TRS (10%, in admin ATA) |
| **Block reward** | 25 TRS, halving every ~8.6 months |
| **Block time** | ~1 minute |
| **PoW** | Equihash (96, 5) — CPU-friendly |
| **Decimals** | 6 |

## Live addresses (devnet)

```
Program ID  : GqTBnFL4Pyhsa74yp3VihzhCAHb2ib3suYJzLBj3kDFE
Mint (TRS)  : 342RPqzXorf5qv6pyG5oCnaLpazBfbVwaWpumYXipfpo
Config PDA  : AqrczseDMr6mJcvVhtBrBgaWiPAiZfE8DeSqVonZbWKP
Vault PDA   : BFGbtFUvKArn2RU9B9w3TZ9EisCh6nHFVoGyTAkpDkqg   (18.9M TRS mineable)
Admin       : 37xKiocJMa6aC5MuTEX634pxk1uHycM2DxHWZusMYGMU
```

- [View program on Solana Explorer](https://explorer.solana.com/address/GqTBnFL4Pyhsa74yp3VihzhCAHb2ib3suYJzLBj3kDFE?cluster=devnet)
- [View mint on Solana Explorer](https://explorer.solana.com/address/342RPqzXorf5qv6pyG5oCnaLpazBfbVwaWpumYXipfpo?cluster=devnet)

**Supply is locked.** Mint authority and freeze authority are both revoked — no one (not even admin) can mint or freeze tokens.

## Repository layout

```
programs/equium/        Anchor 0.31 on-chain program (Rust)
crates/equihash-core/   Shared Equihash verifier
clients/
  cli-miner/            Headless Rust miner
  gpu-miner/            CUDA + WebGPU miner
  desktop-miner/        Tauri app (Rust + Vite + TS)
  web-miner/            Browser miner (Vite + WASM)
  website/              Next.js landing page
scripts/                Indexer, deploy scripts, init scripts
tests/                  Anchor TypeScript integration tests
```

## Quick start — mine on devnet

```bash
# Configure CLI for devnet
solana config set --url devnet

# Get some devnet SOL
solana airdrop 2

# Build & run CLI miner
cd clients/cli-miner
cargo run --release -- \
  --rpc https://api.devnet.solana.com \
  --keypair ~/.config/solana/id.json \
  --program GqTBnFL4Pyhsa74yp3VihzhCAHb2ib3suYJzLBj3kDFE \
  --mint 342RPqzXorf5qv6pyG5oCnaLpazBfbVwaWpumYXipfpo
```

(Check `clients/cli-miner/src/main.rs` for the exact flag names — they may differ slightly from the snippet above.)

## Build from source

```bash
# Prereqs: Rust 1.85+, Anchor 0.31.1, Solana CLI (Agave 2.x or 3.x), Node 20+, Yarn
anchor build
anchor deploy --provider.cluster devnet
```

## On-chain instructions

| Instruction | Who can call | What it does |
|---|---|---|
| `initialize` | Admin only | Creates config PDA + empty vault PDA |
| `fund_vault` | Admin only | Transfers 18.9M TRS from admin ATA → vault |
| `mine` | Anyone | Submit Equihash solution → claim block reward |
| `advance_empty_round` | Anyone | Roll the round forward if nobody mined this slot |
| `set_target` | Admin (until renounced) | Adjust difficulty target |
| `renounce_admin` | Admin | Permanently disable admin instructions |

Solutions are bound to the miner's pubkey, so a copyist who tries to front-run a broadcast solution would have to re-solve from scratch under their own wallet.

## Credits

Forked from [HannaPrints/equium](https://github.com/HannaPrints/equium) (Apache-2.0). All credit for the original protocol design, on-chain program, miners, and Equihash core library goes to the Equium contributors.

## License

Apache-2.0 — see [LICENSE](LICENSE).
