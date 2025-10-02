import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { Providers } from "./providers"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "WealthTracker - AI-Powered Wealth Management",
  description:
    "Track your income, assets, liabilities, and get personalized financial recommendations with AI-powered insights.",
  generator: "v0.app",
  keywords: ["wealth management", "financial tracking", "AI recommendations", "personal finance"],
  authors: [{ name: "WealthTracker Team" }],
  openGraph: {
    title: "WealthTracker - AI-Powered Wealth Management",
    description:
      "Track your income, assets, liabilities, and get personalized financial recommendations with AI-powered insights.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>
          <Providers>
            {children}
            <Toaster />
          </Providers>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
