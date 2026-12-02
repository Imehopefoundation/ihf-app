import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { listMySessions } from "@/lib/data/sessions";
import { SessionList } from "@/components/lms/SessionList";
import { PageHeader } from "@/components/lms/PageHeader";
import { SessionForm } from "./SessionForm";
import { deleteSessionAction } from "./actions";

export const metadata: Metadata = { title: "Sessions" };

export default async function MentorSessionsPage() {
  const { user } = await requireRole(["mentor"]);
  const supabase = await createClient();
  const sessions = await listMySessions(supabase, user.id);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        back={{ href: "/app/mentoring", label: "Mentoring" }}
        eyebrow="Mentoring"
        title="Sessions"
        subtitle="Record that a session happened — devotion and Code of Conduct. Your mentees can see the record."
      />

      <div className="mt-6 rounded-[var(--radius-lg)] border border-cream-200 bg-white p-6">
        <SessionForm />
      </div>

      <h2 className="mt-10 text-lg font-semibold text-forest">Recorded sessions</h2>
      <div className="mt-3">
        <SessionList
          sessions={sessions}
          emptyText="No sessions recorded yet. Record your first one above."
          actions={(s) => (
            <form action={deleteSessionAction}>
              <input type="hidden" name="id" value={s.id} />
              <button
                type="submit"
                className="rounded-[var(--radius)] border border-cream-200 px-3 py-1.5 text-sm font-medium text-ink hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-forest"
              >
                Delete
              </button>
            </form>
          )}
        />
      </div>
    </div>
  );
}
