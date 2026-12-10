"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { GeheimWarning } from "@/components/geheim/warning";
import { GeheimFile } from "@/components/geheim/file";
import { GeheimVault } from "@/components/geheim/vault";

export default function GeheimPage() {
  return (
    <div className="gh">
      <GeheimWarning />
      <GeheimFile />
      <GeheimVault />
      <footer className="gh-footer">
        <Link href="/" className="hall-link"><ArrowLeft size={16} aria-hidden="true" /> Zurück in die Halle</Link>
        <span>Diese Seite ist eine Inszenierung. Es werden keine Daten über dich erfasst.</span>
      </footer>
    </div>
  );
}
