import type { CSSProperties } from "react";
import { Bicycle, Bulb, Check, Copy, House, Pin, Tray } from "@/components/icons";
import { folderOf, type DemoNote, type FolderKey } from "@/lib/notes";

export function FolderIcon({ folder, className }: { folder?: FolderKey | "all"; className?: string }) {
  switch (folder) {
    case "moto":
      return <Bicycle className={className} />;
    case "personal":
      return <House className={className} />;
    case "ideas":
      return <Bulb className={className} />;
    default:
      return <Tray className={className} />;
  }
}

/** One row of the notes list, drawn like the app's. */
export function NoteRow({
  note,
  copied = false,
  writing = false,
  showFolder = true,
}: {
  note: DemoNote;
  copied?: boolean;
  writing?: boolean;
  showFolder?: boolean;
}) {
  const folder = folderOf(note.folder);
  return (
    <div className="note-row">
      <div className="note-row-body">
        <span className={`note-row-title ${writing ? "is-writing" : ""}`}>
          {note.pinned && <Pin className="note-pin" />}
          <span className="note-row-title-text">{note.title}</span>
        </span>
        <span className="note-row-preview">{note.preview}</span>
        <span className="note-row-meta">
          {note.time} · {note.duration}
          {showFolder && folder && (
            <span className="note-row-folder" style={{ "--folder": folder.color } as CSSProperties}>
              <FolderIcon folder={folder.key} />
              {folder.name}
            </span>
          )}
          {!!note.todos && <span className="note-row-todos">☐ {note.todos}</span>}
        </span>
      </div>
      <span className={`note-row-copy ${copied ? "is-copied" : ""}`} aria-hidden>
        {copied ? <Check /> : <Copy />}
      </span>
    </div>
  );
}
