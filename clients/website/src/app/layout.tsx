import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://equium.xyz"
  ),
  title: {
    default: "Teras — GPU-mineable Solana token",
    template: "%s · Teras",
  },
  description:
    "Bitcoin-style economics on Solana. 21M hard cap, halving forever, fair-launched via Equihash proof-of-work. Mine $TRS with your GPU — open-source miner, no install drama, no presale.",
  applicationName: "Teras",
  keywords: [
    "Teras",
    "$TRS",
    "Solana",
    "GPU mining",
    "Equihash",
    "Bitcoin",
    "fair launch",
    "proof of work",
  ],
  authors: [{ name: "Teras contributors" }],
  creator: "Teras",
  publisher: "Teras",
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
  openGraph: {
    title: "Teras — GPU-mineable Solana token",
    description:
      "Bitcoin-style economics on Solana. Mine $TRS with your GPU. No presale, no airdrop, no VC.",
    url: "/",
    siteName: "Teras",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Teras — GPU-mineable Solana token",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@TerasTRS",
    creator: "@TerasTRS",
    title: "Teras — GPU-mineable Solana token",
    description:
      "Bitcoin-style economics on Solana. Mine $TRS with your GPU. No presale, no airdrop, no VC.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Big+Shoulders+Display:wght@600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/logo.png" type="image/png" />
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <div className="noise-overlay" aria-hidden />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
