import type { Metadata } from "next";
import Ideas from "./ideas";

export const metadata: Metadata = {
  title: "Ideas — Little Wins",
  description: "Find a little inspiration and turn a small idea into your next task.",
};

export default function IdeasPage() {
  return <Ideas />;
}
