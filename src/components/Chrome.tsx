"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createAnimatable } from "animejs";
import { finePointer, reducedMotion } from "@/components/anime";
import { Apple } from "@/components/icons";
import { SITE, SITE_URL, STORE_URL } from "@/lib/site";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#private", label: "Privacy" },
  { href: "/#folders", label: "Folders" },
  { href: "/#mac", label: "Mac" },
];

/** The App Store button, or a quiet "coming soon" until the app is live. */
export function StoreButton({ size = "md" }: { size?: "md" | "lg" }) {
  const inner = (
    <>
      <Apple className="store-apple" />
      <span className="store-text">
        <small>{STORE_URL ? "Download on the" : "Coming soon to the"}</small>
        <b>App Store</b>
      </span>
    </>
  );
  if (STORE_URL) {
    return (
      <a className={`store store-${size}`} href={STORE_URL}>
        {inner}
      </a>
    );
  }
  return (
    <span className={`store store-${size} is-soon`} aria-label="Coming soon to the App Store">
      {inner}
    </span>
  );
}

export function Mark({ size = 28 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="mark" src={`${SITE_URL}/icon-128.png`} width={size} height={size} alt="" />;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell nav-inner">
        <Link href="/" className="nav-brand" aria-label="Sotto home">
          <Mark />
          <span>{SITE.name}</span>
        </Link>
        <nav aria-label="Sections" className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <span className="nav-cta">{STORE_URL ? <a href={STORE_URL}>Download</a> : "Coming soon"}</span>
      </div>
    </header>
  );
}

/** A soft coral light that trails the pointer. */
export function PointerLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !finePointer()) return;
    const light = createAnimatable(el, { x: 900, y: 900, ease: "out(3)" });
    const move = (e: PointerEvent) => {
      light.x(e.clientX);
      light.y(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    el.style.opacity = "1";
    return () => {
      window.removeEventListener("pointermove", move);
      light.revert();
    };
  }, []);

  return <div ref={ref} className="pointer-light" aria-hidden />;
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <Mark size={36} />
          <div>
            <span className="footer-name">{SITE.name}</span>
            <span className="footer-tag">Voice notes, written for you.</span>
          </div>
        </div>
        <nav aria-label="Footer">
          <Link href="/privacy">Privacy</Link>
          <Link href="/support">Support</Link>
        </nav>
        <span className="footer-copy">
          © {new Date().getFullYear()} {SITE.company}
        </span>
      </div>
    </footer>
  );
}
