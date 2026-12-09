import type { Metadata } from "next"
import "./globals.css"
import "./experience.css"
import "./identity.css"
import "./signal.css"
import "./entry.css"
import "./hacking.css"
import "./motion-refinement.css"
import "./editorial.css"
import { site } from "@/lib/site"
import { Navbar } from "@/components/navbar"
import { LangProvider } from "@/components/lang-provider"
import { EntryVerification } from "@/components/entry-verification"
import { LegalFooter } from "@/components/legal-footer"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: site.name,
  description: "Portfolio von Linhard Zejneli, Webentwicklung, datenbasierte Tools und digitale Produkte aus der Schweiz.",
  openGraph: {
    title: site.name,
    description: "Webentwicklung, datenbasierte Tools und digitale Produkte aus der Schweiz.",
    url: "/",
    siteName: site.name,
    images: [{ url: "/og.svg", width: 1200, height: 630 }],
    locale: "de_CH",
    type: "website",
  },
  icons: [{ rel: "icon", url: "/favicon-lz.svg" }],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" suppressHydrationWarning>
      <body>
        <LangProvider>
          <EntryVerification />
          <Navbar />
          <main>{children}</main>
          <LegalFooter />
        </LangProvider>
      </body>
    </html>
  )
}
