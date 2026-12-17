import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "William Opio | Full-Stack Software Engineer",
  description:
    "Full-stack software engineer building web and mobile applications, APIs, and cloud systems. React, Next.js, TypeScript, Node.js, Python, AWS.",
  metadataBase: new URL("https://wilsport-gamma.vercel.app"),
  openGraph: {
    title: "William Opio | Full-Stack Software Engineer",
    description:
      "Full-stack software engineer building web and mobile applications, APIs, and cloud systems.",
    url: "https://wilsport-gamma.vercel.app",
    siteName: "William Opio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "William Opio | Full-Stack Software Engineer",
    description:
      "Full-stack software engineer building web and mobile applications, APIs, and cloud systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.className} bg-zinc-950 text-zinc-50 antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
