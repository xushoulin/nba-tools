import Link from "next/link";
import NewsRow from "@/components/news/NewsRow";
import { formatDayHeading, dayKeyET, latestNews, NEWS_ITEMS } from "@/lib/news";

/**
 * Three headlines on the homepage. Static, built from the same snapshot as
 * /news, so it costs no request and works with JavaScript disabled.
 */
export default function LatestNews() {
  const items = latestNews(3);
  if (!items.length) return null;

  const day = dayKeyET(items[0].published);

  return (
    <section id="news" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-ink">Around the NBA — latest headlines</h2>
          <p className="mt-2 max-w-2xl text-gray-600">
            Recent headlines from ESPN for {formatDayHeading(day).replace(/, \d{4}$/, "")}, with links to the original reporting and team cap context.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/news"
            className="rounded-xl bg-ink px-5 py-2.5 font-semibold text-white transition hover:bg-gray-800"
          >
            All NBA news →
          </Link>
          <Link href="/feed.xml" className="text-sm font-medium text-court hover:underline">
            RSS feed
          </Link>
        </div>
      </div>

      <ul className="mt-6 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-4">
        {items.map((item) => (
          <NewsRow key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}
