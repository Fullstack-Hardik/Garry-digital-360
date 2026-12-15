import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import SmoothScrollProvider from "@/components/providers/smooth-scroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Garry Digital 360 | Full-Stack Digital Agency, Web Dev & 360° Media",
  description:
    "Garry Digital 360 specializes in Website Development, Software Engineering, Targeted Ads & Marketing, 360° Virtual Tours, SEO, Social Media Growth, and Cinematic Video Production.",
  keywords: [
    "Website Development",
    "Software Development",
    "Digital Marketing",
    "Virtual Tours 360",
    "SEO",
    "Video Editing and Ads",
    "Garry Digital 360",
  ],
  authors: [{ name: "Garry Digital 360" }],
  openGraph: {
    title: "Garry Digital 360 | Next-Gen Agency & Digital Ecosystem",
    description:
      "Scale your brand with full-funnel digital capabilities: Next.js Web Development, Custom Softwares, Virtual 360° Tours, and High-ROI Ad Campaigns.",
    siteName: "Garry Digital 360",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Asimovian&family=Changa+One:ital@0;1&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900 selection:bg-blue-600 selection:text-white`}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
