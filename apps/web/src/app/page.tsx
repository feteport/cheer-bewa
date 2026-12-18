import Link from "next/link";
import PlatformIcon from "@/components/PlatformIcon";

const platforms = [
  { name: "YouTube", desc: "Video channels" },
  { name: "Telegram", desc: "Communities & channels" },
  { name: "Instagram", desc: "Creator audiences" },
  { name: "Facebook", desc: "Pages & communities" },
  { name: "TikTok", desc: "Short video creators" },
];

const secondaryCategories = [
  { icon: "🛍️", title: "Products", desc: "Discover products" },
  { icon: "🛠️", title: "Services", desc: "Find skilled professionals" },
  { icon: "🌐", title: "Digital Businesses", desc: "Explore online businesses" },
  { icon: "📢", title: "Digital Marketing", desc: "Grow your business" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 pb-24 text-slate-900">
      <header className="sticky top-0 z-20 border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-extrabold tracking-tight text-blue-700">
            ⭐ CHEER-BEWA
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span>EN | አማ</span>
            <Link
              href="/profile"
              className="rounded-full bg-blue-700 px-4 py-2 font-semibold text-white"
            >
              Join
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-br from-slate-950 via-blue-900 to-blue-700 px-5 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Ethiopia&apos;s Social Media Channel Marketplace
          </p>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            Discover Connect Grow
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-blue-100">
Discover <span className="text-blue-300">.</span> Connect <span className="text-blue-300">.</span> Grow <span className="text-blue-300">.</span>          </p>

          <Link
            href="/marketplace"
            className="mt-8 inline-flex w-full max-w-xs items-center justify-center rounded-xl bg-white px-6 py-4 font-bold text-blue-800 shadow-lg transition hover:bg-blue-50"
          >
            Explore Channels →
          </Link>

          <p className="mt-4 text-xs text-blue-200">
            YouTube · Telegram · Instagram · Facebook
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Explore by Platform</h2>
            <p className="mt-1 text-sm text-slate-500">
              Find channels across popular platforms.
            </p>
          </div>
          <Link href="/marketplace" className="text-sm font-semibold text-blue-700">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5">
  {platforms.map((platform) => (
    <Link
      key={platform.name}
      href="/marketplace"
      className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-md"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50">
        <PlatformIcon platform={platform.name} size={32} />
      </div>

      <h3 className="mt-3 font-bold">{platform.name}</h3>
      <p className="mt-1 text-sm text-slate-500">{platform.desc}</p>
    </Link>
  ))}
</div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Featured Channels</h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore channel listing examples.
            </p>
          </div>
          <Link href="/marketplace" className="text-sm font-semibold text-blue-700">
            Explore →
          </Link>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-white p-6 text-center shadow-sm">
          <span className="text-4xl">📊</span>
          <h3 className="mt-3 font-bold">Discover Channel Opportunities</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
            Explore audience size, engagement, platform and channel details.
          </p>
          <Link
            href="/marketplace"
            className="mt-5 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Browse Channels
          </Link>
          <p className="mt-4 text-xs text-amber-700">
            Demo listings only. Not verified offers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="mb-5">
          <h2 className="text-xl font-bold">More to Explore</h2>
          <p className="mt-1 text-sm text-slate-500">
            Additional marketplace categories.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {secondaryCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-slate-200 bg-white p-4"
            >
              <span className="text-2xl">{category.icon}</span>
              <h3 className="mt-2 font-bold">{category.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{category.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="rounded-2xl border border-slate-200 bg-slate-100 p-5">
          <h2 className="font-bold">Trust and Safety Matter</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Listings shown during development are demonstrations, not verified offers.
            Any channel ownership transfer must comply with the relevant platform rules
            and applicable laws. Never share passwords, OTPs or recovery codes.
          </p>
        </div>
      </section>

      <footer className="border-t bg-white px-4 py-6 text-center text-sm text-slate-500">
        © 2026 CHEER-BEWA. Built for Ethiopia.
      </footer>

      <nav
        aria-label="Main navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t bg-white"
      >
        <div className="mx-auto flex max-w-xl justify-around py-3 text-xs font-medium">
          <Link href="/" className="text-blue-700">
            🏠<br />Home
          </Link>
          <Link href="/marketplace" className="text-slate-600">
            🌐<br />Market
          </Link>
          <Link href="/post" className="text-slate-600">
            ➕<br />Post
          </Link>
          <Link href="/messages" className="text-slate-600">
            💬<br />Messages
          </Link>
          <Link href="/profile" className="text-slate-600">
            👤<br />Profile
          </Link>
        </div>
      </nav>
    </main>
  );
}
