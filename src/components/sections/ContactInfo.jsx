"use client";

import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import { CONTACT } from "@/data/contact";
import { useContact } from "@/lib/live";

// Used when the WordPress API is unreachable
const FALLBACK_CONTACTS = [
  { label: "New Business", email: "business@phantomideas.com" },
  { label: "Join Our Team", email: "team@phantomideas.com" },
  { label: "Other Inquiries", email: "info@phantomideas.com" },
  { label: "Press", email: "press@phantomideas.com" },
];

// Shown when WordPress has neither a map embed nor a map image
const DEFAULT_MAP = `https://www.google.com/maps?q=${encodeURIComponent(`${CONTACT.company} ${CONTACT.address}`)}&z=16&output=embed`;

const FRAME = "aspect-4/3 overflow-hidden sm:aspect-video  lg:aspect-1800/894";

const MapView = ({ map }) => {
  const embed = map?.embed_url;
  const image = map?.image;

  if (!embed && image?.url) {
    const picture = (
      <Image
        src={image.url}
        alt={image.alt || "Map"}
        width={image.width || 1800}
        height={image.height || 894}
        sizes="(min-width: 1920px) 1800px, 94vw"
        className="size-full object-cover grayscale"
      />
    );
    return (
      <FadeIn delay={150} className={FRAME}>
        {map.link ? (
          <a href={map.link} target="_blank" rel="noopener noreferrer">
            {picture}
          </a>
        ) : (
          picture
        )}
      </FadeIn>
    );
  }

  return (
    <FadeIn delay={150} className={FRAME}>
      <iframe
        src={embed || DEFAULT_MAP}
        title="Map: Phantom Ideas Pvt. Ltd., Cooke Town, Bengaluru"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="size-full border-0 grayscale"
      />
    </FadeIn>
  );
};

// Department emails, from the WordPress /contact endpoint
export const ContactEmails = () => {
  const contacts = useContact()?.contacts;
  const list = contacts?.length ? contacts : FALLBACK_CONTACTS;

  return (
    <FadeIn
      as="ul"
      delay={150}
      className="space-y-[1.2em] text-base lg:text-[min(1.25vw,24px)]"
    >
      {list.map(({ label, email, link }) => (
        <li key={email}>
          <p className="font-bold">{label}</p>
          <a
            href={link || `mailto:${email}`}
            className="underline transition-opacity duration-300 hover:opacity-60"
          >
            {email}
          </a>
        </li>
      ))}
    </FadeIn>
  );
};

export const ContactMap = () => <MapView map={useContact()?.map} />;

// Heading and subheading, from the WordPress /contact endpoint
export const ContactIntro = () => {
  const intro = useContact()?.intro;

  return (
    <>
      <FadeIn
        as="h1"
        className="text-4xl font-bold sm:text-5xl lg:text-[min(4.43vw,85px)]"
      >
        {intro?.heading || "Stuck? Let's talk."}
      </FadeIn>
      <FadeIn
        as="p"
        delay={100}
        className="mt-4 text-base lg:mt-[min(1vw,19px)] lg:text-[min(1.25vw,24px)]"
      >
        {intro?.subheading || "We'll have ideas on your desk in 48 hours."}
      </FadeIn>
    </>
  );
};
