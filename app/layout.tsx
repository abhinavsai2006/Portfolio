import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import ScrollProgress from "@/components/layout/ScrollProgress";
import FloatingElements from "@/components/layout/FloatingElements";
import ParticleBackground from "@/components/layout/ParticleBackground";
import MouseTrailer from "@/components/layout/MouseTrailer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Your Portfolio | Full Stack Developer",
  description: "Portfolio showcasing my work as a Full Stack Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider>
          {/* Background effects */}
          <ParticleBackground />
          <MouseTrailer />
          
          <div className="relative z-10">
            <ScrollProgress />
            <FloatingElements />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
