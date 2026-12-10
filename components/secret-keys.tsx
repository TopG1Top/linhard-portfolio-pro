"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { go } from "@/lib/nav";

/** Type "barcola" anywhere on the site (outside a text field) to reach the hidden stand. */
export function SecretKeys() {
  const router = useRouter();
  useEffect(() => {
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, [contenteditable]") || e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-7);
      if (buffer === "barcola") { buffer = ""; go(router, "/barcola"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);
  return null;
}
