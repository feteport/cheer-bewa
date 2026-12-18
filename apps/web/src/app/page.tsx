
import Link from "next/link";

const categories = [
  { icon: "🛍️", title: "Products", desc: "Buy and sell products" },
  { icon: "🛠️", title: "Services", desc: "Find skilled professionals" },
  { icon: "🌐", title: "Digital Businesses", desc: "Explore online businesses" },
  { icon: "📢", title: "Digital Marketing", desc: "Grow your business" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 pb-24 text-slate-900">
      <header className="sticky top-0 z-20 border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link
            href="/"
            className="text-xl font-extrabold tracking-tight text-blue-700"
          >
            ⭐ CHEER-BEWA
          </Link>

          <div className="flex items-center gap-3 text-sm">
            <span>EN | አማ</span>
            <a
              href="#account"
              className="rounded-full bg-blue-700 px-4 py-2 font-semibold text-white"
            >
              Sign in
            </a>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-br from-blue-800 to-blue-600 px-5 py-14 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Ethiopia&apos;s Digital Marketplace
          </p>

          <h1 className="text-3xl font-extrabold sm:text-5xl">
            Discover. Connect. Grow.
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Discover products, services and digital opportunities in one place.
          </p>

          <form
            action="/search"
            className="mx-auto mt-8 flex max-w-xl gap-2 rounded-xl bg-white p-2"
          >
            <input
              type="search"
              name="q"
              placeholder="Search products and services..."
              aria-label="Search products and services"
              className="min-w-0 flex-1 px-3 text-sm text-slate-900 outline-none"
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Explore Categories</h2>
          <span className="text-sm text-blue-700">Explore all</span>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-400"
            >
              <span className="text-3xl">{category.icon}</span>
              <h3 className="mt-3 font-bold">{category.title}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {category.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Featured Products</h2>
          <Link href="/search" className="text-sm text-blue-700">
            View all →
          </Link>
        </div>

        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <span className="text-3xl">🛍️</span>
          <p className="mt-3 font-semibold">Products coming soon</p>
          <p className="mt-1 text-sm text-slate-500">
            Discover products listed by Ethiopian sellers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Featured Services</h2>
          <Link href="/search" className="text-sm text-blue-700">
            View all →
          </Link>
        </div>

        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <span className="text-3xl">🛠️</span>
          <p className="mt-3 font-semibold">Services coming soon</p>
          <p className="mt-1 text-sm text-slate-500">
            Find trusted service providers.
          </p>
        </div>
      </section>

      <footer className="border-t bg-white px-4 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} CHEER-BEWA. Built for Ethiopia.
      </footer>

      <nav
        aria-label="Main navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t bg-white"
      >
        <div className="mx-auto flex max-w-xl justify-around py-3 text-xs font-medium">
          <Link href="/" className="text-blue-700">
            🏠
            <br />
            Home
          </Link>

          <Link href="/search" className="text-slate-600">
            🔎
            <br />
            Search
          </Link>

          <Link href="/post" className="text-slate-600">
            ➕
            <br />
            Post
          </Link>

          <Link href="/messages" className="text-slate-600">
            💬
            <br />
            Messages
          </Link>

          <Link href="/profile" className="text-slate-600">
            👤
            <br />
            Profile
          </Link>
        </div>
      </nav>
    </main>
  );
}
