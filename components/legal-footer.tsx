"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LegalFooter() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/index.html") return null;

  return <footer className="legal-global-footer">
    <span>© 2026 Linhard Zejneli</span>
    <nav aria-label="Rechtliche Informationen">
      <Link href="/impressum">Impressum</Link>
      <Link href="/datenschutz">Datenschutz</Link>
    </nav>
  </footer>;
}
