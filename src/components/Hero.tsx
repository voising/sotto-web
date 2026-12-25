"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, createTimeline, splitText, stagger, utils } from "animejs";
import { onFirstView, reducedMotion, seeded, timeouts, useAnimeScope } from "@/components/anime";
import { StoreButton } from "@/components/Chrome";
import { Cloud, Lock, Waveform } from "@/components/icons";
import { NoteRow } from "@/components/NoteBits";
import { HERO_NOTE, NOTES, type DemoNote } from "@/lib/notes";

export function Hero() {
  const ref = useAnimeScope<HTMLElement>((_self, root) => {
    if (reducedMotion()) {
      utils.set(root.querySelectorAll("[data-enter]"), { opacity: 1 });
      return;
    }
    const title = root.querySelector<HTMLElement>(".hero-title");
    if (!title) return;
    /* the lines exist once the fonts are in: slide them up then, and only the first time */
    let played = false;
    splitText(title, { lines: { wrap: "clip" } }).addEffect((split) => {
      if (played || !split.lines.length) return;
      played = true;
      utils.set(title, { opacity: 1 });
      animate(split.lines, { y: ["110%", "0%"], duration: 1150, delay: stagger(110), ease: "out(4)" });
    });
    createTimeline({ defaults: { ease: "out(4)" } })
      .add(".hero-eyebrow", { opacity: [0, 1], y: [-10, 0], duration: 700 }, 80)
      .add(".hero-lede, .hero-actions, .hero-facts > li", { opacity: [0, 1], y: [20, 0], duration: 850, delay: stagger(70) }, 520)
      .add(".hero-stage", { opacity: [0, 1], y: [60, 0], scale: [0.95, 1], duration: 1500 }, 240)
      .add(".hero-hint", { opacity: [0, 1], duration: 700 }, 1300);
  });

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden />
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow eyebrow" data-enter>
            <span className="eyebrow-dot" /> Free voice notes for iPhone and Mac
          </p>
          <h1 id="hero-title" className="hero-title" data-enter>
            Say it once.
            <br />
            It&rsquo;s <em>written.</em>
          </h1>
          <p className="hero-lede" data-enter>
            Tap record and speak. Sotto turns your voice into a searchable note on your device. Copy the text or play back the original whenever you need it.
          </p>
          <div className="hero-actions" data-enter>
            <StoreButton size="lg" />
            <a className="link-arrow" href="#how">
              See how it works
            </a>
          </div>
          <ul className="hero-facts">
            <li data-enter>
              <Lock /> Transcribed on your iPhone
            </li>
            <li data-enter>
              <Waveform /> 14 languages
            </li>
            <li data-enter>
              <Cloud /> In sync with your Mac
            </li>
          </ul>
        </div>
        <div className="hero-stage" data-enter>
          <HeroPhone />
        </div>
      </div>
    </section>
  );
}

type Phase = "idle" | "recording" | "writing" | "saved" | "copied" | "done";

const WORDS = HERO_NOTE.text.split(" ");
const BARS = 30;
const rnd = seeded(11);
const restLevels = Array.from({ length: BARS }, () => 0.12 + rnd() * 0.12);
const MOTO_NOTES = NOTES.filter((n) => n.folder === "moto");
const NEW_NOTE: DemoNote = {
  id: "new",
  title: "",
  preview: HERO_NOTE.text,
  time: HERO_NOTE.time,
  duration: HERO_NOTE.duration,
  folder: "moto",
};
const SCRAMBLE = "abcdefghijklmnopqrstuvwxyz";

function HeroPhone() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [hasNote, setHasNote] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof timeouts> | null>(null);

  const later = useCallback((ms: number, fn: () => void) => {
    timers.current ??= timeouts();
    timers.current.after(ms, fn);
  }, []);

  const start = useCallback(() => {
    timers.current?.clear();
    setHasNote(false);
    setCount(0);
    setSeconds(0);
    setPhase("recording");
  }, []);

  const stop = useCallback(() => {
    setHasNote(true);
    setPhase("writing");
  }, []);

  /* autoplay once, when the phone first comes into view */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (reducedMotion()) {
      const t = window.setTimeout(() => {
        setHasNote(true);
        setCount(WORDS.length);
        setPhase("done");
      }, 0);
      return () => window.clearTimeout(t);
    }
    let cancelled = false;
    const stopWatching = onFirstView(root, () => {
      window.setTimeout(() => {
        if (!cancelled) setPhase((p) => (p === "idle" ? "recording" : p));
      }, 1500);
    });
    return () => {
      cancelled = true;
      stopWatching();
    };
  }, []);

  useEffect(() => () => timers.current?.clear(), []);

  /* recording: words arrive in small bursts, the clock runs, the bars move */
  useEffect(() => {
    if (phase !== "recording") return;
    const root = rootRef.current;
    const bars = root ? Array.from(root.querySelectorAll<HTMLElement>(".rec-bar")) : [];
    let n = 0;
    const words = window.setInterval(() => {
      n += Math.random() < 0.3 ? 2 : 1;
      setCount(Math.min(n, WORDS.length));
      if (n >= WORDS.length) {
        window.clearInterval(words);
        later(900, stop);
      }
    }, 190);
    const clock = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    let t = 0;
    const wave = window.setInterval(() => {
      t += 1;
      bars.forEach((bar, i) => {
        const envelope = 0.55 + 0.45 * Math.sin(t / 3 + i / 4);
        const level = Math.max(0.1, Math.min(1, envelope * (0.35 + Math.random() * 0.75)));
        bar.style.transform = `scaleY(${level})`;
      });
    }, 110);
    return () => {
      window.clearInterval(words);
      window.clearInterval(clock);
      window.clearInterval(wave);
      bars.forEach((bar, i) => (bar.style.transform = `scaleY(${restLevels[i]})`));
    };
  }, [phase, later, stop]);

  /* writing → saved → copied → done */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (phase === "writing") later(1400, () => setPhase("saved"));
    if (phase === "saved") later(1300, () => setPhase("copied"));
    if (phase === "copied") {
      const toast = root.querySelector<HTMLElement>(".phone-toast");
      if (toast && !reducedMotion()) {
        animate(toast, { opacity: [0, 1], y: [-14, 0], scale: [0.9, 1], duration: 520, ease: "outBack(1.6)" });
      }
      later(2200, () => setPhase("done"));
    }
  }, [phase, later]);

  /* the new note drops in at the top of the list */
  useEffect(() => {
    const row = rootRef.current?.querySelector<HTMLElement>(".phone-new");
    if (!hasNote || !row || reducedMotion()) return;
    const anim = animate(row, { opacity: [0, 1], y: [-18, 0], scale: [0.96, 1], duration: 700, ease: "out(4)" });
    return () => {
      anim.revert();
    };
  }, [hasNote]);

  /* the title types itself in, through a short scramble */
  useEffect(() => {
    const el = rootRef.current?.querySelector<HTMLElement>(".phone-new .note-row-title-text");
    if (!el) return;
    if (phase === "writing") {
      el.textContent = "Transcribing…";
      return;
    }
    if (phase !== "saved" || reducedMotion()) {
      if (phase === "done" || phase === "copied" || phase === "saved") el.textContent = HERO_NOTE.title;
      return;
    }
    const target = HERO_NOTE.title;
    const proxy = { v: 0 };
    const anim = animate(proxy, {
      v: target.length,
      duration: 700,
      ease: "linear",
      onUpdate: () => {
        const shown = Math.floor(proxy.v);
        el.textContent =
          target.slice(0, shown) +
          Array.from(target.slice(shown), (c) => (c === " " ? " " : SCRAMBLE[(Math.random() * 26) | 0])).join("");
      },
      onComplete: () => {
        el.textContent = target;
      },
    });
    return () => {
      anim.revert();
    };
  }, [phase, hasNote]);

  const recording = phase === "recording";
  const confirmed = WORDS.slice(0, Math.max(0, count - 3)).join(" ");
  const volatile = WORDS.slice(Math.max(0, count - 3), count).join(" ");
  const clock = `0:${String(seconds).padStart(2, "0")}`;

  return (
    <div className="phone-wrap" ref={rootRef}>
      <div className={`phone ${recording ? "is-recording" : ""}`}>
        <div className="phone-screen">
          <div className="island" aria-hidden>
            <span className="island-dot" />
            <span className="island-time">{clock}</span>
            <span className="island-wave">
              {[0, 1, 2, 3].map((i) => (
                <i key={i} style={{ animationDelay: `${i * 120}ms` }} />
              ))}
            </span>
          </div>
          <div className="status" aria-hidden>
            <span>9:41</span>
            <span className="status-icons">
              <i className="status-signal" />
              <i className="status-battery" />
            </span>
          </div>

          <div className="app-head">
            <span className="app-back">‹ Notes</span>
            <h3>Moto</h3>
          </div>

          <div className="app-list" aria-live="polite">
            {hasNote && (
              <div className="phone-new">
                <NoteRow
                  note={NEW_NOTE}
                  writing={phase === "writing"}
                  copied={phase === "copied" || phase === "done"}
                  showFolder={false}
                />
              </div>
            )}
            {MOTO_NOTES.map((note) => (
              <NoteRow key={note.id} note={note} showFolder={false} />
            ))}
          </div>

          <div className="phone-toast" data-show={phase === "copied"} aria-hidden={phase !== "copied"}>
            Copied to clipboard
          </div>

          <div className="rec-sheet" data-open={recording} aria-hidden={!recording}>
            <span className="rec-clock">{clock}</span>
            <div className="rec-wave">
              {restLevels.map((level, i) => (
                <span key={i} className="rec-bar" style={{ transform: `scaleY(${level})` }} />
              ))}
            </div>
            <p className="rec-text">
              {confirmed} <span className="rec-volatile">{volatile}</span>
              <span className="rec-caret" />
            </p>
          </div>

          <div className="phone-dock">
            <span className="dock-caption">{recording ? "Listening…" : "New notes go to Moto"}</span>
            <button
              type="button"
              className={`rec-button ${recording ? "is-on" : ""}`}
              aria-label={recording ? "Stop recording" : "Record a note"}
              onClick={recording ? stop : start}
            >
              <span />
            </button>
          </div>
        </div>
      </div>
      <p className="hero-hint" data-enter>
        {phase === "done" ? "Tap to replay the demo." : "Tap to try a sample recording."}
      </p>
    </div>
  );
}
