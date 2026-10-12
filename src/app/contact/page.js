import ContactForm from "@/components/sections/ContactForm";
import ContactDetails from "@/components/ui/ContactDetails";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionLabel from "@/components/ui/SectionLabel";
import SocialLinks from "@/components/ui/SocialLinks";

export const metadata = {
  title: "Contact — Phantom",
  description: "Stuck? We'll have ideas on your desk in 48 hours.",
};

export default function ContactPage() {
  return (
    <Container as="main" className="flex-1">
      <section className="pt-14 lg:pt-[min(4.64vw,89px)]">
        <FadeIn>
          <SectionLabel>Contact us</SectionLabel>
        </FadeIn>

        <div className="pt-16 lg:px-[5.83%] lg:pt-[min(8.9vw,173px)]">
          <FadeIn
            as="h1"
            className="text-4xl font-bold sm:text-5xl lg:text-[min(4.43vw,85px)]"
          >
            Stuck? Let&apos;s talk.
          </FadeIn>
          <FadeIn
            as="p"
            delay={100}
            className="mt-4 text-base lg:mt-[min(1vw,19px)] lg:text-[min(1.25vw,24px)]"
          >
            We&apos;ll have ideas on your desk in 48 hours.
          </FadeIn>

          <div className="mt-14 grid gap-16 lg:mt-[min(4.43vw,85px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-[6%]">
            <FadeIn delay={150} className="space-y-10">
              <ContactDetails />
              <div>
                <p className="mb-4 text-base font-bold lg:text-[min(1.25vw,24px)]">
                  Follow
                </p>
                <SocialLinks />
              </div>
            </FadeIn>

            <FadeIn delay={250}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>
    </Container>
  );
}
