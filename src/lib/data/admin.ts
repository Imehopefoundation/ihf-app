import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export interface RoleCounts {
  members: number; // distinct people with any role
  mentors: number;
  mentees: number;
}

/**
 * Counts for the admin dashboard. Runs under the admin's own RLS context
 * (user_roles has an admin-read policy), so no service_role is needed.
 */
export async function roleCounts(supabase: SupabaseClient): Promise<RoleCounts> {
  const { data, error } = await supabase.from("user_roles").select("user_id, role");
  if (error) throw error;
  const rows = data ?? [];
  const people = new Set<string>();
  let mentors = 0;
  let mentees = 0;
  for (const r of rows) {
    people.add(r.user_id as string);
    if (r.role === "mentor") mentors++;
    if (r.role === "mentee") mentees++;
  }
  return { members: people.size, mentors, mentees };
}
