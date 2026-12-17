import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Section, Eyebrow, Scripture } from "@/components/site/primitives";
import { SupporterSignup } from "@/components/site/SupporterSignup";
import { SwipeToGive } from "@/components/site/SwipeToGive";
import { paystackGiveUrl } from "@/lib/env";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Give to a young person in Africa as dignity, not charity. Gifts are private by default and never used for public recognition.",
};

const OUTCOMES = [
  { title: "Learn a skill", blurb: "Tools, materials and data to train in AI, fashion design or content production." },
  { title: "Stay in school", blurb: "School support and transport, so learning is never cut short." },
  { title: "Stand firm", blurb: "Quiet welfare support for a family through a hard season." },
];

export default function GivePage() {
  const paystack = paystackGiveUrl();
  const giveHref = paystack ?? "#give-options";

  return (
    <>
      {/* The giving moment: swipe to open the way for a young person. */}
      <Section tone="night">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow onDark>A living gift</Eyebrow>
          <h1 className="mt-3 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-5xl">
            Your gift raises someone who{" "}
            <span className="text-gold">raises others.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-cream/75">
            Give to a young person across Nigeria and Africa — not out of pity,
            but as dignity. Open the way, and what you give they will one day pass
            on to another.
          </p>

          <div className="mx-auto mt-8 max-w-xl text-left">
            <SwipeToGive giveHref={giveHref} />
          </div>

          <ul className="mx-auto mt-10 grid max-w-xl gap-4 text-left sm:grid-cols-3">
            {OUTCOMES.map((o) => (
              <li
                key={o.title}
                className="rounded-[var(--radius)] border border-cream/10 bg-cream/5 p-4"
              >
                <span className="block text-sm font-semibold text-gold-soft">
                  {o.title}
                </span>
                <span className="mt-1 block text-sm text-cream/65">{o.blurb}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Ways to give + the heart behind it. Scroll target for the swipe action. */}
      <Section
        tone="white"
        id="give-options"
        tabIndex={-1}
        className="scroll-mt-24 outline-none"
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Scripture reference="2 Corinthians 9:7 (KJV)">
            Every man according as he purposeth in his heart, so let him give; not
            grudgingly, or of necessity: for God loveth a cheerful giver.
          </Scripture>
          <div className="rounded-[var(--radius-lg)] border border-cream-200 bg-cream-100 p-8">
            {paystack ? (
              <>
                <h2 className="text-lg font-semibold text-forest">
                  Give securely with Paystack
                </h2>
                <p className="mt-3 text-sm text-ink-soft">
                  Your gift is processed securely by Paystack (card, bank
                  transfer or USSD). We never see or store your card details.
                  Gifts are recorded privately and are never used for public
                  recognition.
                </p>
                <a
                  href={paystack}
                  rel="noopener noreferrer"
                  className={`${buttonClasses("give", "md")} mt-6`}
                >
                  Give now &rarr;
                </a>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold text-forest">
                  Online giving is being prepared
                </h2>
                <p className="mt-3 text-sm text-ink-soft">
                  We are setting up secure online giving with private receipts.
                  Until it opens, please contact us and our finance team will
                  share the appropriate ways to give. Gifts are recorded
                  privately and are never used for public recognition.
                </p>
                <Link
                  href="/contact"
                  className={`${buttonClasses("give", "md")} mt-6`}
                >
                  Ask about giving
                </Link>
              </>
            )}
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <div className="mx-auto max-w-xl">
          <SupporterSignup />
        </div>
      </Section>
    </>
  );
}
