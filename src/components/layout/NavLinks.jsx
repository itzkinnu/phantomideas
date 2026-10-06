"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Used when the WordPress menu is unavailable
const FALLBACK_LINKS = [
  { title: "Work", url: "/work" },
  { title: "About", url: "/about" },
  { title: "Contact", url: "/contact" },
];

const NavLinks = ({ links }) => {
  const pathname = usePathname();
  const items = links?.length ? links : FALLBACK_LINKS;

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
