import Link from "next/link";
import { Layers3 } from "lucide-react";

export default function SiteHeader({ active }: { active: "tasks" | "insights" | "ideas" }) {
  return (
    <header className="topbar">
      <Link href="/" className="brand">
        <span className="brand-icon"><Layers3 size={22} /></span>
        little wins<span className="brand-dot">.</span>
      </Link>
      <nav className="page-nav" aria-label="Main navigation">
        <Link href="/" aria-current={active === "tasks" ? "page" : undefined}>Tasks</Link>
        <Link href="/insights" aria-current={active === "insights" ? "page" : undefined}>Insights</Link>
        <Link href="/ideas" aria-current={active === "ideas" ? "page" : undefined}>Ideas</Link>
      </nav>
    </header>
  );
}
