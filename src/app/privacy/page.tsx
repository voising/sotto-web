import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/Prose";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy · Sotto",
  description: "Sotto writes your voice notes on your own devices. Here is exactly what happens to your recordings.",
  alternates: { canonical: "https://voising.github.io/sotto-web/privacy/" },
};

export default function Privacy() {
  return (
    <ProsePage eyebrow="Privacy" title={<>Your notes are <em>yours.</em></>} updated="December 26, 2026">
      <p className="prose-lead">
        {SITE.name} is made by {SITE.company}. We don&rsquo;t collect your recordings, your transcripts or anything
        about how you use the app. We have no servers that could receive them.
      </p>

      <h2>Recording and transcription</h2>
      <p>
        {SITE.name} uses the microphone only while you record. The recording is saved on your device and turned into
        text by a speech model that runs on the device itself. Your audio is never sent anywhere to be transcribed.
      </p>
      <p>
        The first time you open {SITE.name}, it downloads the speech model from Hugging Face, where the model is
        published. The request sends no recordings and no account details. After it, transcription works without a
        connection.
      </p>

      <h2>Titles, summaries and to-dos</h2>
      <p>
        On devices with Apple Intelligence, {SITE.name} can write a title, a summary and a list of action items for
        each note. It uses Apple&rsquo;s on-device model to do this, and you can turn it off in Settings.
      </p>

      <h2>iCloud sync</h2>
      <p>
        If you are signed in to iCloud, your notes, folders and recordings are stored in your private iCloud database,
        so they appear on your other devices. That database belongs to your Apple Account: {SITE.company} cannot read
        it. Apple&rsquo;s privacy policy applies to data in iCloud. To stop syncing, turn off iCloud for{" "}
        {SITE.name} in your device&rsquo;s settings.
      </p>
      <p>
        On iPhone you can also choose to save each note as a text file in iCloud Drive. This is off unless you turn it
        on.
      </p>

      <h2>Purchases</h2>
      <p>
        Apple handles payment for unlimited folders. Sotto checks the purchase on your device through the App Store.
        We don&rsquo;t receive your payment details.
      </p>

      <h2>Sharing</h2>
      <p>
        You can copy notes, export text files or share recordings. With automatic copy enabled, new transcripts go to the system clipboard. Apps and people you share with may keep their own copies.
      </p>
      <p>
        On Mac, choosing a folder for coding assistants writes its finished transcripts, note identifiers and dates to a local file. If you connect another tool to that file, its privacy policy applies. Turn this option off to remove the file.
      </p>

      <h2>No tracking</h2>
      <p>
        {SITE.name} contains no advertising, no analytics and no tracking. It doesn&rsquo;t ask for an account, your
        name or your email address.
      </p>

      <h2>Deleting your data</h2>
      <p>
        Delete a note in {SITE.name} to remove it from your library and devices that sync with iCloud. Delete any exported copies separately.
      </p>

      <h2>Website and support</h2>
      <p>
        GitHub Pages hosts this site and processes requests under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a>. The demo uses sample text and does not access your microphone. If you email us, we use your address and message to answer your request.
      </p>
      <h2>Questions</h2>
      <p>
        See the <Link href="/support">Support page</Link> for how to reach us. If this policy changes, we will update
        this page and the date at the top.
      </p>
    </ProsePage>
  );
}
