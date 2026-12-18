
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const listings = [
  {
    id: "channel-001",
    platform: "YouTube",
    icon: "▶️",
    title: "Technology & Education Channel",
    niche: "Technology",
    followers: "25.4K",
    engagement: "8.2%",
    price: "ETB 45,000",
    location: "Addis Ababa",
    color: "bg-red-50 text-red-600",
  },
  {
    id: "channel-002",
    platform: "Telegram",
    icon: "✈️",
    title: "Ethiopian Business Community",
    niche: "Business",
    followers: "18.2K",
    engagement: "12.5%",
    price: "ETB 28,000",
    location: "Ethiopia",
    color: "bg-sky-50 text-sky-600",
  },
  {
    id: "channel-003",
    platform: "Instagram",
    icon: "📸",
    title: "Travel & Lifestyle Audience",
    niche: "Lifestyle",
    followers: "32.8K",
    engagement: "6.7%",
    price: "ETB 38,000",
    location: "Ethiopia",
    color: "bg-pink-50 text-pink-600",
  },
  {
    id: "channel-004",
    platform: "Facebook",
    icon: "📘",
    title: "Digital Marketing Community",
    niche: "Marketing",
    followers: "41.5K",
    engagement: "9.1%",
    price: "ETB 52,000",
    location: "Addis Ababa",
    color: "bg-blue-50 text-blue-600",
  },
];

const categories = [
  "All Channels",
  "YouTube",
  "Telegram",
  "Facebook",
  "Instagram",
];

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState("All Channels");
  const [search, setSearch] = useState("");

  const filteredListings = useMemo(() => {
    return listings.filter((listing) => {
      const matchesCategory =
        activeCategory === "All Channels" ||
        listing.platform === activeCategory;

      const matchesSearch =
        `${listing.title} ${listing.platform} ${listing.niche}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-black tracking-tight text-blue-700">
            CHEER-BEWA<span className="text-amber-500">.</span>
          </Link>

          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link href="/" className="text-slate-600 hover:text-blue-700">
              Home
            </Link>
            <Link href="/messages" className="text-slate-600 hover:text-blue-700">
              Messages
            </Link>
            <Link
              href="/post"
              className="rounded-xl bg-blue-700 px-4 py-2.5 text-white hover:bg-blue-800"
            >
              + List Channel
            </Link>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-4 py-14 text-white sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            CHEER-BEWA MARKETPLACE
          </p>

          <h1 className="max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            Discover Social Media Channels.
            <span className="text-amber-400"> Connect. Grow.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Explore digital audiences, discover opportunities and connect
            with channel owners across Ethiopia.
          </p>

          <div className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search channels, platforms or categories..."
              className="min-h-14 flex-1 rounded-xl border border-white/20 bg-white px-5 text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-amber-400"
            />
            <Link
              href="/post"
              className="flex min-h-14 items-center justify-center rounded-xl bg-amber-400 px-7 font-bold text-slate-950 hover:bg-amber-300"
            >
              List Your Channel
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm text-blue-100">
            <span>✓ Discover audiences</span>
            <span>✓ Connect with owners</span>
            <span>✓ Explore opportunities</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-7">
          <h2 className="text-2xl font-bold">Explore Channels</h2>
          <p className="mt-2 text-sm text-slate-500">
            Browse channel listings by platform.
          </p>
        </div>

        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-blue-700 text-white shadow"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-blue-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold">Featured Listings</h3>
          <span className="text-sm text-slate-500">
            {filteredListings.length} results
          </span>
        </div>

        {filteredListings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-semibold">No channels found</p>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <article
                key={listing.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between border-b border-slate-100 p-5">
                  <span className={`rounded-xl px-3 py-2 text-sm font-bold ${listing.color}`}>
                    {listing.icon} {listing.platform}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    DEMO LISTING
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="min-h-14 text-lg font-bold">
                    {listing.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {listing.niche} · {listing.location}
                  </p>

                  <div className="my-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs text-slate-500">Followers</p>
                      <p className="mt-1 font-bold">{listing.followers}</p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs text-slate-500">Engagement</p>
                      <p className="mt-1 font-bold">{listing.engagement}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs text-slate-500">Indicative price</p>
                      <p className="text-lg font-black text-blue-700">
                        {listing.price}
                      </p>
                    </div>
                    <Link
                      href={`/listing/${listing.id}`}
                      className="rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <h2 className="font-bold text-amber-950">
            Trust and platform compliance
          </h2>
          <p className="mt-2 text-sm leading-6 text-amber-900">
            These are demonstration listings, not verified offers. Any
            account or channel transfer must first comply with the relevant
            platform rules and applicable laws. Never share passwords,
            OTPs or recovery codes with buyers or sellers.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-7 text-center text-sm text-slate-500">
        © 2026 CHEER-BEWA. Discover. Connect. Grow.
      </footer>
    </main>
  );
}
