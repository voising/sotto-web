import { Footer, Nav, PointerLight } from "@/components/Chrome";
import { Closing } from "@/components/Closing";
import { Features } from "@/components/Features";
import { Folders } from "@/components/Folders";
import { Hero } from "@/components/Hero";
import { MacSync } from "@/components/MacSync";
import { OnDevice } from "@/components/OnDevice";
import { Send } from "@/components/Send";
import { Steps } from "@/components/Steps";
import { Ticker } from "@/components/Ticker";

export default function Home() {
  return (
    <div className="site">
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: ".site [data-enter]{opacity:1}" }} />
      </noscript>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <PointerLight />
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Steps />
        <OnDevice />
        <Folders />
        <MacSync />
        <Send />
        <Features />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
