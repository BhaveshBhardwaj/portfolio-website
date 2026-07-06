import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Caveat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Bhavesh Bhardwaj — ML Engineer & Software Builder",
  description:
    "Portfolio of Bhavesh Bhardwaj — AI/ML engineer, backend systems developer, and open-source builder. PyTorch, Transformers, Rust, Node.js, and shipped NPM packages.",
  generator: "v0.app",
  keywords: [
    "Bhavesh Bhardwaj",
    "ML Engineer",
    "AI Engineer",
    "Backend Developer",
    "Open Source",
    "PyTorch",
    "Transformers",
    "NPM Packages",
    "Delhi Technological University",
  ],
  authors: [{ name: "Bhavesh Bhardwaj" }],
  openGraph: {
    title: "Bhavesh Bhardwaj — ML Engineer & Software Builder",
    description:
      "AI/ML engineer & open-source builder. Building intelligent systems, scalable backends, and shipped NPM packages.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#f3f1ec",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${caveat.variable} bg-background`}>
      <body className="font-sans antialiased text-foreground">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
