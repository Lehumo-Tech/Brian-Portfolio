import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brian Mokwena — Full-Stack Developer & Political Tech Specialist",
  description:
    "Brian Mokwena's 2026 immersive 3D portfolio. Full-Stack Web Developer & Political Tech Specialist specializing in React, Node.js, Supabase, and AI-assisted development. Architect of the ARRC secure digital platform.",
  keywords: [
    "Brian Mokwena",
    "Full-Stack Developer",
    "Political Tech Specialist",
    "React",
    "Node.js",
    "Supabase",
    "PostgreSQL",
    "Lovable AI",
    "Qwen 3.7",
    "Three.js",
    "React Three Fiber",
    "ARRC",
    "political web development",
    "AI integration",
    "FreeCodeCamp",
  ],
  authors: [{ name: "Brian Mokwena" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Brian Mokwena — Full-Stack Developer & Political Tech Specialist",
    description:
      "An immersive 3D scroll portfolio: code meets political strategy. React, Node, Supabase, AI workflows, and the ARRC platform.",
    siteName: "Brian Mokwena",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brian Mokwena — Political Tech Specialist",
    description: "Immersive 3D portfolio at the intersection of code and political strategy.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
