// Devnet bootstrap for $TRS (Teras).
// Pipeline: pre-mint 21M TRS → initialize → fund_vault (18.9M into vault).
//
// Usage:
//   ANCHOR_PROVIDER_URL=https://api.devnet.solana.com \
//   ANCHOR_WALLET=~/.config/solana/id.json \
//   npx ts-node --transpile-only scripts/init-devnet-teras.ts

import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import {
  PublicKey,
  Keypair,
  SYSVAR_RENT_PUBKEY,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import {
  TOKEN_2022_PROGRAM_ID,
  getAssociatedTokenAddressSync,
  createInitializeMintInstruction,
  createAssociatedTokenAccountInstruction,
  createMintToInstruction,
  MINT_SIZE,
  getMinimumBalanceForRentExemptMint,
} from "@solana/spl-token";

const TOKEN_PROGRAM_ID = TOKEN_2022_PROGRAM_ID;
import * as fs from "fs";
import * as path from "path";

const IDL_PATH = path.resolve(process.cwd(), "target/idl/equium.json");
const CONFIG_SEED = Buffer.from("equium-config");
const VAULT_SEED = Buffer.from("equium-vault");
const TOKEN_DECIMALS = 6;
const TOTAL_SUPPLY = BigInt(21_000_000) * BigInt(1_000_000);

async function main() {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const connection = provider.connection;

  const idl = JSON.parse(fs.readFileSync(IDL_PATH, "utf-8"));
  const program = new Program(idl, provider) as Program<any>;

  const [configPda] = PublicKey.findProgramAddressSync(
    [CONFIG_SEED],
    program.programId
  );
  const [vaultPda] = PublicKey.findProgramAddressSync(
    [VAULT_SEED],
    program.programId
  );

  const mintPath = path.resolve(process.cwd(), "target/teras-mint-keypair.json");
  let mintKp: Keypair;
  if (process.env.REUSE_MINT === "1" && fs.existsSync(mintPath)) {
    mintKp = Keypair.fromSecretKey(
      Uint8Array.from(JSON.parse(fs.readFileSync(mintPath, "utf-8")))
    );
  } else {
    mintKp = Keypair.generate();
    fs.writeFileSync(mintPath, JSON.stringify(Array.from(mintKp.secretKey)));
  }

  const adminAta = getAssociatedTokenAddressSync(
    mintKp.publicKey,
    provider.wallet.publicKey,
    false,
    TOKEN_PROGRAM_ID
  );

  console.log(`\n=== TERAS ($TRS) devnet launch ===`);
  console.log(`program:   ${program.programId.toBase58()}`);
  console.log(`admin:     ${provider.wallet.publicKey.toBase58()}`);
  console.log(`mint:      ${mintKp.publicKey.toBase58()}\n`);

  // Step 1: pre-mint 21M TRS to admin's ATA.
  const rentLamports = await getMinimumBalanceForRentExemptMint(connection);
  const premintTx = new Transaction()
    .add(
      SystemProgram.createAccount({
        fromPubkey: provider.wallet.publicKey,
        newAccountPubkey: mintKp.publicKey,
        space: MINT_SIZE,
        lamports: rentLamports,
        programId: TOKEN_PROGRAM_ID,
      })
    )
    .add(
      createInitializeMintInstruction(
        mintKp.publicKey,
        TOKEN_DECIMALS,
        provider.wallet.publicKey,
        provider.wallet.publicKey,
        TOKEN_PROGRAM_ID
      )
    )
    .add(
      createAssociatedTokenAccountInstruction(
        provider.wallet.publicKey,
        adminAta,
        provider.wallet.publicKey,
        mintKp.publicKey,
        TOKEN_PROGRAM_ID
      )
    )
    .add(
      createMintToInstruction(
        mintKp.publicKey,
        adminAta,
        provider.wallet.publicKey,
        TOTAL_SUPPLY,
        [],
        TOKEN_PROGRAM_ID
      )
    );
  const premintSig = await provider.sendAndConfirm(premintTx, [mintKp]);
  console.log(`[1/3] pre-mint: 21,000,000 TRS → ${adminAta.toBase58()}`);
  console.log(`      sig: ${premintSig}`);

  // Step 2: initialize.
  const initSig = await program.methods
    .initialize({
      initialTarget: Array.from(Buffer.alloc(32, 0xff)), // max-easy difficulty for testing
      equihashN: 96,
      equihashK: 5,
      metadataUri: "https://example.com/teras-metadata.json",
    })
    .accounts({
      admin: provider.wallet.publicKey,
      config: configPda,
      mint: mintKp.publicKey,
      mineableVault: vaultPda,
      tokenProgram: TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
      rent: SYSVAR_RENT_PUBKEY,
    })
    .rpc();
  console.log(`[2/3] initialize: ${initSig}`);

  // Step 3: fund_vault — 18.9M mineable into the program vault.
  const fundSig = await program.methods
    .fundVault()
    .accounts({
      admin: provider.wallet.publicKey,
      config: configPda,
      mint: mintKp.publicKey,
      source: adminAta,
      mineableVault: vaultPda,
      tokenProgram: TOKEN_PROGRAM_ID,
    })
    .rpc();
  console.log(`[3/3] fund_vault (18.9M TRS → vault): ${fundSig}\n`);

  const summary = {
    network: "devnet",
    name: "Teras",
    symbol: "TRS",
    decimals: TOKEN_DECIMALS,
    program: program.programId.toBase58(),
    admin: provider.wallet.publicKey.toBase58(),
    config: configPda.toBase58(),
    mint: mintKp.publicKey.toBase58(),
    adminAta: adminAta.toBase58(),
    vault: vaultPda.toBase58(),
    totalSupply: "21,000,000",
    premine: "2,100,000 (admin ATA)",
    mineable: "18,900,000 (vault)",
    miningOpen: true,
  };
  fs.writeFileSync(
    path.resolve(process.cwd(), "target/teras-launch-summary.json"),
    JSON.stringify(summary, null, 2)
  );
  console.log(`launch summary:`);
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
