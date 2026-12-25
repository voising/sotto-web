"use client";

import type { ReactNode } from "react";
import { revealSection, useAnimeScope, seeded } from "@/components/anime";
import { Copy, Doc, Gauge, Island, Pencil, Pin, Search, Wand } from "@/components/icons";

const rnd = seeded(5);
const scrub = Array.from({ length: 44 }, (_, i) => 0.2 + Math.abs(Math.sin(i / 3.2)) * 0.55 + rnd() * 0.25);

type Feature = { icon: ReactNode; title: string; body: string; wide?: boolean; visual?: ReactNode };

const features: Feature[] = [
  {
    icon: <Island />,
    title: "Live Activity",
    body: "While you record, the timer and your last words sit in the Dynamic Island. Pause or stop from the Lock Screen.",
    wide: true,
    visual: (
      <div className="feat-island" aria-hidden>
        <span className="feat-island-dot" />
        <span>0:42</span>
        <span className="feat-island-words">…keep the demo under two minutes</span>
      </div>
    ),
  },
  {
    icon: <Wand />,
    title: "Titles, summaries, to-dos",
    body: "Apple Intelligence names each note and pulls out what you have to do, on device.",
  },
  {
    icon: <Search />,
    title: "Search every word",
    body: "Find the note from three weeks ago by the one word you remember.",
  },
  {
    icon: <Gauge />,
    title: "Listen back faster",
    body: "Play at up to 2×, and scrub along the waveform to the part you need.",
    wide: true,
    visual: (
      <div className="feat-scrub" aria-hidden>
        {scrub.map((h, i) => (
          <span key={i} style={{ height: `${h * 100}%` }} className={i < 17 ? "is-played" : undefined} />
        ))}
        <b>1.5×</b>
      </div>
    ),
  },
  {
    icon: <Pencil />,
    title: "Fix a word",
    body: "Transcripts are plain, editable text. Sotto marks the notes you changed.",
  },
  {
    icon: <Copy />,
    title: "Auto-copy",
    body: "Turn it on and each new transcript is already on your clipboard.",
  },
  {
    icon: <Pin />,
    title: "Pin and undo",
    body: "Keep the important notes on top. Deleted one by mistake? Undo brings it back.",
  },
  {
    icon: <Doc />,
    title: "Import recordings",
    body: "Pick audio files in the Files app, or drop them on the Mac window, and Sotto writes them out.",
  },
];

export function Features() {
  const ref = useAnimeScope<HTMLElement>((_self, root) => {
    revealSection(root, { each: 55 });
  });

  return (
    <section id="more" className="features" ref={ref} aria-labelledby="more-title">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow" data-enter>
            The details
          </p>
          <h2 id="more-title" data-enter>
            Small things,
            <br />
            <em>done properly.</em>
          </h2>
        </header>
        <ul className="feat-grid">
          {features.map((f) => (
            <li key={f.title} className={`feat ${f.wide ? "feat-wide" : ""}`} data-enter>
              <span className="feat-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
              {f.visual}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
