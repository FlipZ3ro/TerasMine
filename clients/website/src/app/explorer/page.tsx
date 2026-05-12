import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExplorerDashboard } from "@/components/ExplorerDashboard";
import {
  fetchState,
  fetchRecentBlocks,
  fetchLeaderboard,
  fetchHashrateSeries,
  fetchAllTimeLeaderboard,
} from "@/lib/rpc";

// 30s ISR cache — keeps explorer fresh-enough while protecting the
// public devnet RPC from rate-limit bombardment on every refresh.
export const revalidate = 30;

export const metadata = {
  title: "Explorer",
  description:
    "Live state of the Teras protocol on Solana — block height, network hashrate, recent blocks, and the top-miners leaderboard.",
  openGraph: {
    title: "Teras Explorer — live blocks, miners, hashrate",
    description:
      "Live state of the Teras protocol on Solana. Block height, top miners, recent blocks.",
    url: "/explorer",
    siteName: "Teras",
    type: "website" as const,
    images: [
      {
        url: "/explorer/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Teras Explorer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    site: "@TerasTRS",
    creator: "@TerasTRS",
    title: "Teras Explorer — live blocks, miners, hashrate",
    description:
      "Live state of the Teras protocol on Solana. Block height, top miners, recent blocks.",
    images: ["/explorer/opengraph-image"],
  },
  alternates: { canonical: "/explorer" },
};

export default async function ExplorerPage() {
  // Swallow RPC failures (devnet 429s, network errors) — the dashboard
  // already renders empty-state UI when initial data is null. Letting the
  // promise reject would surface a Next.js error overlay during dev.
  const safe = <T,>(p: Promise<T>): Promise<T | null> =>
    p.catch(() => null as T | null);
  const [state, blocks, leaderboard, series, alltime] = await Promise.all([
    safe(fetchState()),
    safe(fetchRecentBlocks(12)),
    safe(fetchLeaderboard(200, 20)),
    safe(fetchHashrateSeries(200, 30)),
    safe(fetchAllTimeLeaderboard(50)),
  ]);

  return (
    <main>
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <ExplorerDashboard
            initialState={state}
            initialBlocks={blocks ?? []}
            initialLeaderboard={leaderboard ?? []}
            initialSeries={
              series ?? {
                blocksPerMinute: [],
                bucketTimestamps: [],
                currentBpm: 0,
                averageBpm: 0,
                trendPct: 0,
                estimatedHps: 0,
                averageHps: 0,
              }
            }
            initialAllTime={alltime ?? []}
          />
        </div>
      </div>
      <Footer />
    </main>
  );
}
