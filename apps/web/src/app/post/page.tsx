import Link from "next/link";

export default function PostPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-5">
      <header className="mb-8">
        <Link href="/" className="font-bold text-blue-700">
          ⭐ CHEER-BEWA
        </Link>
      </header>

      <h1 className="text-2xl font-bold text-slate-900">
        Create a Listing
      </h1>

      <p className="mt-2 text-slate-600">
        Share your products or services with Ethiopia.
      </p>

      <form className="mt-6 space-y-5">
        <div>
          <label className="mb-2 block font-semibold">
            Listing Type
          </label>
          <select
            className="w-full rounded-xl border bg-white p-3"
            defaultValue=""
          >
            <option value="" disabled>
              Select listing type
            </option>
            <option value="product">Product</option>
            <option value="service">Service</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Title
          </label>
          <input
            type="text"
            placeholder="What are you offering?"
            className="w-full rounded-xl border bg-white p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Description
          </label>
          <textarea
            rows={5}
            placeholder="Describe your product or service..."
            className="w-full rounded-xl border bg-white p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Price (ETB)
          </label>
          <input
            type="number"
            min="0"
            placeholder="Enter price"
            className="w-full rounded-xl border bg-white p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Location
          </label>
          <input
            type="text"
            placeholder="City or town"
            className="w-full rounded-xl border bg-white p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Upload Images
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            className="w-full rounded-xl border bg-white p-3"
          />
        </div>

        <button
          type="button"
          disabled
          className="w-full rounded-xl bg-blue-700 p-4 font-semibold text-white opacity-60"
        >
          Publish Listing — Coming Soon
        </button>
      </form>

      <Link href="/" className="mt-8 inline-block text-blue-700">
        ← Back to Home
      </Link>
    </main>
  );
}