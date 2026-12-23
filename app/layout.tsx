import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Little Wins — Your everyday, organized",
  description: "A simple, browser-only task planner. Make a plan, check things off, and celebrate the little wins.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
