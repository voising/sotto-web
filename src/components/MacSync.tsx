"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { animate, createTimeline } from "animejs";
import { onFirstView, reducedMotion, revealSection, useAnimeScope } from "@/components/anime";
import { Cloud, Copy, Mic, Search } from "@/components/icons";
import { FolderIcon } from "@/components/NoteBits";
import { FOLDERS, NOTES } from "@/lib/notes";

const SYNCED = {
  title: "Launch Email",
  preview: "Draft the launch email tonight: one screenshot, two sentences, and the link at the top.",
};

const DETAIL = NOTES.find((n) => n.id === "release")!;
const TODOS = ["Record the new screenshots", "Update the release notes", "Check the streak migration twice"];

export function MacSync() {
  const [synced, setSynced] = useState(false);
  const [busy, setBusy] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const ref = useAnimeScope<HTMLElement>((_self, root) => {
    revealSection(root);
  });

  const send = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || busy) return;
    setSynced(false);
    if (reducedMotion()) {
      setSynced(true);
      return;
    }
    const from = stage.querySelector<HTMLElement>(".mini-rec");
    const to = stage.querySelector<HTMLElement>(".mac-list");
    const dot = stage.querySelector<HTMLElement>(".sync-dot");
    if (!from || !to || !dot) return;
    setBusy(true);
    /* on narrow screens the phone is hidden: show the sync without the flight */
    if (from.getBoundingClientRect().width === 0) {
      window.setTimeout(() => {
        setBusy(false);
        setSynced(true);
      }, 1100);
      return;
    }
    const s = stage.getBoundingClientRect();
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    const x0 = a.left + a.width / 2 - s.left;
    const y0 = a.top + a.height / 2 - s.top;
    const x1 = b.left + 60 - s.left;
    const y1 = b.top + 40 - s.top;
    createTimeline({ onComplete: () => setBusy(false) })
      .add(from, { scale: [1, 0.86, 1], duration: 420, ease: "out(3)" }, 0)
      .add(dot, { opacity: [0, 1], scale: [0.4, 1], x: x0, y: y0, duration: 260, ease: "out(3)" }, 260)
      .add(dot, { x: [x0, x1], duration: 1100, ease: "inOut(3)" }, 520)
      .add(dot, { y: [{ to: Math.min(y0, y1) - 120, ease: "out(2)" }, { to: y1, ease: "in(2)" }], duration: 1100 }, 520)
      .add(dot, { opacity: 0, scale: 0.4, duration: 260, ease: "in(2)" }, 1600)
      .call(() => setSynced(true), 1560);
  }, [busy]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let timer = 0;
    const stop = onFirstView(stage, () => {
      timer = window.setTimeout(send, 900);
    });
    return () => {
      stop();
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!synced || reducedMotion()) return;
    const row = stageRef.current?.querySelector(".mac-row.is-new");
    if (!row) return;
    const anim = animate(row, { opacity: [0, 1], y: [-12, 0], duration: 600, ease: "out(4)" });
    return () => {
      anim.revert();
    };
  }, [synced]);

  const motoCount = NOTES.filter((n) => n.folder === "moto").length + (synced ? 1 : 0);

  return (
    <section id="mac" className="mac" ref={ref} aria-labelledby="mac-title">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow" data-enter>
            Sotto for Mac
          </p>
          <h2 id="mac-title" data-enter>
            Say it on the go.
            <br />
            <em>Find it at your desk.</em>
          </h2>
          <p className="section-lede" data-enter>
            Notes, folders and recordings stay in step through iCloud. Record a thought on a walk, and it&rsquo;s
            waiting on your Mac, ready to paste into whatever you&rsquo;re writing.
          </p>
        </header>

        <div className="mac-stage" ref={stageRef} data-enter>
          <div className="mac-window" aria-label="Sotto on a Mac">
            <div className="mac-sidebar">
              <span className="mac-lights" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <span className="mac-group">Library</span>
              <span className="mac-side-row">
                <FolderIcon folder="all" /> All Notes <b>{NOTES.length + (synced ? 1 : 0)}</b>
              </span>
              <span className="mac-group">Folders</span>
              {FOLDERS.map((f) => (
                <span
                  key={f.key}
                  className={`mac-side-row ${f.key === "moto" ? "is-active" : ""}`}
                  style={{ "--folder": f.color } as CSSProperties}
                >
                  <FolderIcon folder={f.key} /> {f.name}
                  <b>{f.key === "moto" ? motoCount : NOTES.filter((n) => n.folder === f.key).length}</b>
                </span>
              ))}
              <span className="mac-sync" data-on={busy}>
                <Cloud /> {busy ? "Syncing…" : "Up to date"}
              </span>
            </div>
            <div className="mac-list">
              <div className="mac-list-head">
                <span>
                  <b>Moto</b>
                  <small>{motoCount} notes</small>
                </span>
                <span className="mac-tool mac-tool-rec">
                  <Mic />
                </span>
              </div>
              {synced && (
                <div className="mac-row is-new">
                  <b>{SYNCED.title}</b>
                  <span>{SYNCED.preview}</span>
                  <small>Just now · 0:08</small>
                </div>
              )}
              {NOTES.filter((n) => n.folder === "moto").map((n) => (
                <div key={n.id} className={`mac-row ${n.id === DETAIL.id ? "is-selected" : ""}`}>
                  <b>{n.title}</b>
                  <span>{n.preview}</span>
                  <small>
                    {n.time} · {n.duration}
                  </small>
                </div>
              ))}
            </div>
            <div className="mac-detail">
              <div className="mac-detail-tools">
                <span className="mac-tool">
                  <Copy />
                </span>
                <span className="mac-search">
                  <Search /> Search
                </span>
              </div>
              <h3>{DETAIL.title}</h3>
              <p className="mac-meta">Monday at 6:12 PM · {DETAIL.duration} · 41 words</p>
              <div className="mac-cards">
                <div className="mac-card">
                  <span>Summary</span>
                  <p>Three things to finish before the release goes out.</p>
                </div>
                <div className="mac-card">
                  <span>To Do</span>
                  <ul>
                    {TODOS.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mac-transcript">{DETAIL.preview}</p>
              <div className="mac-keys" aria-label="Keyboard shortcuts">
                <span>
                  <kbd>⌘</kbd>
                  <kbd>R</kbd> Record
                </span>
                <span>
                  <kbd>⇧</kbd>
                  <kbd>⌘</kbd>
                  <kbd>C</kbd> Copy
                </span>
                <span>
                  <kbd>⌘</kbd>
                  <kbd>E</kbd> Export
                </span>
              </div>
            </div>
          </div>

          <div className="mini-phone" aria-hidden>
            <span className="mini-island" />
            <span className="mini-title">Moto</span>
            <span className="mini-row" />
            <span className="mini-row" />
            <span className="mini-row short" />
            <span className="mini-rec" />
          </div>
          <span className="sync-dot" aria-hidden>
            <Cloud />
          </span>
        </div>

        <div className="mac-foot" data-enter>
          <button type="button" className="button-ghost" onClick={send} disabled={busy}>
            <Mic /> Record on iPhone
          </button>
          <p>Drop audio files on the Mac window to transcribe them too.</p>
        </div>
      </div>
    </section>
  );
}
