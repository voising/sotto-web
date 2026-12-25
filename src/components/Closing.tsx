"use client";

import { revealSection, useAnimeScope } from "@/components/anime";
import { Mark, StoreButton } from "@/components/Chrome";
import { STORE_URL } from "@/lib/site";

export function Closing() {
  const ref = useAnimeScope<HTMLElement>((_self, root) => {
    revealSection(root, { y: 36, each: 90 });
  });

  return (
    <section className="closing" ref={ref} aria-labelledby="closing-title">
      <div className="closing-glow" aria-hidden />
      <div className="shell closing-inner">
        <div data-enter>
          <Mark size={88} />
        </div>
        <h2 id="closing-title" data-enter>
          Hold the <em>thought.</em>
        </h2>
        <p className="section-lede" data-enter>
          {STORE_URL ? "Sotto is on iPhone and Mac." : "Sotto is coming to iPhone and Mac."} Press the button, say what&rsquo;s on your mind, and get back to your day.
        </p>
        <div data-enter>
          <StoreButton size="lg" />
        </div>
        <p className="closing-req" data-enter>
          Requires iOS 18 or macOS 15. Titles and summaries need a device with Apple Intelligence on iOS 26 or macOS
          26.
        </p>
      </div>
    </section>
  );
}
