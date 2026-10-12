"use client";

import Image from "next/image";
import { SOCIAL_LINKS } from "@/data/contact";
import { useSite } from "@/lib/live";
import { asset } from "@/lib/asset";

// Icons shipped with the site, keyed by the API's `platform` value
const PLATFORM_ICONS = {
  instagram: "/images/icon-instagram.svg",
  linkedin: "/images/icon-linkedin.svg",
  youtube: "/images/icon-youtube.svg",
};

// Social profiles from the WordPress footer settings. The API item shape isn't final, so
// the icon is the platform's bundled one (or an `icon` URL if the API adds one); an empty list hides the block. Static defaults if the API is down.
const SocialLinks = ({ className = "" }) => {
  const footer = useSite()?.footer;
  const links = footer
    ? (footer.social ?? []).map((item) => ({
        label: item.label || item.name || item.title || item.platform || "",
        href: item.url || item.href || "#",
        icon:
          item.icon?.url ||
          (typeof item.icon === "string" && item.icon) ||
          asset(PLATFORM_ICONS[item.platform?.toLowerCase()] ?? ""),
      }))
    : SOCIAL_LINKS.map(({ label, href, icon }) => ({
        label,
        href,
        icon: asset(icon),
      }));

  if (!links.length) return null;

  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {links.map(({ label, href, icon }) => (
        <li key={`${label}-${href}`}>
          <a
            href={href}
            aria-label={label}
            className="block transition-transform duration-300 ease-reveal hover:-translate-y-1"
          >
            {icon ? (
              <Image
                src={icon}
                alt=""
                width={54}
                height={54}
                className="h-auto w-10 lg:w-[54px]"
              />
            ) : (
              <span className="underline">{label}</span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
