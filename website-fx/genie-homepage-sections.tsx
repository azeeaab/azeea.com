import AwearTeaser from "@/components/sections/awear-teaser";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import zoranPortrait from "@/assets/portrait_zoran_konkoli.asset";
import edwardPortrait from "@/assets/portrait_edward_azaria.asset";

const experiences = [
  { title: "Genie on the web", to: "/genie", description: "Ask anything, meet anyone, see the city live.", status: "Working today" },
  { title: "Genie at home", to: "/genie", description: "Your household's own intelligence. Everything personal stays home.", status: "In development" },
  { title: "Genie on the move", to: "/genie", description: "A mobile work computer, with your companion in 3D.", status: "In development" },
  { title: "Azeea Discovery", to: "/discovery", description: "Your interests light up the city.", status: "Live pilot since September 2026" },
  { title: "Awear", to: "/genie#awear", description: "Firefly, Lynx and Panthera: the family you wear.", status: "Design prototypes built" },
];

const measurements = [
  { value: "36 ms", description: "a full answer from memory" },
  { value: "8.9 mJ", description: "energy per answer from memory" },
  { value: "88% right", description: "against 59% for a large language model alone" },
  { value: "42%", description: "of real answers needed no language model at all" },
];

export function GenieActions({ contact = false }: { contact?: boolean }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button asChild size="lg" className="genie-primary-button">
        <a href="https://azeeagenie.com" target="_blank" rel="noopener noreferrer">Try Genie <ArrowUpRight aria-hidden="true" /></a>
      </Button>
      <Button asChild size="lg" variant="outline" className="border-border bg-background/50">
        <Link to="/investors">For Investors</Link>
      </Button>
      {contact && <Button asChild size="lg" variant="outline"><Link to="/contact">Contact us</Link></Button>}
    </div>
  );
}

export function VisionPortrait({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="vision-portrait flex h-[120px] w-[120px] shrink-0 items-center justify-center overflow-hidden rounded-full">
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}

export default function GenieHomepageSections() {
  return (
    <>
      <section className="genie-section text-center">
        <div className="genie-container max-w-3xl">
          <h2 className="genie-heading">Owned, not rented.</h2>
          <p className="genie-copy mt-6">Genie lives in your home, walks the city with you and keeps what it learns.</p>
          <p className="genie-emphasis mt-6">No ads. No data sold. No mandatory subscription.</p>
        </div>
      </section>

      <section className="genie-section border-y border-border/50">
        <div className="genie-container">
          <h2 className="genie-heading">Measured. Not promised.</h2>
          <p className="genie-copy mt-4">Real numbers, on ordinary hardware, today.</p>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {measurements.map((item) => (
              <article key={item.value} className="genie-card">
                <p className="genie-number">{item.value}</p>
                <p className="mt-5 leading-relaxed text-muted-foreground">— {item.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Measured by Azeea, October–November 2026.</p>
        </div>
      </section>

      <section id="vision" className="genie-section">
        <div className="genie-container">
          <h2 className="genie-heading mb-12">Our vision</h2>
          <div className="space-y-12">
            <figure className="flex flex-col gap-7 md:flex-row md:gap-10">
              <VisionPortrait src={zoranPortrait.url} alt="Zoran Konkoli" />
              <div className="min-w-0">
                <blockquote className="genie-quote">"The next leap in computing will not come from bigger machines. It will come from machines that understand their surroundings and waste nothing. We call it environmentally aware computation."</blockquote>
                <figcaption className="mt-6 leading-relaxed text-muted-foreground">— <span className="text-foreground">Zoran Konkoli</span>, Professor, Chalmers MC2 · Co-founder &amp; Chief R&amp;D Officer</figcaption>
              </div>
            </figure>
            <figure className="flex flex-col gap-7 border-t border-border/50 pt-12 md:flex-row md:gap-10">
              <VisionPortrait src={edwardPortrait.url} alt="Edward Azaria" />
              <div className="min-w-0">
                <h3 className="genie-emphasis mb-4 text-2xl">Presence, not distraction.</h3>
                <blockquote className="genie-quote">"I don't believe in more feeds, more scrolling or more waiting. I believe in a world that responds when you move, understands when you look, and helps when you act. The world's signals are our fuel. Your attention is not."</blockquote>
                <figcaption className="mt-6 text-muted-foreground">— <span className="text-foreground">Edward Azaria</span>, Founder &amp; CEO</figcaption>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section id="products" className="genie-section border-y border-border/50">
        <div className="genie-container">
          <h2 className="genie-heading">One Genie. Everywhere you are.</h2>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item) => (
              <Link key={item.title} to={item.to} className="genie-card genie-card-link flex flex-col items-start">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mb-6 mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
                <span className="genie-status mt-auto">{item.status}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AwearTeaser />

      <section id="use-cases" className="genie-section">
        <div className="genie-container">
          <h2 className="genie-heading">Value replaces ads.</h2>
          <p className="genie-copy mt-6 max-w-3xl">Real activity earns Æons. Æons become visits. Venues pay for results, never for your attention.</p>
          <div className="my-10 grid gap-8 md:grid-cols-2">
            <div className="border-l-2 border-border pl-6"><h3 className="genie-emphasis text-xl">Venues</h3><p className="mt-3 leading-relaxed text-muted-foreground">Claim your place free. Pay only when people walk in.</p></div>
            <div className="border-l-2 border-border pl-6"><h3 className="genie-emphasis text-xl">Destinations</h3><p className="mt-3 leading-relaxed text-muted-foreground">Turn visitors' interests into live, local experiences.</p></div>
          </div>
          <Button asChild size="lg" className="genie-primary-button"><Link to="/contact">Partner with Azeea <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </section>

      <section id="technology" className="genie-section border-y border-border/50">
        <div className="genie-container">
          <h2 className="genie-heading">One DNA. Three layers.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { title: "Genie, with Synesis inside", to: "/genie", description: "Intelligence that remembers, reasons, verifies and evolves.", status: "Live today" },
              { title: "ĀTTĀ Grid", to: "/atta", description: "Every device becomes a contributor to intelligence, not just a consumer.", status: "By design" },
              { title: "ĀTTĀ substrate", to: "/atta", description: "Matter that computes.", status: "In development" },
            ].map((item) => (
              <Link key={item.title} to={item.to} className="genie-card genie-card-link flex flex-col items-start">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mb-6 mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
                <span className="genie-status mt-auto">{item.status}</span>
              </Link>
            ))}
          </div>
          <div className="mt-10 border-l-2 border-border pl-6">
            <p className="genie-emphasis text-2xl font-light leading-relaxed">A whole city's intelligence for a year, on two phone charges.</p>
            <span className="genie-status mt-4">Derived by design</span>
          </div>
        </div>
      </section>

      <section className="genie-section text-center">
        <div className="genie-container">
          <h2 className="genie-heading">Sweden ↔ <span className="genie-emphasis">Rwanda</span></h2>
          <p className="genie-copy mx-auto mt-6 max-w-3xl">Headquartered in Sweden with active programs and partnerships developing in Kigali and across Rwanda.</p>
          <p className="mt-8 leading-loose text-muted-foreground">Gothenburg · Stockholm · Kigali · Mumbai · New York · San Francisco · Zürich · Budapest</p>
          <Link to="/about#global-presence" className="genie-emphasis mt-8 inline-block font-medium hover:opacity-80">Visit our offices →</Link>
        </div>
      </section>

      <section id="contact" className="genie-section border-t border-border/50 text-center">
        <div className="genie-container max-w-4xl">
          <h2 className="genie-heading">Every home a node. Every city a computer.</h2>
          <p className="genie-copy mb-8 mt-6">More intelligence. Less energy.</p>
          <GenieActions contact />
        </div>
      </section>
    </>
  );
}