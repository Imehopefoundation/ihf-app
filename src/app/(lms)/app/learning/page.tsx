import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { getProfileName } from "@/lib/data/profile";
import { verseOfTheDay } from "@/lib/content/verses";
import { listVideos } from "@/lib/data/videos";
import { listSessions } from "@/lib/data/sessions";
import { listUpcomingEvents } from "@/lib/data/calendar";
import { todayISO, relativeDay, formatTime } from "@/lib/calendar-util";
import { LmsHero } from "@/components/lms/LmsHero";
import { StatStrip, type Stat } from "@/components/lms/StatStrip";
import { NextUpBanner } from "@/components/lms/NextUpBanner";
import { SectionCard } from "@/components/lms/SectionCard";
import type { IconName } from "@/components/lms/icons";

export const metadata: Metadata = { title: "My learning" };

function greet(name: string | null): string {
  // Rough West Africa Time (UTC+1) for a natural time-of-day greeting.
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

export default async function LearningHub() {
  const { user } = await requireRole(["mentee"]);
  const supabase = await createClient();

  const [name, videos, sessions, upcoming] = await Promise.all([
    getProfileName(supabase, user.id),
    listVideos(supabase),
    listSessions(supabase),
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
      label: "Videos to watch",
      sub: videos.length ? "From your mentors" : "None posted yet",
    },
    {
      icon: "sessions",
      value: String(sessions.length),
      label: "Sessions logged",
      sub: sessions.length ? "Devotion & conduct" : "None recorded yet",
    },
  ];

  const sections: Card[] = [
    { href: "/app/learning/videos", label: "Videos", blurb: "Watch videos your mentors have posted.", ready: true, icon: "video", meta: videos.length ? String(videos.length) : undefined },
    { href: "/app/learning/calendar", label: "Calendar", blurb: "When your courses are, and what time.", ready: true, icon: "calendar", meta: upcoming.length ? `${upcoming.length} upcoming` : undefined },
    { href: "/app/learning/sessions", label: "Sessions", blurb: "Your devotion & code-of-conduct records.", ready: true, icon: "sessions", meta: sessions.length ? String(sessions.length) : undefined },
    { href: null, label: "Assessments", blurb: "Take and submit your monthly project.", ready: false, icon: "assessment" },
    { href: null, label: "Impact Journal", blurb: "Write and revisit your reflections.", ready: false, icon: "journal" },
  ];

  const when = nextEvent
    ? [prettyDate(nextEvent.date), formatTime(nextEvent.startTime)].filter(Boolean).join(" · ")
    : undefined;

  return (
    <div className="mx-auto max-w-4xl">
      <LmsHero
        eyebrow="Verse of the day"
        title={greet(name)}
        subtitle="Keep growing, keep rising — one step, one session at a time."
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
            href="/app/learning/calendar"
          />
        </div>
      )}

      <div className="mt-9 flex items-center gap-3">
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">
          Explore your learning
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
