import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/utils/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Arnav Sharma — Backend & Agentic AI Engineer",
  description: "Portfolio of Arnav Sharma showcasing backend systems, Agentic AI solutions, and cinematic web experiences.",
  keywords: ["backend developer", "Agentic AI", "AI engineer", "rust developer", "three.js", "portfolio"],
  openGraph: {
    title: "Arnav Sharma — Backend & Agentic AI Engineer",
    description: "Portfolio of Arnav Sharma showcasing backend systems, Agentic AI solutions, and cinematic web experiences.",
    images: ["/og-image.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arnav Sharma — Backend & Agentic AI Engineer",
    description: "Portfolio of Arnav Sharma showcasing backend systems, Agentic AI solutions, and cinematic web experiences.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans bg-background text-text-primary min-h-screen flex flex-col`}>
        <SmoothScroll />
        <CustomCursor />
        <Navbar />
        <PageWrapper>{children}</PageWrapper>
        <Footer />
      </body>
    </html>
  );
}
