import type { Metadata } from "next";
import { ProsePage } from "@/components/Prose";
import { SITE, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support · Sotto",
  description: "Answers to common questions about Sotto: languages, iCloud sync, sending notes to your Mac and more.",
  alternates: { canonical: "https://voising.github.io/sotto-web/support/" },
};

const faq: { q: string; a: React.ReactNode }[] = [
  {
    q: "How much does Sotto cost?",
    a: "Record and transcribe as many notes as you like and keep up to 5 project folders for free. A one-time purchase of €9.99 unlocks unlimited folders for life on iPhone and Mac. Local prices may vary.",
  },
  {
    q: "What happens when I reach 5 folders?",
    a: "You can keep recording, editing and moving notes in every existing folder. Delete a folder to free up a slot. Its notes stay in All Notes.",
  },
  {
    q: "How do I restore unlimited folders?",
    a: "Sign in to the App Store with the Apple Account you used to buy the upgrade. In Sotto, open Settings, choose Unlock Unlimited Folders, then Restore Purchases.",
  },
  {
    q: "Which languages does Sotto understand?",
    a: "Sotto transcribes 14 languages, including English, French, German, Spanish, Italian and Portuguese. It recognizes the language as you speak, so there is nothing to set.",
  },
  {
    q: "Why does Sotto download something the first time?",
    a: "That's the speech model. It runs on your device, so it has to be on your device. It downloads once; after that, notes are written without a connection.",
  },
  {
    q: "My notes don't appear on my Mac.",
    a: "Check that both devices are signed in to the same Apple Account, that iCloud is turned on, and that Sotto is allowed to use iCloud in the iCloud settings. Sotto's Settings show whether iCloud Sync is on.",
  },
  {
    q: "How do I send every note to my laptop?",
    a: "Tap the share button above your notes, or open Settings, and choose Send All Notes, or Send New Notes for the ones you haven't sent yet. Sotto makes one text file: pick your Mac under AirDrop. To send a single folder, open it first.",
  },
  {
    q: "Can I start a recording without opening the app?",
    a: "Yes. Add the Record button to Control Center, put the widget on your Lock Screen or Home Screen, or say “Hey Siri, new Sotto note”. You can also assign the Record Note shortcut to the Action button.",
  },
  {
    q: "Why don't my notes get titles and summaries?",
    a: "Titles, summaries and to-dos use Apple Intelligence. They need a device that supports it, running iOS 26 or macOS 26, with Apple Intelligence turned on. Without it, Sotto titles each note with its first sentence.",
  },
  {
    q: "I deleted a note by mistake.",
    a: "Tap Undo in the message that appears right after you delete. Once it's gone, the note is removed from all your devices.",
  },
];

export default function Support() {
  return (
    <ProsePage eyebrow="Support" title={<>How can we <em>help?</em></>}>
      <p className="prose-lead">Answers to the questions people ask most about {SITE.name}.</p>
      <div className="faq">
        {faq.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
      <h2>Still stuck?</h2>
      {SUPPORT_EMAIL ? (
        <p>
          Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Please leave out private recordings and transcripts. Tell us your device, its system version and
          what you expected to happen.
        </p>
      ) : (
        <p>A support address is on its way. Until then, the answers above cover the most common questions.</p>
      )}
    </ProsePage>
  );
}
