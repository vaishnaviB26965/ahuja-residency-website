"use client";

import { useEffect, useId, useRef } from "react";
import { useTranslations } from "next-intl";
import "./enquiry-ui.css";

export function EnquiryConfirmation({ reference }: { reference?: string }) {
  const t = useTranslations("enquiryUi");
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (reference && !dialog.current?.open) dialog.current?.showModal();
  }, [reference]);
  return (
    <dialog aria-labelledby={titleId} className="enquiry-confirmation" ref={dialog}>
      <h2 id={titleId}>{t("receivedTitle")}</h2>
      <p>{t("receivedDescription")}</p>
      <p>{t("reference")} <strong>{reference}</strong></p>
      <button onClick={() => dialog.current?.close()} type="button">{t("close")}</button>
    </dialog>
  );
}
