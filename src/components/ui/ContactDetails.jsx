import { CONTACT } from "@/data/contact";

const ContactDetails = ({ className = "" }) => (
  <address className={`text-base not-italic lg:text-[min(1.25vw,24px)] ${className}`}>
    <p className="font-bold">Address</p>
    <p>
      {CONTACT.company} {CONTACT.address}
    </p>

    <p className="mt-[1.2em] font-bold">Tel</p>
    <a href={CONTACT.phone.href} className="transition-opacity duration-300 hover:opacity-60">
      {CONTACT.phone.label}
    </a>

    <p className="mt-[1.2em] font-bold">Enquiries</p>
    <a href={CONTACT.email.href} className="underline transition-opacity duration-300 hover:opacity-60">
      {CONTACT.email.label}
    </a>
  </address>
);

export default ContactDetails;
