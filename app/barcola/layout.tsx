import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Die Tribüne | Linhard Zejneli",
  description: "Eine versteckte Ecke.",
  robots: { index: false, follow: false },
}

export default function BarcolaLayout({ children }: { children: React.ReactNode }) {
  return children
}
