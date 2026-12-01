import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import InitiativeMedia from "@/components/InitiativeMedia";
import { PeopleGrid, PhotoGrid, PhotoReel, SectionHead, type EditorialPhoto } from "@/components/EventEditorial";
import {
  beautyForum,
  beyondTheRunway,
  bloomDayOne,
  bloomDayTwo,
  businessOfFashion,
  cocktailEvening,
  designersOnTheRise,
  gafw2026,
  gafwAbout,
  gafwSlider,
  graduateShow,
  privateShowcases,
  tradeTent,
  type RunwayDesigner,
} from "@/data/gafw-2026";

const SLUG = "gafw";
const sponsors = ["Scent of Africa", "Lush Hair", "KIKO Milano", "Viva Boutique", "W. Emporium"];
const description =
  "Sustainable by Design: Shaping Africa's Fashion Future. Four days of beauty, emerging talent, industry conversation and runway in Accra, 10–13 November 2026.";

export const metadata: Metadata = {
  title: gafw2026.name,
  description,
  alternates: { canonical: `/events/${SLUG}` },
  openGraph: {
    type: "website",
    url: `/events/${SLUG}`,
    title: gafw2026.name,
    description,
    images: [{ url: gafw2026.hero, alt: "Finale walk at Glitz Africa Fashion Week 2026" }],
  },
  twitter: { card: "summary_large_image", title: gafw2026.name, description, images: [gafw2026.hero] },
};

const days = [
  { id: "day-1", n: "01", date: "Tuesday 10 November", title: "Beauty" },
  { id: "day-2", n: "02", date: "Wednesday 11 November", title: "Emerging Talent" },
  { id: "day-3", n: "03", date: "Thursday 12 November", title: "Main Runway Shows" },
  { id: "day-4", n: "04", date: "Friday 13 November", title: "Industry Conversations & Main Runway Shows" },
];

function DayHeader({ index, light = false }: { index: number; light?: boolean }) {
  const day = days[index];
  return (
    <div className={`mb-12 flex items-end gap-5 border-b pb-6 md:mb-16 md:gap-8 ${light ? "border-paper/20" : "border-ink/15"}`}>
      <span className={`font-display text-7xl leading-none md:text-9xl ${light ? "text-[#d4af37]" : "text-ink/15"}`}>{day.n}</span>
      <div className="pb-1 md:pb-3">
        <p className={`font-nav text-[11px] uppercase tracking-widest2 ${light ? "text-paper/70" : "text-gray-600"}`}>
          Day {index + 1} &middot; {day.date}
        </p>
        <h2 className="mt-2 font-display text-3xl leading-tight sm:text-5xl">{day.title}</h2>
      </div>
    </div>
  );
}

function Prose({ paragraphs, light = false }: { paragraphs: string[]; light?: boolean }) {
  return (
    <div className={`space-y-4 text-base leading-relaxed ${light ? "text-paper/80" : "text-gray-700"}`}>
      {paragraphs.map((p) => <p key={p}>{p}</p>)}
    </div>
  );
}

function Feature({ eyebrow, title, paragraphs, light = false }: { eyebrow: string; title: string; paragraphs: string[]; light?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-5">
        <p className={`mb-3 font-nav text-[11px] uppercase tracking-widest2 ${light ? "text-[#d4af37]" : "text-gray-600"}`}>{eyebrow}</p>
        <h3 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h3>
      </div>
      <div className="md:col-span-7">
        <Prose paragraphs={paragraphs} light={light} />
      </div>
    </div>
  );
}

function Lineup({ title, designers, numbered = false, light = false }: { title: string; designers: RunwayDesigner[]; numbered?: boolean; light?: boolean }) {
  const line = light ? "border-paper/15" : "border-ink/15";
  return (
    <div className="mt-12">
      <p className={`mb-4 font-nav text-[11px] uppercase tracking-widest2 ${light ? "text-paper/70" : "text-gray-600"}`}>{title}</p>
      <ol className={`grid grid-cols-1 border-l border-t sm:grid-cols-2 lg:grid-cols-3 ${line}`}>
        {designers.map((d, i) => (
          <li key={d.name} className={`flex items-baseline gap-4 border-b border-r px-5 py-4 ${line}`}>
            {numbered && <span className={`w-6 shrink-0 font-nav text-[11px] tracking-wide ${light ? "text-paper/50" : "text-gray-500"}`}>{String(i + 1).padStart(2, "0")}</span>}
            <span>
              <span className="block font-display text-xl leading-tight">{d.name}</span>
              {d.collection && <span className={`mt-1 block text-sm italic ${light ? "text-paper/70" : "text-gray-600"}`}>{d.collection}</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Photo grid that renders only once photography has been added to the data file. */
function Photos({ photos, columns }: { photos: EditorialPhoto[]; columns?: 3 | 4 }) {
  if (!photos.length) return null;
  return <div className="mt-12"><PhotoGrid tile="3/4" photos={photos} columns={columns} /></div>;
}

export default function GafwPage() {
  return (
    <div>
      {/* 1. Hero: full width, framed so the models' faces stay in view */}
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <Image unoptimized src={gafw2026.hero} alt="Christie Brown finale walk at Glitz Africa Fashion Week 2026" fill priority sizes="100vw" className="-z-10 object-cover object-[center_42%] opacity-85" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
        <div className="container-editorial flex min-h-[min(76vh,720px)] flex-col justify-end py-14 md:min-h-[min(84vh,820px)] md:py-20">
          <p className="font-nav text-[11px] uppercase tracking-widest2 text-paper/80">
            {gafw2026.dates} &nbsp;|&nbsp; {gafw2026.city}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.98] sm:text-7xl lg:text-8xl">
            Glitz Africa Fashion Week
            <span className="block italic text-[#d4af37]">2026</span>
          </h1>
          <p className="mt-6 max-w-xl font-display text-xl italic text-paper/90 sm:text-2xl">{gafw2026.theme}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#experience" className="inline-flex items-center justify-center rounded-sm bg-paper px-7 py-3 font-nav text-[11px] uppercase tracking-widest2 text-ink transition-colors hover:bg-gray-200">Explore the Week</a>
            <a href="#register-interest" className="inline-flex items-center justify-center rounded-sm border border-paper px-7 py-3 font-nav text-[11px] uppercase tracking-widest2 text-paper transition-colors hover:bg-paper hover:text-ink">Register Interest</a>
          </div>
        </div>
      </section>

      {/* 2. About */}
      <section className="container-editorial py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-3">About GAFW</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">Sustainable by Design</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-gray-700 md:col-span-7">
            {gafwAbout.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Sliding images */}
      <section className="bg-ink py-12 text-paper md:py-16" aria-label="Runway highlights">
        <PhotoReel photos={gafwSlider} label="Runway highlights from GAFW 2026" />
      </section>

      {/* The GAFW 2026 Experience */}
      <section id="experience" className="container-editorial scroll-mt-32 pt-16 md:pt-24">
        <SectionHead eyebrow="Four days in Accra" title="The GAFW 2026 Experience" />
        <nav aria-label="Days" className="grid grid-cols-2 gap-px bg-ink/15 md:grid-cols-4">
          {days.map((d, i) => (
            <a key={d.id} href={`#${d.id}`} className="bg-paper p-5 transition-colors hover:bg-smoke">
              <span className="font-nav text-[10.5px] uppercase tracking-widest2 text-gray-500">Day {i + 1} &middot; {d.date.split(" ").slice(1).join(" ")}</span>
              <span className="mt-2 block font-display text-xl leading-tight">{d.title}</span>
            </a>
          ))}
        </nav>
      </section>

      {/* 3. Day 1: Beauty Forum */}
      <section id="day-1" className="container-editorial scroll-mt-32 py-16 md:py-24">
        <DayHeader index={0} />
        <Feature eyebrow="Day 1" title="The Beauty Forum" paragraphs={beautyForum.paragraphs} />
        {/* Separate landscape and portrait grids so every frame shows uncropped. */}
        <div className="mt-12 space-y-3 sm:space-y-4">
          <PhotoGrid zoom={false} photos={beautyForum.landscape} />
          <PhotoGrid zoom={false} photos={beautyForum.portrait} />
        </div>
      </section>

      {/* 4–5. Day 2: Designers on the Rise, Designers' Cocktail Evening */}
      <section id="day-2" className="hairline scroll-mt-32 bg-smoke">
        <div className="container-editorial py-16 md:py-24">
          <DayHeader index={1} />
          <Feature
            eyebrow="Emerging talent"
            title="Designers on the Rise"
            paragraphs={designersOnTheRise.paragraphs}
          />
          <Lineup title="Featured designers" designers={designersOnTheRise.designers.map((name) => ({ name }))} numbered />
          <div className="mt-12 space-y-3 sm:space-y-4">
            <PhotoGrid zoom={false} photos={designersOnTheRise.portrait} />
            <PhotoGrid tile="3/4" photos={designersOnTheRise.standard} />
          </div>

          <div className="mt-20 border-t border-ink/15 pt-16 md:mt-24 md:pt-20">
            <Feature eyebrow="Networking & celebration" title="Designers' Cocktail Evening" paragraphs={cocktailEvening.paragraphs} />
            <div className="mt-12 space-y-3 sm:space-y-4">
              <PhotoGrid zoom={false} photos={cocktailEvening.landscape} />
              <PhotoGrid zoom={false} photos={cocktailEvening.portrait} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Day 3: Fashion in Bloom, Day One + Trade Tent */}
      <section id="day-3" className="container-editorial scroll-mt-32 py-16 md:py-24">
        <DayHeader index={2} />
        <Feature eyebrow="Main runway" title="Fashion in Bloom | Day One" paragraphs={bloomDayOne.paragraphs} />
        <Lineup title="Designers who showcased" designers={bloomDayOne.designers} />
        <Photos photos={bloomDayOne.photos} />
        <p className="mx-auto mt-12 max-w-3xl text-center font-display text-2xl leading-snug sm:text-3xl">{bloomDayOne.closing}</p>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-ink/15 pt-16 md:mt-24 md:grid-cols-12 md:gap-12 md:pt-20">
          <div className="md:col-span-4">
            <p className="eyebrow mb-3">ATAFO &amp; Christie Brown</p>
            <h3 className="font-display text-4xl leading-tight">Private Showcases</h3>
            <p className="mt-5 text-base leading-relaxed text-gray-700">{privateShowcases.text}</p>
          </div>
          <div className="md:col-span-8">
            <PhotoGrid tile="3/4" photos={privateShowcases.photos} columns={4} />
          </div>
        </div>

        <div className="mt-20 border-t border-ink/15 pt-16 md:mt-24 md:pt-20">
          <Feature eyebrow="Alongside the runway" title="Trade Tent" paragraphs={tradeTent.paragraphs} />
          <Photos photos={tradeTent.photos} />
        </div>
      </section>

      {/* 7–8. Day 4: Business of Fashion, Graduate Show */}
      <section id="day-4" className="scroll-mt-32 bg-ink text-paper">
        <div className="container-editorial py-16 md:py-24">
          <DayHeader index={3} light />
          <Feature
            light
            eyebrow={`Theme: ${businessOfFashion.theme}`}
            title="Business of Fashion Conversation"
            paragraphs={businessOfFashion.paragraphs}
          />
          <div className="mt-12">
            <p className="mb-4 font-nav text-[11px] uppercase tracking-widest2 text-paper/70">Moderator &amp; speakers</p>
            <PeopleGrid light people={[businessOfFashion.moderator, ...businessOfFashion.speakers]} />
          </div>
          <div className="mt-12"><PhotoGrid tile="3/4" photos={businessOfFashion.photos} /></div>
          <p className="mx-auto mt-12 max-w-3xl text-center font-display text-2xl leading-snug sm:text-3xl">{businessOfFashion.closing}</p>
        </div>
      </section>

      <section className="hairline bg-smoke">
        <div className="container-editorial py-16 md:py-24">
          <Feature eyebrow="Day 4 · The next generation" title="Graduate Show" paragraphs={graduateShow.paragraphs} />
          <Photos photos={graduateShow.photos} />
        </div>
      </section>

      {/* 9–10. Fashion in Bloom, Day Two + Trade Tent */}
      <section className="container-editorial py-16 md:py-24">
        <Feature eyebrow="Day 4 · Main runway" title="Fashion in Bloom | Day Two" paragraphs={bloomDayTwo.paragraphs} />
        <Lineup title="Designers who showcased" designers={bloomDayTwo.designers} numbered />
        <Photos photos={bloomDayTwo.photos} />
        <p className="mx-auto mt-12 max-w-3xl text-center font-display text-2xl leading-snug sm:text-3xl">{bloomDayTwo.closing}</p>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-gray-600">{bloomDayTwo.tradeTent}</p>
      </section>

      {/* 11. Closing feature */}
      <section id="closing" className="bg-ink text-paper">
        <div className="container-editorial grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-12 md:gap-12 md:py-20">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-md bg-gray-800 md:col-span-5 md:max-w-none">
            <Image unoptimized src={gafw2026.closing} alt="Hertunba finale walk at Glitz Africa Fashion Week 2026" fill sizes="(max-width: 768px) 100vw, 42vw" className="object-cover" />
          </div>
          <div className="md:col-span-7">
            <p className="font-nav text-[11px] uppercase tracking-widest2 text-[#d4af37]">A platform beyond the runway</p>
            <p className="mt-6 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">{beyondTheRunway.statement}</p>
          </div>
        </div>
      </section>

      <section className="container-editorial py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-3">Closing</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">A Platform Beyond the Runway</h2>
          </div>
          <div className="md:col-span-7"><Prose paragraphs={beyondTheRunway.paragraphs} /></div>
        </div>
        <div className="mt-12"><PhotoGrid tile="3/4" photos={beyondTheRunway.photos} /></div>
      </section>

      {/* Register interest */}
      <section id="register-interest" className="hairline scroll-mt-40 bg-smoke">
        <div className="container-editorial max-w-2xl py-16">
          <p className="eyebrow mb-3">The next edition</p>
          <h2 className="mb-8 font-display text-3xl">Register your interest</h2>
          <EnquiryForm kind="event" event={{ slug: SLUG, name: "Glitz Africa Fashion Week" }} />
        </div>
      </section>

      <section className="hairline">
        <div className="container-editorial py-14 md:py-16">
          <p className="eyebrow mb-8 text-center">2026 Partners</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {sponsors.map((s) => (
              <span key={s} className="font-display text-xl text-gray-400 sm:text-2xl">{s}</span>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/partners" className="btn-outline">Download Partnership Brief</Link>
          </div>
        </div>
      </section>
      <InitiativeMedia slug={SLUG} />
    </div>
  );
}
