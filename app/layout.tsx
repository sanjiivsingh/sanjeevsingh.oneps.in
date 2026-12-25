import type { Metadata } from "next";
import { DM_Serif_Display, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sanjeevsingh.oneps.in"),
  title: "Sanjeev Singh — Founder, OnePS | Vision, Systems & Cloud Architecture",
  description:
    "Sanjeev Singh, Founder & Principal Architect of OnePS (One Point Solutions). Vision, institutional heritage, cloud & AI engineering principles, and open-source workshop.",
  authors: [{ name: "Sanjeev Singh" }],
  openGraph: {
    title: "Sanjeev Singh — Founder, OnePS (One Point Solutions)",
    description:
      "Vision, institutional heritage, and systems engineering behind OnePS.",
    url: "https://sanjeevsingh.oneps.in",
    siteName: "Sanjeev Singh — OnePS Founder",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-ink">
        {children}
      </body>
    </html>
  );
}
