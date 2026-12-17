import Link from "next/link";
import { Section, Eyebrow, SectionTitle } from "@/components/site/primitives";
import { PillarsInteractive } from "@/components/site/PillarsInteractive";
import { HeroHope } from "@/components/site/HeroHope";
import { OurStory } from "@/components/site/OurStory";

const PROGRAMMES = [
  {
    eyebrow: "Our flagship programme",
    title: "Technical Capacity Building",
    href: "/programmes#technical-capacity-building",
    body:
      "Faith-rooted masterclasses in AI, Fashion Design and Content Production that build real, future-ready capacity. IHF covers tools, materials, data and transport for active mentees.",
  },
  {
    eyebrow: "Learning anchored in faith",
    title: "Education & Scholarships",
    href: "/programmes#education",
    body:
      "We walk alongside scholarship students with full support, hold them to a shared benchmark, and welcome them into church and community as they grow.",
  },
  {
    eyebrow: "Dignity, partnership and stewardship",
    title: "Welfare & Support",
    href: "/programmes#welfare-support",
    body:
      "Standing with members through small, practical projects that meet real need, with help given as dignity, never charity.",
  },
];

const CYCLE = [
  { n: "01", title: "Get connected", body: "Reach out to IHF so we can understand your story and your hopes." },
  { n: "02", title: "Be mentored", body: "You are paired with the right mentor and walk together in faith, accountability and care." },
  { n: "03", title: "Grow in skill and character", body: "Train in a real skill, keep an Impact Journal and discover your purpose." },
  { n: "04", title: "Serve others", body: "Put your gifts to work in your family, church and community." },
  { n: "05", title: "Raise the next generation", body: "Become a mentor and multiply what you have received.", highlight: true },
];

export default function Home() {
  return (
    <>
      {/* Hero — "Raising a generation that raises others" + youth in the map of Nigeria */}
      <HeroHope photoSrc="/photos/hero-hope.webp" />

      {/* Our Story */}
      <OurStory photoSrc="/photos/our-story.webp" />

      {/* Our calling */}
      <Section tone="forest">
        <Eyebrow onDark>Our calling</Eyebrow>
        <SectionTitle onDark className="max-w-4xl">
          To awaken the potential and break the chains of mental and financial
          poverty across Africa.
        </SectionTitle>
        <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gold-soft">Mission</h3>
            <p className="mt-2 text-cream/85">
              To raise empowered individuals who in turn raise others, through
              faith-rooted mentorship, skills development, education and welfare
              support.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gold-soft">Approach</h3>
            <p className="mt-2 text-cream/85">
              Three connected parts (faith, capacity building and community),
              carried through personalised teaching. Each member is matched to a
              field, paired with a mentor, and walked with step by step.
            </p>
          </div>
        </div>
      </Section>

      {/* Programmes preview — a list; each row links to its full write-up */}
      <Section tone="cream">
        <Eyebrow>Our programmes</Eyebrow>
        <SectionTitle>Three mission expressions</SectionTitle>
        <ul className="mt-10 border-t border-cream-200">
          {PROGRAMMES.map((p) => (
            <li key={p.title} className="border-b border-cream-200">
              <Link
                href={p.href}
                className="group flex items-center gap-6 py-7 transition-colors hover:bg-white/50"
              >
                <div className="flex-1">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-gold">{p.eyebrow}</p>
                  <h3 className="mt-1 text-xl font-semibold text-forest sm:text-2xl">{p.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm text-ink-soft">{p.body}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-forest/25 text-lg text-forest transition-all group-hover:bg-forest group-hover:text-cream"
                >
                  →
                </span>
                <span className="sr-only">Read about {p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Five pillars — interactive selector (tap a pillar to see its scripture) */}
      <Section tone="white">
        <PillarsInteractive />
      </Section>

      {/* Multiplying cycle */}
      <Section tone="cream">
        <Eyebrow>The multiplying cycle</Eyebrow>
        <SectionTitle>What you receive, you pass on.</SectionTitle>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CYCLE.map((step) => (
            <div
              key={step.n}
              className={
                step.highlight
                  ? "rounded-[var(--radius-lg)] bg-forest p-5 text-cream"
                  : "rounded-[var(--radius-lg)] border border-cream-200 bg-white p-5"
              }
            >
              <span className={step.highlight ? "text-xs font-semibold text-gold-soft" : "text-xs font-semibold text-gold"}>
                {step.n}
              </span>
              <h3 className={step.highlight ? "mt-2 font-semibold text-cream" : "mt-2 font-semibold text-forest"}>
                {step.title}
              </h3>
              <p className={step.highlight ? "mt-2 text-sm text-cream/80" : "mt-2 text-sm text-ink-soft"}>
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Impact teaser */}
      <Section tone="night">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow onDark>Our impact</Eyebrow>
            <SectionTitle onDark>Fruit we can account for.</SectionTitle>
          </div>
          <Link href="/impact" className="text-sm font-semibold text-gold-soft hover:underline">
            See the impact dashboard →
          </Link>
        </div>
        <p className="mt-6 max-w-2xl rounded-[var(--radius-lg)] border border-white/15 p-5 text-cream/80">
          Verified figures are on their way. We only publish impact numbers once
          they have been checked and approved by our leadership. They are real,
          aggregated results, never estimates or targets presented as
          achievements, and never any individual&apos;s record.
        </p>
      </Section>

      {/* Closing band — our primary scripture (Job), referenced subtly */}
      <Section tone="forest" className="text-center">
        <p className="mx-auto max-w-3xl font-display text-2xl leading-relaxed text-cream sm:text-3xl">
          “Yet at the scent of water it will bud and put forth shoots like a plant.”
        </p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-gold-soft">Job 14:9</p>
      </Section>
    </>
  );
}
