import type { Metadata } from "next";
import { EventLocationPage } from "../_components/EventLocationPage";
import { puneLocation } from "../_components/eventLocationData";

export const metadata: Metadata = {
  title: "Pune - Ahuja Residences",
};

export default function PunePage() {
  return <EventLocationPage location={puneLocation} />;
}
