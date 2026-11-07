import type { DeliveryTask } from "./delivery-plan.ts";
import { trackerMatchesEnvironment } from "./tracker-destinations.ts";
import { staffNotificationRecipients } from "./notification-routing.ts";
import { MICROSOFT_STAGING_SENDER } from "./microsoft-mail.ts";
import { staffMailSubject } from "./staff-mail-subject.ts";

/** Validate the saved envelope against its one production source row before claiming. */
export function isProductionStaffMail(task: DeliveryTask, reference: string, plan: DeliveryTask[]) {
  if (task.provider !== "mail" || task.id !== "staff-email") return false;
  const sheets = plan.filter(t => t.provider === "sheets");
  if (sheets.length !== 1 || sheets[0].provider !== "sheets" ||
    !trackerMatchesEnvironment(sheets[0].payload, "production")) return false;
  const row = sheets[0].payload;
  const mail = task.payload;
  const recipients = staffNotificationRecipients(row.kind);
  return row.values[0] === reference && row.values[2] === row.kind &&
    mail.sender === MICROSOFT_STAGING_SENDER &&
    JSON.stringify(mail.to) === JSON.stringify(recipients.to) &&
    JSON.stringify(mail.cc) === JSON.stringify(recipients.cc) &&
    mail.replyTo.length === 1 && mail.replyTo[0] === row.values[11] &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.replyTo[0]) &&
    // Already accepted plans retain their original subject and fingerprint.
    (mail.subject === staffMailSubject(row.kind) || mail.subject === `New website enquiry — ${reference}`) &&
    mail.text.startsWith(`Reference: ${reference}\nSubmitted: ${row.values[1]}\nForm: ${row.kind}\n`);
}
