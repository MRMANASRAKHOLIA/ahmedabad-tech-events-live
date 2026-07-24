import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/layout/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ahmedabad Tech & Management Events",
  description:
    "Discover upcoming technology, startup, hackathon, workshop, and management events in Ahmedabad and Gandhinagar. Automatically updated every 30 minutes.",
  keywords: [
    "Ahmedabad events",
    "Gandhinagar events",
    "tech events",
    "startup events",
    "hackathon",
    "workshop",
    "AI events",
    "management events",
    "networking events",
    "GDG Ahmedabad",
    "TEDx Ahmedabad",
    "IIMA",
  ],
  openGraph: {
    title: "Ahmedabad Tech & Management Events",
    description:
      "Discover upcoming technology, startup, and management events in Ahmedabad and Gandhinagar.",
    type: "website",
    locale: "en_US",
    siteName: "Ahmedabad Events",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmedabad Tech & Management Events",
    description:
      "Discover upcoming technology, startup, and management events in Ahmedabad and Gandhinagar.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
