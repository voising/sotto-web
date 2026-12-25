const items = [
  "Live text",
  "On-device transcription",
  "Folders",
  "iCloud sync",
  "Send to your Mac",
  "Live Activity",
  "Control Center",
  "Siri & Shortcuts",
  "Titles & summaries",
  "Search",
  "2× playback",
  "Undo delete",
];

/** A slow band of what Sotto does, running under the hero. */
export function Ticker() {
  const row = (hidden: boolean) => (
    <ul className="ticker-row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>
          {item}
          <span className="ticker-sep" aria-hidden>
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ticker">
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
