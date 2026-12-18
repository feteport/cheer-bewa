
import Link from "next/link";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8">
          <Link
            href="/"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            ← Back to Home
          </Link>
          <h1 className="mt-5 text-3xl font-bold">My Profile</h1>
          <p className="mt-2 text-gray-600">
            Manage your CHEER-BEWA account.
          </p>
        </header>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl">
              👤
            </div>
            <div>
              <h2 className="text-xl font-bold">Your Name</h2>
              <p className="text-sm text-gray-500">CHEER-BEWA Member</p>
              <p className="mt-1 text-xs text-gray-400">
                Profile setup coming soon
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="mt-6 w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white opacity-50"
          >
            Edit Profile — Coming Soon
          </button>
        </section>

        <section className="mt-6 space-y-3">
          <h2 className="text-lg font-bold">My Account</h2>

          {[
            { icon: "📦", title: "My Listings", desc: "Manage your products and services" },
            { icon: "❤️", title: "Saved Items", desc: "View your saved listings" },
            { icon: "⚙️", title: "Account Settings", desc: "Manage your account preferences" },
            { icon: "🔒", title: "Sign Out", desc: "Account authentication coming soon" },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4"
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
              <span className="ml-auto text-gray-400">›</span>
            </div>
          ))}
        </section>

        <p className="mt-8 text-center text-xs text-gray-400">
          CHEER-BEWA Profile Prototype · Account features coming soon.
        </p>
      </div>
    </main>
  );
}
