import type { Metadata } from "next";
import { Manrope, Poppins } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import Link from "next/link";

const manrope = Manrope({
  variable: "--font-ui",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-display",
  weight: ["500","600","700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Afro Chat Experiences",
  description: "ChatGPT-like site with an African-inspired theme",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${poppins.variable}`}>
      <head>
        <Script crossOrigin="anonymous" src="//unpkg.com/same-runtime/dist/index.global.js" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/70 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="inline-grid h-7 w-7 place-items-center rounded-md bg-amber-400 text-zinc-900">✷</span>
              <span className="font-medium">Afro Chat</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm text-foreground/80">
              <a href="#features" className="hover:text-foreground">Features</a>
              <a href="/chat" className="hover:text-foreground">Chat</a>
            </nav>
          </div>
        </header>
        <ClientBody>{children}</ClientBody>
        <footer className="border-t border-white/10 py-10 text-center text-xs text-foreground/60">
          <div className="mx-auto max-w-6xl px-6">Built for you with an Afro‑futurist aesthetic.</div>
        </footer>
      </body>
    </html>
  );
}
