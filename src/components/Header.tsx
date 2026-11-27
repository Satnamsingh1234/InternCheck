"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Check an offer" },
  { href: "/learn", label: "Spot the signs" },
  { href: "/report", label: "Report fraud" },
  { href: "/dashboard", label: "My dashboard" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="site">
      <div className="nav">
        <Link href="/" className="logo"><i />InternCheck</Link>
        <nav aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? "on" : ""} aria-current={pathname === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
