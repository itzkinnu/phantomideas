import Image from "next/image";
import Link from "next/link";

// Home-page sections use "/#id" so the links also work from other pages
const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "SWAT", href: "/#swat" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
];

const Header = () => (
  <header className="flex items-end justify-between gap-4 pt-6 pb-4 md:pt-10 xl:pt-[65px] xl:pb-[23px]">
    <Link href="/" aria-label="Phantom — home">
      <Image src="/images/logo.svg" alt="Phantom" width={206} height={40} className="h-auto w-28 md:w-40 xl:w-[206px]" />
    </Link>

    <nav aria-label="Main">
      <ul className="flex items-center text-sm md:text-lg xl:text-xl">
        {NAV_LINKS.map(({ label, href }, i) => (
          <li key={label} className="flex items-center">
            <Link href={href} className="transition-opacity duration-300 hover:opacity-60">
              {label}
            </Link>
            {i < NAV_LINKS.length - 1 && <span className="px-1.5" aria-hidden="true">|</span>}
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default Header;
