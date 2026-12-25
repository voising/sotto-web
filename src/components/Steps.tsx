"use client";

import { useEffect, useRef, useState } from "react";
import { onFirstView, reducedMotion, revealSection, useAnimeScope } from "@/components/anime";
import { Check, Copy, Island, Mic, Toggle } from "@/components/icons";

const LINE = "Call the printer about the poster proofs before noon".split(" ");

export function Steps() {
  const ref = useAnimeScope<HTMLElement>((_self, root) => {
    revealSection(root);
  });

  return (
    <section id="how" className="steps" ref={ref} aria-labelledby="how-title">
      <div className="shell">
        <header className="section-head">
          <p className="eyebrow" data-enter>
            How it works
          </p>
          <h2 id="how-title" data-enter>
            One button.
            <br />
            <em>Nothing else.</em>
          </h2>
          <p className="section-lede" data-enter>
            No setup, no account, no menus to learn. Sotto opens ready to listen, and every note ends up as clean text
            you can paste anywhere.
          </p>
        </header>

        <ol className="steps-grid">
          <li className="step" data-enter>
            <div className="step-visual step-press" aria-hidden>
              <span className="press-ring" />
              <span className="press-ring" />
              <span className="press-button">
                <Mic />
              </span>
            </div>
            <span className="step-num">01</span>
            <h3>Press.</h3>
            <p>One big button, and it&rsquo;s recording. From the app, the Lock Screen, Control Center or Siri.</p>
          </li>
          <li className="step" data-enter>
            <div className="step-visual step-talk" aria-hidden>
              <TalkLine />
            </div>
            <span className="step-num">02</span>
            <h3>Talk.</h3>
            <p>Your words appear as you say them. Pause when you need to: the Dynamic Island keeps time.</p>
          </li>
          <li className="step" data-enter>
            <div className="step-visual step-paste" aria-hidden>
              <PasteDemo />
            </div>
            <span className="step-num">03</span>
            <h3>Paste.</h3>
            <p>Copy a note with one tap, or turn on auto-copy and every new transcript is already on your clipboard.</p>
          </li>
        </ol>

        <ul className="anywhere" aria-label="Places to start a recording">
          <li data-enter>
            <Island /> Lock Screen widget
          </li>
          <li data-enter>
            <Toggle /> Control Center
          </li>
          <li data-enter>
            <Mic /> &ldquo;Hey Siri, new Sotto note&rdquo;
          </li>
        </ul>
      </div>
    </section>
  );
}

/** Words arrive one at a time; the newest stay grey until Sotto is sure of them. */
function TalkLine() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [count, setCount] = useState(LINE.length);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let timer = 0;
    const run = () => {
      let n = 0;
      setCount(0);
      timer = window.setInterval(() => {
        n += 1;
        setCount(n);
        if (n >= LINE.length + 6) n = -1;
      }, 260);
    };
    const stop = onFirstView(el, run, 0.6);
    return () => {
      stop();
      window.clearInterval(timer);
    };
  }, []);

  const shown = Math.max(0, Math.min(count, LINE.length));
  const settled = count > LINE.length ? shown : Math.max(0, shown - 2);
  return (
    <p className="talk-line" ref={ref}>
      {LINE.slice(0, settled).join(" ")} <span className="rec-volatile">{LINE.slice(settled, shown).join(" ")}</span>
      <span className="rec-caret" />
    </p>
  );
}

/** Copy, then the text lands in a message being written somewhere else. */
function PasteDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(2);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let timer = 0;
    const run = () => {
      let s = 0;
      setStep(0);
      timer = window.setInterval(() => {
        s = (s + 1) % 4;
        setStep(s);
      }, 1300);
    };
    const stop = onFirstView(el, run, 0.6);
    return () => {
      stop();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="paste" ref={ref} data-step={step}>
      <span className="paste-copy">{step >= 1 ? <Check /> : <Copy />}</span>
      <span className="paste-pill">Copied</span>
      <div className="paste-field">
        <span className="paste-text">Call the printer about the poster proofs before noon.</span>
        <span className="rec-caret" />
      </div>
    </div>
  );
}
