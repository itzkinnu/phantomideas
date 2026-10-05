import Image from "next/image";
import Link from "next/link";
import NavLinks from "@/components/layout/NavLinks";
import { asset } from "@/lib/asset";

const Header = () => (
  <header className="flex items-end justify-between gap-4 pt-6 pb-4 md:pt-10 xl:pt-[65px] xl:pb-[23px]">
    <Link href="/" aria-label="Phantom — home">
      <Image
        src={asset("/images/logo.svg")}
        alt="Phantom"
        width={206}
        height={40}
        className="h-auto w-28 md:w-40 xl:w-[206px]"
      />
    </Link>

    <nav aria-label="Main">
      <NavLinks />
    </nav>
  </header>
);

export default Header;
