import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: "#04060a",
};

export const metadata: Metadata = {
  title: "Brian Mokwena — Full-Stack Developer & Political Tech Specialist",
  description:
    "Brian Mokwena ships production platforms in TypeScript, Python, and PostgreSQL — including the ARRC political platform and Infinity Legal ZA. Full-stack engineer specialising in political tech, legal tech, and AI-assisted delivery.",
  keywords: [
    "Brian Mokwena",
    "Lehumo-Tech",
    "Full-Stack Developer",
    "Political Tech Specialist",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "React",
    "Next.js",
    "Node.js",
    "Supabase",
    "Three.js",
    "React Three Fiber",
    "ARRC",
    "Infinity Legal ZA",
    "legal tech",
    "political web development",
    "AI integration",
    "FreeCodeCamp",
    "Johannesburg",
  ],
  authors: [{ name: "Brian Mokwena" }],
  icons: {
    icon: "/brian-profile.png",
  },
  openGraph: {
    title: "Brian Mokwena — Full-Stack Developer & Political Tech Specialist",
    description:
      "Production platforms in TypeScript, Python, and PostgreSQL. Political tech, legal tech, and AI-assisted delivery — including the ARRC platform and Infinity Legal ZA.",
    siteName: "Brian Mokwena",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brian Mokwena — Full-Stack Developer & Political Tech Specialist",
    description: "Political tech, legal tech, and AI-assisted delivery. ARRC + Infinity Legal ZA.",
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
