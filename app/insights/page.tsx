import type { Metadata } from "next";
import Insights from "./insights";

export const metadata: Metadata = {
  title: "Insights — Little Wins",
  description: "See your task progress and find a little momentum across work, personal life, and learning.",
};

export default function InsightsPage() {
  return <Insights />;
}
