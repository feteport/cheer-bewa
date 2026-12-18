import Link from "next/link";

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-5">
      <header className="mb-8">
        <Link href="/" className="font-bold text-blue-700">
          ⭐ CHEER-BEWA
        </Link>
      </header>

      <h1 className="text-2xl font-bold">Search Marketplace</h1>

      <p className="mt-2 text-slate-600">
        Find products and services across Ethiopia.
      </p>

      <form action="/search" className="mt-6 flex gap-2">
        <input
          type="search"
          name="q"
          placeholder="Search products and services..."
          className="min-w-0 flex-1 rounded-xl border bg-white p-3"
        />
        <button className="rounded-xl bg-blue-700 px-5 text-white">
          Search
        </button>
      </form>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <Link href="/search?category=products"
          className="rounded-xl border bg-white p-5">
          🛍️ Products
        </Link>

        <Link href="/search?category=services"
          className="rounded-xl border bg-white p-5">
          🛠️ Services
        </Link>
      </div>

      <Link href="/" className="mt-10 inline-block text-blue-700">
        ← Back to Home
      </Link>
    </main>
  );
}