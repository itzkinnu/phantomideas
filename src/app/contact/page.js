import ContactForm from "@/components/sections/ContactForm";
import {
  ContactEmails,
  ContactIntro,
  ContactMap,
} from "@/components/sections/ContactInfo";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import { getContact } from "@/lib/api";
import { ContactProvider } from "@/lib/live";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata = {
  title: "Contact — Phantom",
  description: "Stuck? We'll have ideas on your desk in 48 hours.",
};

export default async function ContactPage() {
  const contact = await getContact();

  return (
    <Container as="main" className="flex-1">
      <ContactProvider initial={contact}>
        <section className="pt-14 lg:pt-[min(4.64vw,89px)]">
          <FadeIn>
            <SectionLabel>Contact us</SectionLabel>
          </FadeIn>

          <div className="pt-16 lg:px-[5.83%] lg:pt-[min(8.9vw,173px)]">
            <ContactIntro />

            <div className="mt-14 grid gap-16 lg:mt-[min(4.43vw,85px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-[6%]">
              <ContactEmails />

              <FadeIn delay={250}>
                <ContactMap />
                {/* <ContactForm /> */}
              </FadeIn>
            </div>
          </div>
        </section>
      </ContactProvider>
    </Container>
  );
}
