import type { Metadata } from "next";
import { Section, Eyebrow, SectionTitle, Lead } from "@/components/site/primitives";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Technical Capacity Building, Education & Scholarships, and Welfare & Support — IHF's three mission expressions.",
};

type Programme = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
};

const PROGRAMMES: Programme[] = [
  {
    id: "technical-capacity-building",
    eyebrow: "Our flagship programme",
    title: "Technical Capacity Building",
    body:
      "Faith-rooted masterclasses that build real, future-ready capacity in a chosen field. For active mentees, IHF covers tools, materials, data and transport so that cost is never the reason a gift goes undeveloped.",
    points: ["AI", "Fashion Design", "Content Production"],
  },
  {
    id: "education",
    eyebrow: "Learning anchored in faith",
    title: "Education & Scholarships",
    body:
      "We walk alongside scholarship students with full support as they grow in knowledge and character. Each student is held to a shared benchmark — remaining below it may mean a scholarship is not continued — and every student is warmly invited into church and spiritual community.",
    points: ["Full support", "A shared benchmark", "Spiritual community"],
  },
  {
    id: "welfare-support",
    eyebrow: "Dignity, partnership and stewardship",
    title: "Welfare & Support",
    body:
      "Standing with members through small, practical projects that meet real need with respect. Help is given as dignity, never charity, and individual circumstances are never named publicly.",
    points: ["Small, practical projects", "Partnership", "Walking alongside"],
  },
];

// How mentoring works — the intentional path every active mentee walks.
// Safeguarding: sessions with a mentor are always supervised, never private.
const HOW_IT_WORKS: { title: string; body: string }[] = [
  {
    title: "Matched to a field",
    body: "A member is matched to the field that best fits their gifts and calling.",
  },
  {
    title: "Paired with a mentor",
    body: "An invited, vetted mentor in that field is paired within the member's age range.",
  },
  {
    title: "Learn in the portal",
    body: "Teaching videos are released regularly in the member's own secure portal.",
  },
  {
    title: "Assessed and encouraged",
    body: "Monthly project-based assessments, reviewed before release, show real growth.",
  },
  {
    title: "Meet, supervised",
    body: "Members then meet their mentor in supervised online sessions — never unsupervised.",
  },
];

/** Mentor block — CLAUDE.md requires photo, name, skill area, short bio. All
 *  placeholder until vetted, consented and staff-published (see OPEN_ITEMS). */
function MentorBlock({ skillArea }: { skillArea: string }) {
  return (
    <div className="mt-6 flex items-center gap-4 rounded-[var(--radius-lg)] border border-cream-200 bg-cream-100/60 p-4">
      <div className="h-16 w-16 shrink-0 rounded-full border border-cream-200 bg-cream-200" aria-hidden="true" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-gold">Mentor · {skillArea}</p>
        <p className="mt-1 text-sm font-medium text-forest">To be introduced</p>
        <p className="text-sm text-ink-soft">
          Mentor profiles appear here only once vetted and published with written consent.
        </p>
      </div>
    </div>
  );
}

export default function ProgrammesPage() {
  return (
    <>
      <Section tone="cream" className="pt-16">
        <Eyebrow>Programmes</Eyebrow>
        <SectionTitle>Three mission expressions</SectionTitle>
        <Lead>
          Every programme serves two age groups, each walked with in the way
          that fits their stage. For 6–11, a parent or guardian takes part on
          the child&apos;s behalf — there is no child login. For 12–16, a parent
          consents and the young person has a limited, supervised account of
          their own. Matching and waitlists are kept separate for each group.
        </Lead>
      </Section>

      {PROGRAMMES.map((p, i) => (
        <Section key={p.id} id={p.id} tone={i % 2 === 0 ? "white" : "cream"}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Eyebrow>{p.eyebrow}</Eyebrow>
              <SectionTitle>{p.title}</SectionTitle>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.points.map((pt) => (
                  <span
                    key={pt}
                    className="rounded-full border border-forest/20 bg-forest/5 px-3 py-1 text-sm font-medium text-forest"
                  >
                    {pt}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-lg text-ink">{p.body}</p>
              <MentorBlock skillArea={p.title} />
            </div>
          </div>
        </Section>
      ))}

      <Section tone="white">
        <Eyebrow>How mentoring works</Eyebrow>
        <SectionTitle>Matched with purpose, walked with in step.</SectionTitle>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HOW_IT_WORKS.map((step, i) => (
            <li
              key={step.title}
              className="rounded-[var(--radius-lg)] border border-cream-200 bg-cream-100/60 p-5"
            >
              <span className="text-xs font-semibold text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-semibold text-forest">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="forest" className="text-center">
        <SectionTitle onDark>Ready to begin?</SectionTitle>
        <Lead onDark className="mx-auto">
          To take part, or to mentor by invitation, speak with our team.
        </Lead>
        <div className="mt-8 flex justify-center gap-3">
          <a href="/contact" className="rounded-[var(--radius)] bg-cream px-6 py-3 text-sm font-medium text-forest hover:bg-white">
            Get in touch
          </a>
        </div>
      </Section>
    </>
  );
}
