import type { Metadata } from "next";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { listVideos } from "@/lib/data/videos";
import { VideoEmbed } from "@/components/lms/VideoEmbed";
import { PageHeader } from "@/components/lms/PageHeader";
import { EmptyState } from "@/components/lms/EmptyState";

export const metadata: Metadata = { title: "Videos" };

export default async function MenteeVideosPage() {
  await requireRole(["mentee"]);
  const supabase = await createClient();
  const videos = await listVideos(supabase);

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        back={{ href: "/app/learning", label: "My learning" }}
        eyebrow="Learning"
        title="Videos"
        subtitle="Watch the videos your mentors have posted."
      />

      {videos.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon="video" title="No videos yet">
            Your mentors haven&apos;t posted any videos yet. Check back soon — they&apos;re coming.
          </EmptyState>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          {videos.map((v) => (
            <div key={v.id}>
              <VideoEmbed provider={v.provider} videoRef={v.ref} title={v.title} />
              <p className="mt-2 font-medium text-ink">{v.title}</p>
              {v.description && <p className="mt-1 text-sm text-ink-soft">{v.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
