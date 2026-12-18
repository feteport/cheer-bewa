export type ChannelListing = {
  id: string;
  platform: string;
  icon: string;
  title: string;
  niche: string;
  followers: string;
  engagement: string;
  price: string;
  location: string;
  color: string;
  description: string;
  seller: string;
  status: "demo";
};

export const channelListings: ChannelListing[] = [
  {
    id: "channel-001",
    platform: "YouTube",
    icon: "▶️",
    title: "Technology & Education Channel",
    niche: "Technology",
    followers: "25.4K",
    engagement: "8.2%",
    price: "ETB 45,000",
    location: "Addis Ababa",
    color: "bg-red-50 text-red-600",
    description: "Demonstration listing for a technology and education YouTube channel.",
    seller: "Demo Seller 01",
    status: "demo",
  },
  {
    id: "channel-002",
    platform: "Telegram",
    icon: "✈️",
    title: "Ethiopian Business Community",
    niche: "Business",
    followers: "18.2K",
    engagement: "12.5%",
    price: "ETB 28,000",
    location: "Ethiopia",
    color: "bg-sky-50 text-sky-600",
    description: "Demonstration listing for an Ethiopian business community.",
    seller: "Demo Seller 02",
    status: "demo",
  },
  {
    id: "channel-003",
    platform: "Instagram",
    icon: "📸",
    title: "Travel & Lifestyle Audience",
    niche: "Lifestyle",
    followers: "32.8K",
    engagement: "6.7%",
    price: "ETB 38,000",
    location: "Ethiopia",
    color: "bg-pink-50 text-pink-600",
    description: "Demonstration listing for a travel and lifestyle Instagram account.",
    seller: "Demo Seller 03",
    status: "demo",
  },
  {
    id: "channel-004",
    platform: "Facebook",
    icon: "📘",
    title: "Digital Marketing Community",
    niche: "Marketing",
    followers: "41.5K",
    engagement: "9.1%",
    price: "ETB 52,000",
    location: "Addis Ababa",
    color: "bg-blue-50 text-blue-600",
    description: "Demonstration listing for a digital marketing Facebook community.",
    seller: "Demo Seller 04",
    status: "demo",
  },
  {
    id: "channel-005",
    platform: "TikTok",
    icon: "♪",
    title: "Ethiopian Short Video Community",
    niche: "Entertainment",
    followers: "22.6K",
    engagement: "10.4%",
    price: "ETB 32,000",
    location: "Ethiopia",
    color: "bg-slate-100 text-slate-900",
    description: "Demonstration listing for an Ethiopian TikTok short-video audience.",
    seller: "Demo Seller 05",
    status: "demo",
  },
];