import Link from "next/link";
import { SITE_NAME } from "@/lib/tools";

const NAV_ITEMS = [
  { href: "/tools", label: "Tools" },
  { href: "/guides", label: "Guides" },
  { href: "/teams", label: "Teams" },
  { href: "/cap-space", label: "Cap Space" },
  { href: "/players", label: "Players" },
  { href: "/schedule", label: "Schedule" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="text-2xl">🏀</span>
          <span className="text-lg">{SITE_NAME}</span>
        </Link>
        <nav className="hidden gap-6 text-sm font-medium text-gray-600 sm:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-court">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <nav
        aria-label="Sections"
        className="flex gap-4 overflow-x-auto border-t border-gray-100 px-4 py-2 text-xs font-semibold text-gray-600 sm:hidden"
      >
        {NAV_ITEMS.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-court">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
