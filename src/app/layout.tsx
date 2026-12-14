import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Anton, Instrument_Serif, Manrope } from "next/font/google";
import { AnalyticsGate } from "@/components/layout/AnalyticsGate";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ClientShell } from "@/components/layout/ClientShell";
import { siteMeta } from "@/data";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrument = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.url),
  title: {
    default: "IRON LEGENDS â€” The Archive of Strength",
    template: "%s â€” IRON LEGENDS",
  },
  description: siteMeta.description,
  applicationName: siteMeta.name,
  authors: [{ name: siteMeta.author }],
  creator: siteMeta.author,
  publisher: siteMeta.author,
  keywords: [
    "bodybuilding",
    "bodybuilding history",
    "training programs",
    "exercise library",
    "Arnold Schwarzenegger",
    "Ronnie Coleman",
    "Chris Bumstead",
    "Mr. Olympia",
    "Iron Legends",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    typ¶»§q«^