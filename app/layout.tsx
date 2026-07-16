import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nqbmotoki.github.io"),
  title: "NQBMotoki’s Portfolio — Localization Engineering & Tooling",
  description: "Portfolio of NQBMotoki, a student focused on localization engineering, tooling, and multilingual product workflows.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    url: "https://nqbmotoki.github.io",
    siteName: "NQBMotoki’s Portfolio",
    title: "NQBMotoki’s Portfolio",
    description: "Localization Engineering & Tooling",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
