"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Used when the WordPress menu is unavailable
const FALLBACK_LINKS = [
  { title: "Work", url: "/work" },
  { title: "About", url: "/about" },
  { title: "Contact", url: "/contact" },
];

const SWAT_LINK = { title: "SWAT", url: "/swat" };

// The SWAT page isn't in the WordPress menu yet: slot it in after "Work" unless the menu already has it
const withSwat = (links) =>
  links.some(({ url }) => url?.replace(/\/$/, "") === SWAT_LINK.url)
    ? links
    : [...links.slice(0, 1), SWAT_LINK, ...links.slice(1)];

const NavLinks = ({ links }) => {
  const pathname = usePathname();
  const items = withSwat(links?.length ? links : FALLBACK_LINKS);

  return (
    <ul className="flex items-center text-sm md:text-lg xl:text-xl">
      {items.map(({ title: label, url: href, external, target }, i) => {
        const active =
          !external &&
          (pathname === href ||
            (href !== "/" && pathname.startsWith(`${href}/`)));
        const Tag = external ? "a" : Link;
        return (
          <li key={label} className="flex items-center">
            <Tag
              href={href}
              {...(external && target
                ? { target, rel: "noopener noreferrer" }
                : {})}
              aria-current={active ? "page" : undefined}
              className="grid transition-opacity duration-300 hover:opacity-60"
            >
              {/* Invisible bold copy reserves the width, so the active weight never shifts the nav */}
              <span
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 font-bold"
              >
                {label}
              </span>
              <span
                className={`col-start-1 row-start-1 text-center ${active ? "font-bold" : ""}`}
              >
                {label}
              </span>
            </Tag>
            {i < items.length - 1 && (
              <span className="px-1.5" aria-hidden="true">
                |
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default NavLinks;
