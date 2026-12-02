import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { getProfileName } from "@/lib/data/profile";
import { verseOfTheDay } from "@/lib/content/verses";
import { listMyVideos } from "@/lib/data/videos";
import { listMySessions } from "@/lib/data/sessions";
import { listUpcomingEvents } from "@/lib/data/calendar";
import { todayISO, relativeDay, formatTime } from "@/lib/calendar-util";
import { LmsHero } from "@/components/lms/LmsHero";
import { StatStrip, type Stat } from "@/components/lms/StatStrip";
import { NextUpBanner } from "@/components/lms/NextUpBanner";
import { SectionCard } from "@/components/lms/SectionCard";
import type { IconName } from "@/components/lms/icons";

export const metadata: Metadata = { title: "Mentoring" };

function greet(name: string | null): string {
  const hour = (new Date().getUTCHours() + 1) % 24;
  const part = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  return name ? `${part}, ${name}` : part;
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
  meta?: string;
}

export default async function MentoringHub() {
  const { user } = await requireRole(["mentor"]);
  const supabase = await createClient();

  const [name, videos, sessions, upcoming] = await Promise.all([
    getProfileName(supabase, user.id),
    listMyVideos(supabase, user.id),
    listMySessions(supabase, user.id),
    listUpcomingEvents(supabase, todayISO(), 5),
  ]);
  const verse = verseOfTheDay();

  const nextEvent = upcoming[0] ?? null;
  const nextClass = upcoming.find((e) => e.type === "class") ?? null;

  const stats: Stat[] = [
    {
      icon: "calendar",
      value: nextClass ? relativeDay(nextClass.date) : "None yet",
      label: "Next class",
      sub: nextClass ? nextClass.title : "Nothing scheduled",
    },
    {
      icon: "video",
      value: String(videos.length),
      label: "Videos posted",
      sub: videos.length ? "For your mentees" : "None posted yet",
    },
    {
      icon: "sessions",
      value: String(sessions.length),
      label: "Sessions recorded",
      sub: sessions.length ? "Devotion & conduct" : "None recorded yet",
    },
  ];

  const sections: Card[] = [
    { href: "/app/mentoring/videos", label: "Videos", blurb: "Post YouTube/Vimeo links for your mentees.", ready: true, icon: "video", meta: videos.length ? String(videos.length) : undefined },
    { href: "/app/mentoring/calendar", label: "Calendar", blurb: "Your course schedule — dates and times.", ready: true, icon: "calendar", meta: upcoming.length ? `${upcoming.length} upcoming` : undefined },
    { href: "/app/mentoring/sessions", label: "Sessions", blurb: "Record devotion, code-of-conduct, attendance.", ready: true, icon: "sessions", meta: sessions.length ? String(sessions.length) : undefined },
    { href: null, label: "My mentees", blurb: "The mentees paired to you (via IHF).", ready: false, icon: "mentees" },
    { href: null, label: "Assessments", blurb: "Design assessments (QA-reviewed) and score work.", ready: false, icon: "assessment" },
  ];

  const when = nextEvent
    ? [prettyDate(nextEvent.date), formatTime(nextEvent.startTime)].filter(Boolean).join(" · ")
    : undefined;

  return (
    <div className="mx-auto max-w-4xl">
      <LmsHero
        eyebrow="Verse of the day"
        title={greet(name)}
        subtitle="Pour into those you lead — faithfully, one life at a time."
        scripture={verse.text}
        reference={verse.reference}
      />

      <div className="mt-5">
        <StatStrip stats={stats} />
      </div>

      {nextEvent && (
        <div className="mt-4">
          <NextUpBanner
            title={nextEvent.title}
            when={when}
            countdown={relativeDay(nextEvent.date)}
            href="/app/mentoring/calendar"
          />
        </div>
      )}

      <div className="mt-9 flex items-center gap-3">
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">
          Your mentoring tools
        </h2>
        <span className="h-px flex-1 bg-cream-200" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {sections.map((s) => (
          <SectionCard key={s.label} {...s} />
        ))}
      </div>
    </div>
  );
}
