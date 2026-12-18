import Link from "next/link";
import PlatformIcon from "./PlatformIcon";

type ChannelListingCardProps = {
  platform: string;
  title: string;
  niche: string;
  followers: string;
  engagement: string;
  price: string;
  location: string;
  description: string;
  href?: string;
};

export default function ChannelListingCard({
  platform,
  title,
  niche,
  followers,
  engagement,
  price,
  location,
  description,
  href,
}: ChannelListingCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between bg-gradient-to-r from-slate-950 to-blue-800 p-5 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
            <PlatformIcon platform={platform} size={30} />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
              CHEER-BEWA MARKETPLACE
            </p>
            <p className="mt-2 text-sm font-bold">
              {platform} · {niche}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-amber-950">
          DEMO
        </span>
      </div>

      <div className="space-y-5 p-5">
        <div>
          <h3 className="break-words text-xl font-black text-slate-900">
            {title}
          </h3>
          <p className="mt-2 text-sm text-slate-500">📍 {location}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Followers</p>
            <p className="mt-1 font-bold text-slate-900">{followers}</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Engagement</p>
            <p className="mt-1 font-bold text-slate-900">{engagement}</p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-500">Indicative Price</p>
          <p className="text-xl font-black text-blue-700">{price}</p>
        </div>

        <div>
          <h4 className="font-bold text-slate-900">About this Channel</h4>
          <p className="mt-2 break-words text-sm leading-6 text-slate-600">
            {description}
          </p>
        </div>

        {href && (
          <Link
            href={href}
            className="block w-full rounded-xl bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800"
          >
            View Details
          </Link>
        )}
      </div>
    </article>
  );
}