import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";

const SectionLabel = ({ href, children }) => {
  const content = (
    <>
      {children}
      <Image
        src={asset("/images/arrow-sm.svg")}
        alt=""
        width={49}
        height={14.7279}
        className="h-auto w-9 transition-transform duration-500 ease-reveal group-hover:translate-x-2 md:w-12"
      />
    </>
  );

  const className =
    "flex w-fit items-center gap-2.5 text-base md:text-xl xl:text-2xl";

  return href ? (
    <Link href={href} className={`group ${className}`}>
      {content}
    </Link>
  ) : (
    <p className={className}>{content}</p>
  );
};

export default SectionLabel;
