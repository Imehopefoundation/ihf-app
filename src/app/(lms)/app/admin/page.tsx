import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { getProfileName } from "@/lib/data/profile";
import { verseOfTheDay } from "@/lib/content/verses";
import { roleCounts } from "@/lib/data/admin";
import { listUpcomingEvents } from "@/lib/data/calendar";
import { todayISO, relativeDay, formatTime } from "@/lib/calendar-util";
import { LmsHero } from "@/components/lms/LmsHero";
import { StatStrip, type Stat } from "@/components/lms/StatStrip";
import { NextUpBanner } from "@/components/lms/NextUpBanner";
import { SectionCard } from "@/components/lms/SectionCard";
import type { IconName } from "@/components/lms/icons";

export const metadata: Metadata = { title: "Admin" };

function greet(name: string | null): string {
  const hour = (new Date().getUTCHours() + 1) % 24;
  const part = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  return name ? `${part}, ${name}` : `${part}, admin`;
}

function prettyDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

interface Card {
  href: string | null;
  label: string;
  blurb: string;
  ready: boolean;
  icon: IconName;
}

const ADMIN_TOOLS: Card[] = [
  { href: null, label: "Members & roles", blurb: "Invite staff, assign and revoke roles.", ready: false, icon: "mentees" },
  { href: null, label: "Applications", blurb: "Review and move applications through their statuses.", ready: false, icon: "journal" },
  { href: null, label: "Assessments (QA)", blurb: "Review assessments before release.", ready: false, icon: "assessment" },
  { href: null, label: "Communications", blurb: "Approve public communication before it goes out.", ready: false, icon: "spark" },
  { href: null, label: "Policies", blurb: "Versioned policy & re-acknowledgements.", ready: false, icon: "journal" },
  { href: null, label: "Audit log", blurb: "Every staff view of a child record.", ready: false, icon: "shield" },
];

const OVERSIGHT: Card[] = [
  { href: "/app/learning", label: "Mentee view", blurb: "Preview the mentee dashboard.", ready: true, icon: "sessions" },
  { href: "/app/mentoring", label: "Mentor view", blurb: "Preview the mentor dashboard.", ready: true, icon: "mentees" },
];

export default async function AdminDashboard() {
  const { user } = await requireRole(["admin"]);
  const supabase = await createClient();

  const [name, counts, upcoming] = await Promise.all([
    getProfileName(supabase, user.id),
    roleCounts(supabase),
    listUpcomingEvents(supabase, todayISO(), 5),
  ]);
  const verse = verseOfTheDay();
  const nextEvent = upcoming[0] ?? null;

  const stats: Stat[] = [
    { icon: "mentees", value: String(counts.members), label: "Members", sub: "People with a role" },
    { icon: "spark", value: String(counts.mentors), label: "Mentors", sub: counts.mentors ? "Pouring in" : "None yet" },
    { icon: "sessions", value: String(counts.mentees), label: "Mentees", sub: counts.mentees ? "On the journey" : "None yet" },
  ];

  const when = nextEvent
    ? [prettyDate(nextEvent.date), formatTime(nextEvent.startTime)].filter(Boolean).join(" · ")
    : undefined;

  return (
    <div className="mx-auto max-w-4xl">
      <LmsHero
        eyebrow="Verse of the day"
        title={greet(name)}
        subtitle="Oversight of the foundation — handled with care and accountability."
        scripture={verse.text}
        reference={verse.reference}
      />

      <div className="mt-5">
        <StatStrip stats={stats} />
      </div>

      {nextEvent && (
        <div className="mt-4">
          <NextUpBanner
            eyebrow="Next on the calendar"
            title={nextEvent.title}
            when={when}
            countdown={relativeDay(nextEvent.date)}
            href="/app/mentoring/calendar"
          />
        </div>
      )}

      <div className="mt-9 flex items-center gap-3">
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">
          Administration
        </h2>
        <span className="h-px flex-1 bg-cream-200" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {ADMIN_TOOLS.map((c) => (
          <SectionCard key={c.label} {...c} />
        ))}
      </div>

      <div className="mt-9 flex items-center gap-3">
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">
          Oversight
        </h2>
        <span className="h-px flex-1 bg-cream-200" />
      </div>
      <p className="mt-2 text-sm text-ink-soft">
        Look into the member-facing areas. These are their dashboards, not yours.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {OVERSIGHT.map((c) => (
          <SectionCard key={c.label} {...c} />
        ))}
      </div>
    </div>
  );
}
