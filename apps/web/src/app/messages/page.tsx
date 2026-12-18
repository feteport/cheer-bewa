
import Link from "next/link";

const conversations = [
  {
    name: "Abebe Trading",
    message: "Is this product available?",
    time: "10:30 AM",
    unread: 2,
    avatar: "🏪",
  },
  {
    name: "Sara Services",
    message: "Thank you for your interest!",
    time: "Yesterday",
    unread: 0,
    avatar: "👩",
  },
  {
    name: "Daniel Tech",
    message: "I can provide the service.",
    time: "Monday",
    unread: 0,
    avatar: "👨",
  },
];

export default function MessagesPage() {
  return (
    <main className="min-h-screen bg-slate-50 pb-10 text-slate-900">
      <header className="border-b bg-white p-5">
        <Link href="/" className="font-bold text-blue-700">
          ⭐ CHEER-BEWA
        </Link>
      </header>

      <section className="mx-auto max-w-2xl p-5">
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="mt-2 text-slate-600">
          Connect with buyers and sellers.
        </p>

        <div className="mt-6 space-y-3">
          {conversations.map((chat) => (
            <article
              key={chat.name}
              className="flex items-center gap-4 rounded-2xl border bg-white p-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-2xl">
                {chat.avatar}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2">
                  <h2 className="font-bold">{chat.name}</h2>
                  <span className="text-xs text-slate-400">
                    {chat.time}
                  </span>
                </div>

                <p className="mt-1 truncate text-sm text-slate-500">
                  {chat.message}
                </p>
              </div>

              {chat.unread > 0 && (
                <span className="rounded-full bg-blue-700 px-2 py-1 text-xs font-bold text-white">
                  {chat.unread}
                </span>
              )}
            </article>
          ))}
        </div>

        <p className="mt-8 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
          Messaging is currently a prototype. Real-time chat will be added
          when the backend is ready.
        </p>

        <Link href="/" className="mt-8 inline-block text-blue-700">
          ← Back to Home
        </Link>
      </section>
    </main>
  );
}
