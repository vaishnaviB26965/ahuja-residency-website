import type { Metadata } from "next";
import { EventLocationPage } from "../_components/EventLocationPage";
import { newDelhiLocation } from "../_components/eventLocationData";

export const metadata: Metadata = {
  title: "New Delhi - Ahuja Residences",
};

export default function NewDelhiPage() {
  return <EventLocationPage location={newDelhiLocation} />;
}
