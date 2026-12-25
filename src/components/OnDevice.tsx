"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { onFirstView, reducedMotion, revealSection, useAnimeScope } from "@/components/anime";
import { Cloud, Lock, Plane, Wand } from "@/components/icons";

const TEXT =
  "Notes from the flight: the second chapter needs a stronger opening, and the map should come before the timeline.".split(
    " ",
  );

export function OnDevice() {
  const ref = useAnimeScope<HTMLElement>((_self, root) => {
    revealSection(root);
  });

  return (
    <section id="private" className="private" ref={ref} aria-labelledby="private-title">
      <div className="shell private-grid">
        <div className="private-copy">
          <p className="eyebrow" data-enter>
            Private by design
          </p>
          <h2 id="private-title" data-enter>
            Your words,
            <br />
            <em>on your device.</em>
          </h2>
          <p className="section-lede" data-enter>
            Sotto uses Cohere Transcribe 2.0 Nano on your iPhone or Mac. Your
            recordings are never sent anywhere to be turned into text, so it works on a plane, in a tunnel, or deep in
            the woods.
          </p>
          <dl className="private-facts">
            <div data-enter>
              <dt>
                <Lock /> No account
              </dt>
              <dd>Nothing to sign up for. Sotto has no servers of its own.</dd>
            </div>
            <div data-enter>
              <dt>
                <Plane /> Works offline
              </dt>
              <dd>The speech model downloads once, then every note is written without a connection.</dd>
            </div>
            <div data-enter>
              <dt>
                <Cloud /> Your iCloud only
              </dt>
              <dd>Notes sync through the private database in your own iCloud account. We can&rsquo;t see it.</dd>
            </div>
            <div data-enter>
              <dt>
                <Wand /> Titles on device
              </dt>
              <dd>With Apple Intelligence, each note gets a title, a summary and a to-do list, also on device.</dd>
            </div>
          </dl>
        </div>
        <div className="private-stage" data-enter>
          <OfflineDemo />
        </div>
      </div>
    </section>
  );
}

function OfflineDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [airplane, setAirplane] = useState(true);
  const [count, setCount] = useState(TEXT.length);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let timer = 0;
    const run = () => {
      let n = 0;
      setCount(0);
      timer = window.setInterval(() => {
        n += 1;
        setCount(Math.min(n, TEXT.length));
        if (n > TEXT.length + 10) n = 0;
      }, 210);
    };
    const stop = onFirstView(el, run, 0.5);
    return () => {
      stop();
      window.clearInterval(timer);
    };
  }, []);

  const flip = () => {
    setAirplane((a) => !a);
    const plane = ref.current?.querySelector(".offline-plane");
    if (plane && !reducedMotion()) {
      animate(plane, { x: [-24, 0], y: [10, 0], opacity: [0, 1], duration: 650, ease: "out(4)" });
    }
  };

  const shown = Math.min(count, TEXT.length);
  const settled = shown === TEXT.length ? shown : Math.max(0, shown - 3);

  return (
    <div className="offline" ref={ref} data-airplane={airplane}>
      <div className="offline-card">
        <div className="offline-status" aria-hidden>
          <span>9:41</span>
          <span className="offline-icons">
            <Plane className="offline-plane" />
            <i className="status-signal" />
            <i className="status-wifi" />
            <i className="status-battery" />
          </span>
        </div>
        <div className="offline-head">
          <span className="offline-dot" />
          <span>{airplane ? "Recording in airplane mode" : "Recording"}</span>
          <span className="offline-time">0:{String(Math.floor(shown / 2)).padStart(2, "0")}</span>
        </div>
        <p className="offline-text">
          {TEXT.slice(0, settled).join(" ")} <span className="rec-volatile">{TEXT.slice(settled, shown).join(" ")}</span>
          <span className="rec-caret" />
        </p>
        <div className="offline-meter">
          <span>
            <b>Network</b> {airplane ? "None" : "Not needed"}
          </span>
          <span>
            <b>Speech model</b> On this iPhone
          </span>
        </div>
      </div>
      <button type="button" className="switch-row" role="switch" aria-checked={airplane} onClick={flip}>
        <Plane />
        <span>Airplane mode</span>
        <span className="switch" aria-hidden>
          <span />
        </span>
      </button>
    </div>
  );
}
