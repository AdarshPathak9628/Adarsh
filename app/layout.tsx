import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

import AntiTheft from "@/components/AntiTheft"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Adarsh Pathak - IoT & AI Researcher | Full-Stack Developer",
  description:
    "IoT and AI researcher and full-stack developer building intelligent hardware-software systems and scalable web applications.",
  keywords: "IoT, AI Researcher, Full-Stack Developer, Django, Next.js, Three.js, Portfolio",
  authors: [{ name: "Adarsh Pathak" }],
  creator: "Adarsh Pathak",
  openGraph: {
    title: "Adarsh Pathak - IoT & AI Researcher | Full-Stack Developer",
    description: "IoT and AI researcher and full-stack developer building intelligent hardware-software systems and scalable web applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adarsh Pathak - IoT & AI Researcher | Full-Stack Developer",
    description: "IoT and AI researcher and full-stack developer building intelligent hardware-software systems and scalable web applications.",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`font-sans ${inter.variable} antialiased select-none`}>
        <AntiTheft />
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
