import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import YoutubePlayer from "@/components/player/YoutubePlayer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vinyl | Custom YT Music Experience",
  description: "A premium, retro-inspired custom interface for YouTube Music",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-black text-white selection:bg-white/20`}
      >
        <Providers>
          {children}
          <YoutubePlayer />
        </Providers>
      </body>
    </html>
  );
}
