import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { listEventsInRange } from "@/lib/data/calendar";
import { monthRange } from "@/lib/calendar-util";
import { Calendar } from "@/components/lms/Calendar";
import { EventList } from "@/components/lms/EventList";
import { PageHeader } from "@/components/lms/PageHeader";

export const metadata: Metadata = { title: "Calendar" };

export default async function MenteeCalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ m?: string }>;
}) {
  await requireRole(["mentee"]);
  const { m } = await searchParams;
  const { year, month, start, end } = monthRange(m);
  const supabase = await createClient();
  const events = await listEventsInRange(supabase, start, end);

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        back={{ href: "/app/learning", label: "My learning" }}
        eyebrow="Learning"
        title="Calendar"
        subtitle="Your classes, assessments and deadlines — see what you have this month."
      />

      <div className="mt-6">
        <Calendar year={year} month={month} events={events} basePath="/app/learning/calendar" />
      </div>

      <h2 className="mt-8 font-display text-lg font-semibold text-forest">This month</h2>
      <div className="mt-3">
        <EventList events={events} emptyText="Nothing scheduled yet this month." />
      </div>
    </div>
  );
}
