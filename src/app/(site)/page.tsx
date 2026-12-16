import Link from "next/link";
import {
  Section,
  Eyebrow,
  SectionTitle,
  Scripture,
} from "@/components/site/primitives";
import { PillarsInteractive } from "@/components/site/PillarsInteractive";
import { HeroHope } from "@/components/site/HeroHope";
import { OurStory } from "@/components/site/OurStory";

const PROGRAMMES = [
  {
    eyebrow: "Our flagship programme",
    title: "Technical Capacity Building",
    body:
      "Faith-rooted masterclasses in AI, Fashion Design and Content Production that build real, future-ready capacity. IHF covers tools, materials, data and transport for active mentees.",
  },
  {
    eyebrow: "Learning anchored in faith",
    title: "Education & Scholarships",
    body:
      "We walk alongside scholarship students with full support, hold them to a shared benchmark, and welcome them into church and spiritual community as they grow in knowledge and character.",
  },
  {
    eyebrow: "Dignity, partnership and stewardship",
    title: "Welfare & Support",
    body:
      "Standing with members through small, practical projects that meet real need with respect — help given as dignity, never charity.",
  },
];

const CYCLE = [
  { n: "01", title: "Get connected", body: "Reach out to IHF so we can understand your story and your hopes." },
  { n: "02", title: "Be mentored", body: "You are paired with the right mentor and walk together in faith, accountability and care." },
  { n: "03", title: "Grow in skill and character", body: "Train in a real skill, keep an Impact Journal and discover your purpose." },
  { n: "04", title: "Serve others", body: "Put your gifts to work in your family, church and community." },
  { n: "05", title: "Raise the next generation", body: "Become a mentor and multiply what you have received.", highlight: true },
];

const INVITATIONS = [
  { title: "Mentees", body: "Grow in faith, skill and purpose.", cta: "Get in touch", href: "/contact" },
  { title: "Mentors", body: "Serve by invitation and multiply your gifts.", cta: "Get in touch", href: "/contact" },
  { title: "Supporters", body: "Give quietly, as an act of stewardship.", cta: "Give", href: "/give" },
  { title: "Partners", body: "Churches, schools and organisations.", cta: "Start a conversation", href: "/contact" },
];

export default function Home() {
  return (
    <>
      {/* Hero — "Raising a generation that raises others" + youth within the map of Africa.
          Photos intentionally omitted until consented portraits arrive (dignified placeholder). */}
      <HeroHope />

      {/* Our Story */}
      <OurStory />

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
              Three connected parts — faith, capacity building and community —
              where spiritual growth and real-world capacity reinforce one
              another, carried within a community that keeps each person
              accountable.
            </p>
          </div>
        </div>
      </Section>

      {/* Programmes preview */}
      <Section tone="cream">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Our programmes</Eyebrow>
            <SectionTitle>Three mission expressions</SectionTitle>
          </div>
          <Link href="/programmes" className="text-sm font-semibold text-forest hover:underline">
            All programmes →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PROGRAMMES.map((p) => (
            <article key={p.title} className="rounded-[var(--radius-lg)] border border-cream-200 bg-white p-6">
              <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-gold">{p.eyebrow}</p>
              <h3 className="mt-2 text-xl font-semibold text-forest">{p.title}</h3>
              <p className="mt-3 text-sm text-ink-soft">{p.body}</p>
            </article>
          ))}
        </div>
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
          they have been checked and approved by our leadership — real,
          aggregated results, never estimates or targets presented as
          achievements, and never any individual&apos;s record.
        </p>
      </Section>

      {/* Invitation */}
      <Section tone="white">
        <Eyebrow>An invitation</Eyebrow>
        <SectionTitle>There is a place for you.</SectionTitle>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INVITATIONS.map((inv) => (
            <div key={inv.title} className="flex flex-col rounded-[var(--radius-lg)] border border-cream-200 p-6">
              <h3 className="font-semibold text-forest">{inv.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink-soft">{inv.body}</p>
              <Link href={inv.href} className="mt-4 text-sm font-semibold text-forest hover:underline">
                {inv.cta} →
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Scripture / reflection */}
      <Section tone="cream" className="text-center">
        <Eyebrow>Scripture and reflection</Eyebrow>
        <div className="mx-auto mt-6 max-w-3xl">
          <Scripture reference="2 Timothy 2:2 (KJV)">
            And the things that thou hast heard of me among many witnesses, the
            same commit thou to faithful men, who shall be able to teach others
            also.
          </Scripture>
        </div>
      </Section>

      {/* Closing band */}
      <Section tone="forest" className="text-center">
        <p className="mx-auto max-w-3xl font-display text-2xl leading-relaxed text-cream sm:text-3xl">
          “Yet at the scent of water it will bud and put forth shoots like a plant.”
        </p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-gold-soft">Job 14:9</p>
      </Section>
    </>
  );
}
