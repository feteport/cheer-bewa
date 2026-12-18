
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { channelListings } from "@/lib/listings";
import ChannelListingCard from "@/components/ChannelListingCard";

const listings = channelListings;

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
    const normalizedSearch = search.trim().toLowerCase();

    return listings.filter((listing) => {
      const matchesCategory =
        activeCategory === "All Channels" ||
        listing.platform === activeCategory;

      const searchableText =
        `${listing.title} ${listing.platform} ${listing.niche} ${listing.location}`.toLowerCase();

      const matchesSearch = searchableText.includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-blue-700"
          >
            CHEER-BEWA<span className="text-amber-500">.</span>
          </Link>

          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link href="/" className="text-slate-600 hover:text-blue-700">
              Home
            </Link>

            <Link
              href="/messages"
              className="text-slate-600 hover:text-blue-700"
            >
              Messages
            </Link>

            <Link
              href="/post"
              className="rounded-xl bg-blue-700 px-4 py-2.5 text-white transition hover:bg-blue-800"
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
              aria-label="Search channel listings"
              className="min-h-14 flex-1 rounded-xl border border-white/20 bg-white px-5 text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-amber-400"
            />

            <Link
              href="/post"
              className="flex min-h-14 items-center justify-center rounded-xl bg-amber-400 px-7 font-bold text-slate-950 transition hover:bg-amber-300"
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

        <div
          className="mb-8 flex gap-2 overflow-x-auto pb-2"
          aria-label="Filter channels by platform"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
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

          <span className="text-sm text-slate-500" aria-live="polite">
            {filteredListings.length} results
          </span>
        </div>

        {filteredListings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-semibold">No channels found</p>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All Channels");
              }}
              className="mt-5 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <ChannelListingCard
                key={listing.id}
                platform={listing.platform}
                title={listing.title}
                niche={listing.niche}
                followers={listing.followers}
                engagement={listing.engagement}
                price={listing.price}
                location={listing.location}
                description={listing.description}
                href={`/listing/${listing.id}`}
              />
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
