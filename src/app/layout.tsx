import type { Metadata } from "next";
import { Anton, Caveat, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/sections/Header";
import { FooterContact } from "@/components/sections/FooterContact";
import { AmbientParticles } from "@/components/ui/AmbientParticles";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Edwards Jakosalem — Back End Developer",
  description:
    "Back End Developer based in Davao City, Philippines. Architecting resilient APIs, scalable databases, and distributed systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${caveat.variable} ${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="relative min-h-screen bg-bg font-sans text-text-primary antialiased selection:bg-accent selection:text-[#F8F6F1]">
        {/* Ambient Floating Particle Layer */}
        <AmbientParticles />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <FooterContact />
        </div>
      </body>
    </html>
  );
}