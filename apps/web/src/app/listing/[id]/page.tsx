import PlatformIcon from "@/components/PlatformIcon";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { channelListings } from "@/lib/listings";

async function ListingContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = channelListings.find((item) => item.id === id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
  <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 p-8 text-white sm:p-12">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${listing.color}`}>
        <PlatformIcon platform={listing.platform} size={22} />
        {listing.platform}
      </span>

      <span className="rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950">
        DEMO LISTING
      </span>
    </div>

    <div className="mt-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-white">
      <PlatformIcon platform={listing.platform} size={52} />
    </div>

    <h1 className="mt-5 max-w-2xl text-3xl font-black sm:text-4xl">
      {listing.title}
    </h1>

    <p className="mt-3 text-blue-100">
      {listing.niche} · {listing.location}
    </p>
  </div>

      <div className="p-5 sm:p-8">
        <h2 className="text-lg font-bold">Channel Overview</h2>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Followers</p>
            <p className="mt-2 text-xl font-black">{listing.followers}</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Engagement</p>
            <p className="mt-2 text-xl font-black">{listing.engagement}</p>
          </div>

          <div className="col-span-2 rounded-2xl bg-blue-50 p-4 sm:col-span-1">
            <p className="text-xs text-slate-500">Indicative Price</p>
            <p className="mt-2 text-xl font-black text-blue-700">
              {listing.price}
            </p>
          </div>
        </div>

        <section className="mt-8">
          <h2 className="text-lg font-bold">About This Channel</h2>
          <p className="mt-3 leading-7 text-slate-600">
            {listing.description}
          </p>
        </section>

        <section className="mt-7 rounded-2xl border border-slate-200 p-5">
          <h2 className="font-bold">Listing Information</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">Platform</span>
              <span className="font-semibold">{listing.platform}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">Category</span>
              <span className="font-semibold">{listing.niche}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">Location</span>
              <span className="font-semibold">{listing.location}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500">Seller</span>
              <span className="font-semibold">{listing.seller}</span>
            </div>
          </div>
        </section>

        <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-bold text-amber-950">
            Trust & Safety Notice
          </h2>
          <p className="mt-2 text-sm leading-6 text-amber-900">
            This is a demonstration listing, not a verified offer.
            Ownership, platform rules and applicable laws must be
            reviewed before any channel transfer. Never share
            passwords, OTPs or recovery codes.
          </p>
        </div>

        <button
          type="button"
          disabled
          className="mt-7 w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white opacity-50"
        >
          Contact Seller — Coming Soon
        </button>

        <p className="mt-4 text-center text-xs text-slate-400">
          Listing ID: {listing.id}
        </p>
      </div>
    </div>
  );
}

export default function ListingDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/marketplace"
          className="text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to Marketplace
        </Link>

        <Suspense
          fallback={
            <p className="mt-8 text-center text-slate-500">
              Loading channel details...
            </p>
          }
        >
          <ListingContent params={params} />
        </Suspense>

        <p className="mt-6 text-center text-xs text-slate-400">
          CHEER-BEWA · Discover. Connect. Grow.
        </p>
      </div>
    </main>
  );
}
