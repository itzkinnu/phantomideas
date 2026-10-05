import Image from "next/image";
import { SOCIAL_LINKS } from "@/data/contact";
import { asset } from "@/lib/asset";

const SocialLinks = ({ className = "" }) => (
  <ul className={`flex items-center gap-4 ${className}`}>
    {SOCIAL_LINKS.map(({ label, href, icon, size }) => (
      <li key={label}>
        <a href={href} aria-label={label} className="block transition-transform duration-300 ease-reveal hover:-translate-y-1">
          <Image src={asset(icon)} alt="" width={size} height={size} className="h-auto w-10 lg:w-[54px]" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
