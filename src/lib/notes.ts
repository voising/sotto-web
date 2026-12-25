export type FolderKey = "moto" | "personal" | "ideas";

export const FOLDERS: { key: FolderKey; name: string; color: string }[] = [
  { key: "moto", name: "Moto", color: "#ff9f0a" },
  { key: "personal", name: "Personal", color: "#30d158" },
  { key: "ideas", name: "Ideas", color: "#bf5af2" },
];

export type DemoNote = {
  id: string;
  title: string;
  preview: string;
  time: string;
  duration: string;
  folder?: FolderKey;
  todos?: number;
  pinned?: boolean;
};

/** The note the hero records, word by word. */
export const HERO_NOTE = {
  title: "Onboarding Idea",
  text: "Idea for the onboarding: show the first habit before asking for an account, and keep the welcome screen under ten seconds.",
  time: "9:41 AM",
  duration: "0:09",
};

export const NOTES: DemoNote[] = [
  {
    id: "widget",
    title: "Widget Feedback",
    preview: "Three people asked for a smaller widget. Try the two-by-two size first and test it on the lock screen.",
    time: "Yesterday",
    duration: "0:21",
    folder: "moto",
    todos: 2,
    pinned: true,
  },
  {
    id: "groceries",
    title: "Grocery List",
    preview: "Oat milk, eggs, sourdough, two lemons, fresh basil and something for dessert on Sunday.",
    time: "Yesterday",
    duration: "0:16",
    folder: "personal",
  },
  {
    id: "release",
    title: "Release Checklist",
    preview: "Before the release, record the new screenshots, update the notes and check the streak migration twice.",
    time: "Mon",
    duration: "0:34",
    folder: "moto",
    todos: 3,
  },
  {
    id: "podcast",
    title: "Podcast Episode",
    preview: "An episode about tiny habits that stick. Interview someone who walked every day for ten years.",
    time: "Mon",
    duration: "0:42",
    folder: "ideas",
  },
  {
    id: "trip",
    title: "Weekend Trip",
    preview: "Book the cabin near the lake before Thursday, and pack the good coffee this time.",
    time: "Sun",
    duration: "0:19",
    folder: "personal",
  },
  {
    id: "pricing",
    title: "Pricing Page",
    preview: "Lead with the free tier. Move the comparison table under the fold and shorten every row.",
    time: "Sat",
    duration: "0:27",
    folder: "moto",
  },
  {
    id: "gift",
    title: "Gift Idea",
    preview: "A handmade photo book from the summer, printed on thick paper. Order it two weeks ahead.",
    time: "Fri",
    duration: "0:13",
    folder: "ideas",
  },
];

export const folderOf = (key?: FolderKey) => FOLDERS.find((f) => f.key === key);
