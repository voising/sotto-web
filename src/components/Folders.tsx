"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createLayout, type AutoLayout } from "animejs";
import { onFirstView, reducedMotion, revealSection, useAnimeScope } from "@/components/anime";
import { FolderIcon, NoteRow } from "@/components/NoteBits";
import { FOLDERS, NOTES, type FolderKey } from "@/lib/notes";

type Filter = FolderKey | "all";

export function Folders() {
  const [filter, setFilter] = useState<Filter>("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<AutoLayout | null>(null);
  const touched = useRef(false);

  const ref = useAnimeScope<HTMLElement>((_self, root) => {
    revealSection(root);
    const grid = gridRef.current;
    if (!grid) return;
    layoutRef.current = createLayout(grid, {
      children: ".folder-card",
      duration: 620,
      ease: "out(4)",
      enterFrom: { opacity: 0, scale: 0.92 },
      leaveTo: { opacity: 0, scale: 0.92 },
    });
    return () => {
      layoutRef.current?.revert();
      layoutRef.current = null;
    };
  });

  const apply = (next: Filter) => {
    setFilter(next);
    const grid = gridRef.current;
    if (!grid) return;
    const show = () =>
      grid.querySelectorAll<HTMLElement>(".folder-card").forEach((card) => {
        card.hidden = next !== "all" && card.dataset.folder !== next;
      });
    if (layoutRef.current && !reducedMotion()) layoutRef.current.update(show);
    else show();
  };

  /* open Moto once by itself, to show what a folder does */
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion()) return;
    let timer = 0;
    const stop = onFirstView(
      grid,
      () => {
        timer = window.setTimeout(() => {
          if (!touched.current) apply("moto");
        }, 1400);
      },
      0.45,
    );
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, []);

  const pick = (next: Filter) => {
    touched.current = true;
    apply(next);
  };

  const count = (key: Filter) => (key === "all" ? NOTES.length : NOTES.filter((n) => n.folder === key).length);
  const current = FOLDERS.find((f) => f.key === filter);

  return (
    <section id="folders" className="folders" ref={ref} aria-labelledby="folders-title">
      <div className="shell">
        <header className="section-head section-head-split">
          <div>
            <p className="eyebrow" data-enter>
              Folders
            </p>
            <h2 id="folders-title" data-enter>
              A folder for
              <br />
              <em>every project.</em>
            </h2>
          </div>
          <p className="section-lede" data-enter>
            Give each project its own folder, with a color and a symbol. Open Moto, press record, and the note lands
            in Moto. Move anything later with a swipe, or drag it on the Mac.
          </p>
        </header>

        <div className="folders-board" data-enter>
          <div className="folders-bar" role="tablist" aria-label="Folders">
            {(["all", ...FOLDERS.map((f) => f.key)] as Filter[]).map((key) => {
              const folder = FOLDERS.find((f) => f.key === key);
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={filter === key}
                  className="chip"
                  style={{ "--folder": folder?.color ?? "var(--coral)" } as CSSProperties}
                  onClick={() => pick(key)}
                >
                  <FolderIcon folder={key} />
                  {folder?.name ?? "All"}
                  <span className="chip-count">{count(key)}</span>
                </button>
              );
            })}
            <span className="chip chip-new" aria-hidden>
              + New Folder
            </span>
          </div>

          <p className="folders-title" aria-live="polite">
            {current ? current.name : "All Notes"}
            <span>
              {count(filter)} notes
              {current && <> · new recordings go here</>}
            </span>
          </p>

          <div className="folders-grid" ref={gridRef}>
            {NOTES.map((note) => (
              <div key={note.id} className="folder-card" data-folder={note.folder}>
                <NoteRow note={note} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
