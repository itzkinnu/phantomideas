import Image from "next/image";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";

// TODO: replace "#" with the real profile URLs
const SOCIAL_LINKS = [
  { label: "Instagram", href: "#", icon: "/images/icon-instagram.svg", size: 54.23 },
  { label: "LinkedIn", href: "#", icon: "/images/icon-linkedin.svg", size: 54.49 },
  { label: "YouTube", href: "#", icon: "/images/icon-youtube.svg", size: 54.59 },
];

const Footer = () => (
  <footer id="contact" className="mt-24 bg-placeholder lg:mt-[min(8.9vw,171px)]">
    <Container className="pt-14 pb-12 lg:pt-[94px] lg:pb-[139px]">
      <FadeIn className="lg:px-[5.83%]">
        <Image src="/images/logo-footer.svg" alt="Phantom" width={160} height={31} className="h-auto w-32 lg:w-40" />

        <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-end md:justify-between lg:mt-[46px]">
          <address className="max-w-[626px] text-base not-italic lg:text-[min(1.25vw,24px)]">
            <p className="font-bold">Address</p>
            <p>Phantom Ideas Pvt. Ltd. 94, Wheeler Rd Ext, Balaji Layout, Cooke Town, Bengaluru, Karnataka 560005</p>

            <p className="mt-[1.2em] font-bold">Tel</p>
            <a href="tel:+918040988673" className="transition-opacity duration-300 hover:opacity-60">
              +91 80 4098 8673
            </a>

            <p className="mt-[1.2em] font-bold">Enquiries</p>
            <a href="mailto:info@phantomideas.com" className="underline transition-opacity duration-300 hover:opacity-60">
              info@phantomideas.com
            </a>
          </address>

          <ul className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ label, href, icon, size }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="block transition-transform duration-300 ease-reveal hover:-translate-y-1"
                >
                  <Image src={icon} alt="" width={size} height={size} className="h-auto w-10 lg:w-[54px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-16 text-base lg:mt-[124px] lg:text-[min(1.25vw,24px)]">© 2026 Phantom Ideas Pvt Ltd</p>
      </FadeIn>
    </Container>
  </footer>
);

export default Footer;
