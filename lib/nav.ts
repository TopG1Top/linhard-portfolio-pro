/**
 * Navigation that works on both kinds of hosting:
 * - Vercel / next dev: clean URLs, client-side routing (/geheim)
 * - plain static file hosting (preview builds, marked with <meta name="lz-static">): real files (./geheim.html)
 */
type Router = { push: (href: string) => void };

export function isStaticFiles() {
  return typeof document !== "undefined" && !!document.querySelector('meta[name="lz-static"]');
}

export function go(router: Router, href: string) {
  if (!isStaticFiles()) { router.push(href); return; }
  const [path, hash] = href.split("#");
  const clean = path.replace(/\/$/, "") || "/";
  const file = clean === "/" ? "index.html" : `${clean.slice(1)}.html`;
  window.location.href = `./${file}${hash ? `#${hash}` : ""}`;
}
