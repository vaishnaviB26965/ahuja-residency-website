import type { Enquiry } from "./enquiry.ts";
import type { DeliveryContext } from "./delivery-plan.ts";
import { staffNotificationRecipients } from "./notification-routing.ts";

/** Offline copy preparation only; runtime guest delivery remains disabled. */
export function guestAcknowledgement(enquiry: Enquiry, context: Pick<DeliveryContext, "reference" | "locale">) {
  const { reference, locale } = context;
  if (!/^[A-Za-z0-9_-]{8,100}$/.test(reference) || !["en", "ja"].includes(locale)) {
    throw new Error("Invalid guest acknowledgement context");
  }
  const japanese = locale === "ja";
  return {
    to: [enquiry.email],
    cc: [],
    replyTo: staffNotificationRecipients(enquiry.kind).to,
    subject: `${japanese ? "お問い合わせありがとうございます" : "Thank You For Your Enquiry"} - Ahuja Residences — ${reference}`,
    text: japanese
      ? `${enquiry.fullName} 様\n\nこのたびはお問い合わせいただき、ありがとうございます。内容を確認のうえ、担当者よりご連絡いたします。\n\n受付番号：${reference}\n\nこのメールはお問い合わせの受付をお知らせするものです。ご予約、空室状況、料金を確定するものではありません。\n\nご質問がございましたら、このメールにご返信ください。\n\nAhuja Residences`
      : `Dear ${enquiry.fullName},\n\nThank you for your enquiry! Our team will review your request and get back to you.\n\nReference: ${reference}\n\nThis email acknowledges receipt only. It does not confirm a booking, availability or pricing.\n\nYou can reply to this email to contact our team.\n\nBest regards,\nAhuja Residences`,
  };
}
