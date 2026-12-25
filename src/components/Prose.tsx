import type { ReactNode } from "react";
import { Footer, Nav } from "@/components/Chrome";

/** A plain reading page: privacy, support. */
export function ProsePage({ eyebrow, title, updated, children }: { eyebrow: string; title: ReactNode; updated?: string; children: ReactNode }) {
  return (
    <div className="site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" className="prose-page">
        <div className="shell prose-shell">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {updated && <p className="prose-updated">Last updated {updated}</p>}
          <div className="prose">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
