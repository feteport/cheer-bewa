
import Link from "next/link";

const notifications = [
  {
    id: 1,
    icon: "❤️",
    title: "New interest in your listing",
    message: "Someone liked a product you may be interested in.",
    time: "10 minutes ago",
    unread: true,
  },
  {
    id: 2,
    icon: "💬",
    title: "New message",
    message: "You have received a new marketplace message.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    icon: "🏪",
    title: "Marketplace update",
    message: "Discover new products and services on CHEER-BEWA.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 4,
    icon: "🌟",
    title: "Welcome to CHEER-BEWA",
    message: "Thank you for joining our growing community.",
    time: "2 days ago",
    unread: false,
  },
];

export default function NotificationsPage() {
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

          <div className="mt-5 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Notifications</h1>
              <p className="mt-2 text-gray-600">
                Stay updated with your CHEER-BEWA activity.
              </p>
            </div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              2 New
            </span>
          </div>
        </header>

        <section className="space-y-3">
          {notifications.map((notification) => (
            <article
              key={notification.id}
              className={`flex gap-4 rounded-xl border p-4 ${
                notification.unread
                  ? "border-blue-200 bg-blue-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-2xl shadow-sm">
                {notification.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-semibold">{notification.title}</h2>
                  {notification.unread && (
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600" />
                  )}
                </div>

                <p className="mt-1 text-sm text-gray-600">
                  {notification.message}
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  {notification.time}
                </p>
              </div>
            </article>
          ))}
        </section>

        <p className="mt-8 text-center text-xs text-gray-400">
          CHEER-BEWA Notifications Prototype · Live notifications coming soon.
        </p>
      </div>
    </main>
  );
}
