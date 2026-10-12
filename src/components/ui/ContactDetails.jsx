"use client";

import { CONTACT } from "@/data/contact";
import { useSite } from "@/lib/live";

// Address, phone and email from the WordPress footer settings (static defaults if the API is down)
const ContactDetails = ({ className = "" }) => {
  const footer = useSite()?.footer;
  const address = footer?.address || `${CONTACT.company} ${CONTACT.address}`;
  const phone = footer
    ? { label: footer.phone, href: footer.phone_link }
    : CONTACT.phone;
  const email = footer
    ? { label: footer.email, href: `mailto:${footer.email}` }
    : CONTACT.email;

  return (
    <address
      className={`text-base not-italic lg:text-[min(1.25vw,24px)] ${className}`}
    >
      {address && (
        <>
          <p className="font-bold">Address</p>
          <p>{address}</p>
        </>
      )}

      {phone.label && (
        <>
          <p className="mt-[1.2em] font-bold">Tel</p>
          <a
            href={phone.href}
            className="transition-opacity duration-300 hover:opacity-60"
          >
            {phone.label}
          </a>
        </>
      )}

      {email.label && (
        <>
          <p className="mt-[1.2em] font-bold">Enquiries</p>
          <a
            href={email.href}
            className="underline transition-opacity duration-300 hover:opacity-60"
          >
            {email.label}
          </a>
        </>
      )}
    </address>
  );
};

export default ContactDetails;
