import type { DeliveryContext, DeliveryTask } from "./delivery-plan.ts";
import type { Enquiry } from "./enquiry.ts";
import { assertSalesforceLeadDraft } from "./salesforce-mapping.ts";
import { trackerMatchesEnvironment } from "./tracker-destinations.ts";
import { buildTrackerRow } from "./tracker-rows.ts";

/** A valid CRM draft must describe the same enquiry as its saved production row. */
export function isProductionSalesforceTask(task: DeliveryTask, reference: string, plan: DeliveryTask[]) {
  if (task.provider !== "salesforce" || task.id !== "salesforce-lead" || task.payload.reference !== reference) return false;
  const sheets = plan.filter(t => t.provider === "sheets");
  if (sheets.length !== 1 || sheets[0].provider !== "sheets" || !trackerMatchesEnvironment(sheets[0].payload, "production")) return false;
  try {
    assertSalesforceLeadDraft(task.payload);
    const description = String(task.payload.fields.Description);
    const source = JSON.parse(description.slice(description.indexOf("{"))) as {
      enquiry: Enquiry;
      context: Omit<DeliveryContext, "submittedAt" | "noticeAcknowledgedAt"> & { submittedAt: string; noticeAcknowledgedAt: string };
    };
    return source.context.reference === reference && sheets[0].payload.kind === source.enquiry.kind &&
      JSON.stringify(sheets[0].payload.values) === JSON.stringify(buildTrackerRow(source.enquiry, {
        ...source.context, submittedAt: new Date(source.context.submittedAt),
        privacyNoticeVersion: source.context.privacyNoticeVersion || undefined,
        noticeAcknowledgedAt: source.context.noticeAcknowledgedAt ? new Date(source.context.noticeAcknowledgedAt) : undefined,
      }));
  } catch { return false; }
}
