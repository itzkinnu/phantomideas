"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  // { label: "SWAT", href: "/#swat" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const NavLinks = () => {
  const pathname = usePathname();

  return (
    <ul className="flex items-center text-sm md:text-lg xl:text-xl">
      {NAV_LINKS.map(({ label, href }, i) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={label} className="flex items-center">
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className="grid transition-opacity duration-300 hover:opacity-60"
            >
              {/* Invisible bold copy reserves the width, so the active weight never shifts the nav */}
              <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-bold">
                {label}
              </span>
              <span className={`col-start-1 row-start-1 text-center ${active ? "font-bold" : ""}`}>{label}</span>
            </Link>
            {i < NAV_LINKS.length - 1 && (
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
