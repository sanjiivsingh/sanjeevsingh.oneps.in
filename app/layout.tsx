import type { Metadata } from "next";
import { Schibsted_Grotesk, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sanjeevsingh.oneps.in"),
  title: "Sanjeev Singh — Founder, OnePS | Principal Cloud & Platform Architect",
  description:
    "Sanjeev Singh, Founder & Principal Architect of OnePS (One Point Solutions). Systems thinking, TerraFarmer, cloud & AI platform engineering.",
  authors: [{ name: "Sanjeev Singh" }],
  openGraph: {
    title: "Sanjeev Singh — Founder, OnePS (One Point Solutions)",
    description:
      "Principal Cloud & Platform Architect behind OnePS and TerraFarmer.",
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
      className={`${schibstedGrotesk.variable} ${sourceSans3.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-alabaster text-ink">
        {children}
      </body>
    </html>
  );
}
