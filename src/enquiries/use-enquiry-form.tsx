"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocale } from "next-intl";
import type { EnquiryKind } from "./enquiry";
import { enquiryFields } from "./client-fields";

const copy = {
  en: {
    sending: "Saving your enquiry…",
    received: "Enquiry received. This is not a confirmed reservation. Reference:",
    failed: "We could not confirm receipt. Please retry with the same details, or use the phone/email contacts above.",
    invalid: "Please check the required fields, then try again.",
    noticeChanged: "The form settings have changed. Reload the page before submitting.",
    changed: "These details differ from the previous attempt. Reload the page before starting a new enquiry.",
  },
  ja: {
    sending: "お問い合わせを保存しています…",
    received: "お問い合わせを受け付けました。予約は確定していません。受付番号：",
    failed: "受付を確認できませんでした。同じ内容で再試行するか、上記の電話・メールでご連絡ください。",
    invalid: "必須項目を確認し、もう一度お試しください。",
    noticeChanged: "フォームの設定が変更されました。ページを再読み込みしてから送信してください。",
    changed: "前回の送信内容と異なります。新しいお問い合わせを始めるにはページを再読み込みしてください。",
  },
};

export function useEnquiryForm(kind: EnquiryKind, version?: "company-housing-v1") {
  const locale = useLocale() === "ja" ? "ja" : "en";
  const text = copy[locale];
  const [configuration, setConfiguration] = useState<{ noticeVersion: string }>();
  const [loading, setLoading] = useState(true);
  const enabled = !!configuration;
  const [state, setState] = useState<"idle" | "sending" | "received" | "failed">("idle");
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState<string>();
  const attempt = useRef<string | undefined>(undefined);
  const inFlight = useRef(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/enquiries/", { cache: "no-store", signal: controller.signal })
      .then((response) => response.ok ? response.json() : undefined)
      .then((data) => {
        if (!controller.signal.aborted && data?.enabled === true && data.syntheticOnly === false &&
          typeof data.noticeVersion === "string" && /^[a-z0-9-]{1,80}$/.test(data.noticeVersion)) {
          setConfiguration({ noticeVersion: data.noticeVersion });
        }
      })
      .catch(() => {})
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configuration || inFlight.current || state === "received") return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fields = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, String(value)]));
    attempt.current ??= crypto.randomUUID();
    inFlight.current = true;
    setState("sending");
    setMessage(text.sending);
    try {
      const response = await fetch("/api/enquiries/", {
        method: "POST", headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current },
        body: JSON.stringify({ enquiry: enquiryFields(kind, fields, version), path: window.location.pathname,
          locale, noticeVersion: configuration.noticeVersion, ...(fields.venueKey ? { venueKey: fields.venueKey } : {}) }),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json();
      if (response.status !== 202 || result.received !== true || !/^enq-[0-9a-f-]{36}$/.test(result.reference)) {
        setState("failed");
        setMessage(result.error === "notice-changed" ? text.noticeChanged : response.status === 422 ? text.invalid : response.status === 409 ? text.changed : text.failed);
        return;
      }
      form.reset();
      setState("received");
      setMessage(`${text.received} ${result.reference}`);
      setReceipt(result.reference);
    } catch {
      // Preserve the idempotency key: an interrupted response can follow a durable save.
      setState("failed"); setMessage(text.failed);
    } finally { inFlight.current = false; }
  }

  return { enabled, loading, disabled: !enabled || state === "sending" || state === "received", onSubmit,
    receipt, feedback: message, busy: loading || state === "sending" };
}

export function EnquiryHoneypot() {
  return <div aria-hidden="true" className="hidden"><label>Website<input autoComplete="off" name="website" tabIndex={-1} /></label></div>;
}
