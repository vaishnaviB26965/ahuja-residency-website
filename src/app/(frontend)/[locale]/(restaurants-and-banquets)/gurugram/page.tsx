import type { Metadata } from "next";
import { EventLocationPage } from "../_components/EventLocationPage";
import { gurugramLocation } from "../_components/eventLocationData";

export const metadata: Metadata = {
  title: "Restaurants in Manesar & Near Park Place Gurgaon | Ahuja Residences",
  description:
    "Looking for restaurants in Manesar or near Park Place Gurgaon? Enjoy dining experiences at Ahuja Residences, from casual cafes to cuisine.",
};

export default function GurugramPage() {
  return <EventLocationPage location={gurugramLocation} />;
}
