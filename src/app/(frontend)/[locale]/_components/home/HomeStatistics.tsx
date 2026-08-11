import { AnimatedStatistics } from "../AnimatedStatistics";

const homeStatistics = [
  { label: "Rooms", value: 2_500 },
  { label: "Indian Cities", value: 10 },
  { label: "Years of Expertise", value: 40 },
] as const;

export function HomeStatistics() {
  return <AnimatedStatistics statistics={homeStatistics} />;
}
