import type { Metadata } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SITE_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: "Dil Afsana Swarna | Full-Stack Engineer & CSE Undergraduate",
  description:
    "Portfolio of Dil Afsana Swarna, Full-Stack Engineer at Zephlo and Computer Science and Engineering undergraduate at United International University, featuring software development projects, research, academic achievements, and creative experiences.",
  openGraph: {
    title: "Dil Afsana Swarna | Full-Stack Engineer & CSE Undergraduate",
    description:
      "Portfolio of Dil Afsana Swarna, Full-Stack Engineer at Zephlo and CSE undergraduate at United International University (UIU).",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dil Afsana Swarna | Full-Stack Engineer & CSE Undergraduate",
    description:
      "Full-Stack Engineer at Zephlo & CSE Undergraduate at UIU — Software Engineering, AI/ML Research, and Creative Leadership.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        plusJakartaSans.variable,
        inter.variable,
        "font-sans"
      )}
    >
      <body className="min-h-screen bg-background text-foreground selection:bg-primary/25 selection:text-foreground">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
