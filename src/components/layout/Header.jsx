"use client";

import Image from "next/image";
import Link from "next/link";
import NavLinks from "@/components/layout/NavLinks";
import { useSite } from "@/lib/live";
import { asset } from "@/lib/asset";

const Header = () => {
  const header = useSite()?.header;
  const logo = header?.logo?.url
    ? header.logo
    : { url: asset("/images/logo.svg"), alt: "" };

  return (
    <header className="flex items-end justify-between gap-4 pt-6 pb-4 md:pt-10 xl:pt-[65px] xl:pb-[23px]">
      <Link href="/" aria-label="Phantom — home">
        <Image
          src={logo.url}
          alt={logo.alt || "Phantom"}
          width={206}
          height={40}
          preload
          className="h-auto w-28 md:w-40 xl:w-[206px]"
        />
      </Link>

      <nav aria-label="Main">
        <NavLinks links={header?.menu} />
      </nav>
    </header>
  );
};

export default Header;
