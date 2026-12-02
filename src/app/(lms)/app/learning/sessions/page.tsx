import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { listSessions } from "@/lib/data/sessions";
import { SessionList } from "@/components/lms/SessionList";
import { PageHeader } from "@/components/lms/PageHeader";
import { EmptyState } from "@/components/lms/EmptyState";

export const metadata: Metadata = { title: "Sessions" };

export default async function MenteeSessionsPage() {
  await requireRole(["mentee"]);
  const supabase = await createClient();
  const sessions = await listSessions(supabase);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        back={{ href: "/app/learning", label: "My learning" }}
        eyebrow="Learning"
        title="Sessions"
        subtitle="A record of your sessions — devotion and Code of Conduct."
      />

      <div className="mt-6">
        {sessions.length === 0 ? (
          <EmptyState icon="sessions" title="No sessions yet">
            When your mentor records a session, it will appear here.
          </EmptyState>
        ) : (
          <SessionList sessions={sessions} />
        )}
      </div>
    </div>
  );
}
