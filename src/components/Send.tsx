"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createTimeline, stagger, utils } from "animejs";
import { onFirstView, reducedMotion, revealSection, useAnimeScope } from "@/components/anime";
import { Doc, Share } from "@/components/icons";
import { NOTES } from "@/lib/notes";

const PICK = ["pricing", "release", "widget"].map((id) => NOTES.find((n) => n.id === id)!);
const RULE = "────────────────────────";

export function Send() {
  const [stage, setStage] = useState<"notes" | "file">("file");
  const boardRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const ref = useAnimeScope<HTMLElement>((_self, root) => {
    revealSection(root);
  });

  const play = useCallback(() => {
    const board = boardRef.current;
    if (!board || busy.current) return;
    if (reducedMotion()) {
      setStage("file");
      return;
    }
    busy.current = true;
    setStage("notes");
    const cards = board.querySelectorAll<HTMLElement>(".send-card");
    const file = board.querySelector<HTMLElement>(".send-file");
    utils.set(cards, { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 });
    if (file) utils.set(file, { opacity: 0, scale: 0.8, y: 20 });
    createTimeline({
      onComplete: () => {
        busy.current = false;
      },
    })
      .add(cards, { y: [24, 0], opacity: [0, 1], duration: 600, delay: stagger(110), ease: "out(4)" }, 0)
      .add(
        cards,
        {
          x: stagger([18, -18]),
          y: stagger([40, -100]),
          rotate: stagger([-4, 4]),
          scale: 0.4,
          opacity: 0,
          duration: 700,
          delay: stagger(70),
          ease: "in(3)",
        },
        1500,
      )
      .call(() => setStage("file"), 2200)
      .add(".send-file", { opacity: [0, 1], scale: [0.8, 1], y: [20, 0], duration: 800, ease: "outBack(1.4)" }, 2250)
      .add(".send-line", { opacity: [0, 1], x: [-8, 0], duration: 500, delay: stagger(45), ease: "out(3)" }, 2500);
  }, []);

  useEffect(() => {
    const board = boardRef.current;
    if (!board || reducedMotion()) return;
    let timer = 0;
    const stop = onFirstView(board, () => {
      timer = window.setTimeout(play, 400);
    });
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [play]);

  const lines = [
    { k: "head", t: "Moto — 3 notes" },
    { k: "sub", t: "Exported Tuesday at 9:41 AM" },
    { k: "rule", t: RULE },
    { k: "title", t: "Pricing Page" },
    { k: "sub", t: "Saturday at 4:12 PM · 0:27" },
    { k: "body", t: "Lead with the free tier. Move the comparison table under the fold and shorten every row." },
    { k: "rule", t: RULE },
    { k: "title", t: "Release Checklist" },
    { k: "sub", t: "Monday at 6:12 PM · 0:34" },
    { k: "body", t: "To do:\n• Record the new screenshots\n• Update the release notes\n• Check the streak migration twice" },
    { k: "rule", t: RULE },
    { k: "title", t: "Widget Feedback" },
  ];

  return (
    <section id="send" className="send" ref={ref} aria-labelledby="send-title">
      <div className="shell send-grid">
        <div className="send-copy">
          <p className="eyebrow" data-enter>
            Send to your laptop
          </p>
          <h2 id="send-title" data-enter>
            Every note.
            <br />
            <em>One text file.</em>
          </h2>
          <p className="section-lede" data-enter>
            Send all your notes, a single folder, or only the ones you haven&rsquo;t sent yet, as one plain-text file.
            AirDrop it to any Mac, or save it to Files. Titles, dates, summaries and to-dos come along.
          </p>
          <div className="send-actions" data-enter>
            <button type="button" className="button-ghost" onClick={play}>
              <Share /> Send New Notes
            </button>
            <span>Or copy everything at once, straight to the clipboard.</span>
          </div>
        </div>

        <div className="send-board" ref={boardRef} data-stage={stage} data-enter aria-hidden>
          <div className="send-cards">
            {PICK.map((n) => (
              <div key={n.id} className="send-card">
                <b>{n.title}</b>
                <span>{n.preview}</span>
              </div>
            ))}
          </div>
          <div className="send-file">
            <div className="send-file-head">
              <Doc />
              <span>
                <b>Moto Notes.txt</b>
                <small>Plain text · 2 KB</small>
              </span>
            </div>
            <pre className="send-text">
              {lines.map((l, i) => (
                <span key={i} className={`send-line send-${l.k}`}>
                  {l.t}
                  {"\n"}
                </span>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
