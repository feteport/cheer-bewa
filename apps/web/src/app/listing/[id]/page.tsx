
import Link from "next/link";
import { Suspense } from "react";

const listing = {
  title: "Premium Wireless Router",
  type: "Product",
  price: "ETB 4,500",
  location: "Addis Ababa, Ethiopia",
  seller: "Example Seller",
  category: "Networking",
  condition: "Brand New",
  description:
    "A quality wireless networking product suitable for home and small office use. Contact the seller for more information and availability.",
};

async function ListingContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex h-64 items-center justify-center bg-blue-50 text-7xl">
        📦
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {listing.type}
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
            {listing.condition}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">
          {listing.title}
        </h1>

        <p className="mt-3 text-2xl font-bold text-blue-700">
          {listing.price}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 border-y border-gray-100 py-5 sm:grid-cols-2">
          <div>
            <p className="text-xs text-gray-400">Category</p>
            <p className="mt-1 font-medium">{listing.category}</p>
          </div>

          <div>
            <p className="text-xs text-gray-400">Location</p>
            <p className="mt-1 font-medium">{listing.location}</p>
          </div>
        </div>

        <section className="mt-6">
          <h2 className="text-lg font-bold">Description</h2>
          <p className="mt-2 leading-7 text-gray-600">
            {listing.description}
          </p>
        </section>

        <section className="mt-7 rounded-xl bg-gray-50 p-4">
          <p className="text-xs text-gray-400">Seller</p>
          <h2 className="mt-1 font-semibold">{listing.seller}</h2>
          <p className="mt-1 text-sm text-gray-500">
            CHEER-BEWA Marketplace Member
          </p>
        </section>

        <button
          type="button"
          disabled
          className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white opacity-50"
        >
          Contact Seller — Coming Soon
        </button>

        <p className="mt-4 text-center text-xs text-gray-400">
          Listing ID: {id}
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
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Home
        </Link>

        <Suspense
          fallback={
            <p className="mt-6 text-center text-gray-500">
              Loading listing...
            </p>
          }
        >
          <ListingContent params={params} />
        </Suspense>

        <p className="mt-6 text-center text-xs text-gray-400">
          CHEER-BEWA Listing Details Prototype
        </p>
      </div>
    </main>
  );
}
