import {
  siYoutube,
  siTelegram,
  siInstagram,
  siFacebook,
  siTiktok,
} from "simple-icons";

type PlatformIconProps = {
  platform: string;
  size?: number;
  className?: string;
};

const platformIcons = {
  YouTube: siYoutube,
  Telegram: siTelegram,
  Instagram: siInstagram,
  Facebook: siFacebook,
  TikTok: siTiktok,
} as const;

export default function PlatformIcon({
  platform,
  size = 28,
  className = "",
}: PlatformIconProps) {
  const icon = platformIcons[platform as keyof typeof platformIcons];

  if (!icon) return null;

  return (
    <svg
      role="img"
      aria-label={`${platform} logo`}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill={`#${icon.hex}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={icon.path} />
    </svg>
  );
}