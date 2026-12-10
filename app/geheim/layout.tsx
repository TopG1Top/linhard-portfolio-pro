import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Geheim | Linhard Zejneli",
  description: "Projekt LZ-0X. Zugriff nur mit Freigabe.",
  robots: { index: false, follow: false },
}

export default function GeheimLayout({ children }: { children: React.ReactNode }) {
  return children
}
