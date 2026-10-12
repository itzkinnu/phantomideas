"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import ContactDetails from "@/components/ui/ContactDetails";
import FadeIn from "@/components/ui/FadeIn";
import SocialLinks from "@/components/ui/SocialLinks";
import { useSite } from "@/lib/live";
import { asset } from "@/lib/asset";

const Footer = () => {
  const footer = useSite()?.footer;
  const logo = footer?.logo?.url
    ? footer.logo
    : { url: asset("/images/logo-footer.svg"), alt: "" };

  return (
    <footer
      id="contact"
      className="mt-24 bg-placeholder lg:mt-[min(8.9vw,171px)]"
    >
      <Container className="pt-14 pb-12 lg:pt-[94px] lg:pb-[139px]">
        <FadeIn className="lg:px-[5.83%]">
          <Image
            src={logo.url}
            alt={logo.alt || "Phantom"}
            width={160}
            height={31}
            className="h-auto w-32 lg:w-40"
          />

          <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-end md:justify-between lg:mt-[46px]">
            <ContactDetails className="max-w-[626px]" />
            <SocialLinks />
          </div>

          <p className="mt-16 text-base lg:mt-[124px] lg:text-[min(1.25vw,24px)]">
            {footer?.copyright ?? "© 2026 Phantom Ideas Pvt Ltd"}
          </p>
        </FadeIn>
      </Container>
    </footer>
  );
};

export default Footer;
