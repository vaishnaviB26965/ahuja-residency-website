import type { DeliveryTask } from "./delivery-plan.ts";
import { MICROSOFT_STAGING_SENDER } from "./microsoft-mail.ts";

/** Fixed review destination; real staff routing is retained in the test body. */
export const STAGING_MAIL = {
  sender: "notifications@notify.ahujaresidency.com",
  recipient: "akshaypatel.y@gmail.com",
  subjectPrefix: "[STAGING TEST] Ahuja website enquiry",
  bodyPrefix: "Synthetic staging test. No staff or guest notification has been sent.",
} as const;

export function isStagingStaffMail(task: DeliveryTask, reference: string, provider: "resend" | "mail" = "resend") {
  if (task.provider !== provider || task.id !== "staff-email" ||
    (task.provider !== "mail" && task.provider !== "resend")) return false;
  const mail = task.payload;
  return mail.sender === (provider === "mail" ? MICROSOFT_STAGING_SENDER : STAGING_MAIL.sender) && mail.to.length === 1 &&
    mail.to[0] === STAGING_MAIL.recipient && mail.cc.length === 0 &&
    mail.replyTo.length === 1 && /^[^\s@]+@example\.invalid$/.test(mail.replyTo[0]) &&
    mail.subject === `${STAGING_MAIL.subjectPrefix} — ${reference}` &&
    mail.text.startsWith(`${STAGING_MAIL.bodyPrefix}\n`);
}
