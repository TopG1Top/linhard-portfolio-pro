import type { Metadata } from "next"
import "@fontsource-variable/newsreader/opsz.css"
import "@fontsource-variable/newsreader/opsz-italic.css"
import "@fontsource-variable/instrument-sans"
import "./globals.css"
import "./experience.css"
import "./identity.css"
import "./signal.css"
import "./entry.css"
import "./hacking.css"
import "./motion-refinement.css"
import "./editorial.css"
import "./hall.css"
import "./geheim.css"
import "./barcola.css"
import "@fontsource-variable/jetbrains-mono"
import { site } from "@/lib/site"
import { Navbar } from "@/components/navbar"
import { LangProvider } from "@/components/lang-provider"
import { IntroCurtain } from "@/components/intro-curtain"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Cursor } from "@/components/cursor"
import { PageTransition } from "@/components/page-transition"
import { SecretKeys } from "@/components/secret-keys"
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
          <SmoothScroll>
            <IntroCurtain />
            <Navbar />
            <main>{children}</main>
            <LegalFooter />
            <PageTransition />
            <Cursor />
            <SecretKeys />
          </SmoothScroll>
        </LangProvider>
      </body>
    </html>
  )
}
