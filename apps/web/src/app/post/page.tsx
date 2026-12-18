
"use client";

import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";

type ListingForm = {
  platform: string;
  title: string;
  niche: string;
  followers: string;
  engagement: string;
  price: string;
  location: string;
  description: string;
};

const initialForm: ListingForm = {
  platform: "",
  title: "",
  niche: "",
  followers: "",
  engagement: "",
  price: "",
  location: "",
  description: "",
};

export default function PostPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<ListingForm>(initialForm);

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-5">
          <Link href="/" className="text-xl font-black text-blue-700">
            ⭐ CHEER-BEWA
          </Link>

          <Link
            href="/marketplace"
            className="text-sm font-semibold text-slate-600 transition hover:text-blue-700"
          >
            Marketplace →
          </Link>
        </div>
      </header>

      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-4 py-12 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-300">
            CHEER-BEWA MARKETPLACE
          </p>

          <h1 className="mt-3 text-3xl font-black sm:text-4xl">
            Create Your Channel Listing
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-blue-100">
            Showcase your social media channel and connect with
            potential audiences, advertisers and collaborators.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-9">
        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <div>
            <h2 className="text-xl font-bold">
              Channel Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Tell people about the channel you are listing.
            </p>
          </div>

          <div>
            <label
              htmlFor="platform"
              className="mb-2 block text-sm font-semibold"
            >
              Social Media Platform *
            </label>

            <select
              id="platform"
              name="platform"
              required
              value={form.platform}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select platform</option>
              <option value="YouTube">YouTube</option>
              <option value="Telegram">Telegram</option>
              <option value="Facebook">Facebook</option>
              <option value="Instagram">Instagram</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-semibold"
            >
              Channel Name / Listing Title *
            </label>

            <input
              id="title"
              name="title"
              required
              maxLength={100}
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Ethiopian Technology Channel"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="niche"
              className="mb-2 block text-sm font-semibold"
            >
              Category / Niche *
            </label>

            <select
              id="niche"
              name="niche"
              required
              value={form.niche}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select category</option>
              <option value="Technology">Technology</option>
              <option value="Business">Business</option>
              <option value="Education">Education</option>
              <option value="Entertainment">Entertainment</option>
              <option value="News">News</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Sports">Sports</option>
              <option value="Marketing">Marketing</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="followers"
                className="mb-2 block text-sm font-semibold"
              >
                Followers / Subscribers *
              </label>

              <input
                id="followers"
                name="followers"
                type="number"
                min="0"
                step="1"
                required
                value={form.followers}
                onChange={handleChange}
                placeholder="e.g. 25000"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="engagement"
                className="mb-2 block text-sm font-semibold"
              >
                Engagement Rate (%)
              </label>

              <input
                id="engagement"
                name="engagement"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={form.engagement}
                onChange={handleChange}
                placeholder="e.g. 8.5"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="price"
                className="mb-2 block text-sm font-semibold"
              >
                Expected Price (ETB)
              </label>

              <input
                id="price"
                name="price"
                type="number"
                min="0"
                step="1"
                value={form.price}
                onChange={handleChange}
                placeholder="Enter indicative price"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-semibold"
              >
                Location *
              </label>

              <input
                id="location"
                name="location"
                required
                maxLength={100}
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Addis Ababa"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold"
            >
              Channel Description *
            </label>

            <textarea
              id="description"
              name="description"
              required
              rows={5}
              maxLength={2000}
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your audience, content, activity and channel strengths..."
              className={inputClass}
            />

            <p className="mt-1 text-right text-xs text-slate-400">
              {form.description.length}/2000
            </p>
          </div>

          <div>
            <label
              htmlFor="channel-image"
              className="mb-2 block text-sm font-semibold"
            >
              Channel Image
            </label>

            <input
              id="channel-image"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className={inputClass}
              disabled
            />

            <p className="mt-2 text-xs text-slate-500">
              Image upload will be enabled after backend storage is
              implemented.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-bold text-amber-950">
              Trust & Safety Notice
            </h3>

            <p className="mt-2 text-sm leading-6 text-amber-900">
              Provide accurate channel information. Never share passwords,
              OTPs, recovery codes or private access credentials.
              Any ownership transfer must first be reviewed for platform
              policy compliance, applicable legal requirements and security.
            </p>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white transition hover:bg-blue-800"
          >
            Preview Listing
          </button>

          {submitted && (
            <div className="space-y-4">
              <div
                role="status"
                className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-900"
              >
                <strong>Demo Preview Ready.</strong>
                <p>
                  Your information passed basic browser validation.
                  Nothing has been published, saved or uploaded.
                </p>
              </div>

              <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                <div className="flex items-center justify-between bg-gradient-to-r from-slate-950 to-blue-800 p-5 text-white">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
                      CHEER-BEWA MARKETPLACE
                    </p>

                    <h2 className="mt-2 text-xl font-black">
                      Listing Preview
                    </h2>
                  </div>

                  <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-amber-950">
                    DEMO
                  </span>
                </div>

                <div className="space-y-5 p-5 sm:p-7">
                  <div>
                    <p className="text-sm font-semibold text-blue-700">
                      {form.platform} · {form.niche}
                    </p>

                    <h3 className="mt-2 break-words text-2xl font-black text-slate-900">
                      {form.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      📍 {form.location}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">
                        Followers
                      </p>

                      <p className="mt-1 text-xl font-black text-slate-900">
                        {Number(form.followers).toLocaleString()}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs text-slate-500">
                        Engagement
                      </p>

                      <p className="mt-1 text-xl font-black text-slate-900">
                        {form.engagement
                          ? `${form.engagement}%`
                          : "Not provided"}
                      </p>
                    </div>

                    <div className="col-span-2 rounded-2xl bg-blue-50 p-4 sm:col-span-1">
                      <p className="text-xs text-blue-700">
                        Expected Price
                      </p>

                      <p className="mt-1 break-words text-xl font-black text-blue-800">
                        {form.price
                          ? `ETB ${Number(form.price).toLocaleString()}`
                          : "Price not specified"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900">
                      About this Channel
                    </h4>

                    <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                      {form.description}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                    <p className="text-sm font-bold text-amber-950">
                      Trust & Safety
                    </p>

                    <p className="mt-1 text-xs leading-6 text-amber-900">
                      Demo information only. No ownership or account
                      transfer is approved or guaranteed. Platform policy,
                      legal and security reviews are required before any
                      transfer.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          )}
        </form>

        <div className="py-7 text-center">
          <Link
            href="/marketplace"
            className="font-semibold text-blue-700 hover:underline"
          >
            ← Back to Marketplace
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-500">
        © 2026 CHEER-BEWA. Discover. Connect. Grow.
      </footer>
    </main>
  );
}
