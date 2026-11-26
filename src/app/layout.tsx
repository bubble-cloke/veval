import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Newsreader } from "next/font/google";
import { env } from "@/config/env";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricole",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.appUrl),
  title: "veval — Client Reports Billed Through AWS",
  description:
    "Generate branded client reports in minutes. Buy only the services you need on your AWS bill.",
};

export const viewport: Viewport = {
  themeColor: "#11736c",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${inter.variable} ${bricolage.variable} ${newsreader.variable}`}
    >
      <body className="min-h-full bg-white text-slate-900">{children}</body>
    </html>
  );
}
