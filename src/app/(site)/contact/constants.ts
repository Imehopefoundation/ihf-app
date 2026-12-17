// Plain module (NOT "use server"): runtime values and types shared between the
// server actions and the client forms. A `"use server"` file may only export
// async functions — exporting a const array from one turns it into a server
// action reference, which breaks `.map` in the production bundle. Keep shared
// values here instead.

export const CONTACT_TOPICS = [
  "General",
  "Mentee application",
  "Mentor enquiry",
  "Giving",
  "Safeguarding",
  "Partnership",
] as const;

export interface FormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
}
