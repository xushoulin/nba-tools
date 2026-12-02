import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { TOOLS } from "@/lib/tools";
import { GUIDES } from "@/lib/guides";
import { allPlayerSlugs } from "@/lib/player-profiles";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who builds NBA Tools, how our free 2026-27 NBA calculators and CBA guides work, how the site is funded, and where every dataset comes from.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <LegalPage title="About NBA Tools" updated="December 2026">
      <p>
        NBA Tools is an independent basketball analytics and salary-cap resource built for fans, cap watchers, and
        fantasy managers. Our mission is straightforward: turn complex NBA Collective Bargaining Agreement (CBA) math,
        progressive luxury tax brackets, and box-score analytics into fast, transparent browser tools anyone can use for
        free.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">What we publish</h2>
      <p>
        The site combines {TOOLS.length} interactive calculators and simulators, {GUIDES.length} long-form CBA and
        scoring explainers, 30 team payroll breakdowns, and {allPlayerSlugs().length} player career profiles. Instead of
        hiding rules behind paywalls or forcing visitors to build spreadsheets by hand, every tool links directly to the
        guides and thresholds behind its calculations.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">How it works &amp; funding</h2>
      <p>
        Every calculator runs locally in your browser with no account or signup required, and the numbers you type into
        a tool are not stored on our servers. NBA Tools is kept free to use without subscriptions through display
        advertising (Google AdSense) and aggregate traffic measurement (Google Analytics), as detailed in our{" "}
        <Link href="/privacy" className="text-court hover:underline">
          Privacy Policy
        </Link>
        .
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Who builds and maintains it</h2>
      <p>
        NBA Tools is created and maintained by an independent software developer (GitHub:{" "}
        <a
          href="https://github.com/xushoulin"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          xushoulin
        </a>
        ). The full source code and formula implementations are open for inspection on{" "}
        <a
          href="https://github.com/xushoulin/nba-tools"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          GitHub
        </a>
        , where readers can verify CBA calculations, report bugs, or request new calculators.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Where the data comes from</h2>
      <p>
        League thresholds for 2026-27 — the $164.961M salary cap, $200.428M tax level, $209.015M first apron and
        $221.686M second apron — come from the{" "}
        <a
          href="https://www.nba.com/news/nba-salary-cap-2026-27-season"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          NBA&rsquo;s official salary cap release
        </a>
        , published July 1, 2026. Player and team salary snapshots were retrieved from{" "}
        <a
          href="https://hoopshype.com/salaries/teams/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          HoopsHype&rsquo;s NBA team payrolls
        </a>{" "}
        on November 19, 2026. Player bios, jersey numbers, awards and season-by-season stats come from{" "}
        <a
          href="https://www.espn.com/nba/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-court hover:underline"
        >
          ESPN&rsquo;s public NBA data
        </a>
        . Figures are point-in-time snapshots used for estimation — see our{" "}
        <Link href="/editorial" className="text-court hover:underline">
          editorial standards
        </Link>{" "}
        and{" "}
        <Link href="/disclaimer" className="text-court hover:underline">
          disclaimer
        </Link>
        .
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Independence</h2>
      <p>
        NBA Tools is independently operated and is not endorsed by, affiliated with, or sponsored by the National
        Basketball Association, any of its 30 franchises, ESPN, or HoopsHype. All team names, logos, and trademarks
        belong to their respective owners.
      </p>

      <h2 className="pt-2 text-xl font-bold text-ink">Get in touch</h2>
      <p>
        Have an idea for a tool, spotted a bug, or want to report a data correction? Visit our{" "}
        <Link href="/contact" className="text-court hover:underline">
          contact page
        </Link>
        .
      </p>
    </LegalPage>
  );
}
