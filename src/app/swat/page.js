import Container from "@/components/ui/Container";
import { getSwat } from "@/lib/api";
import SwatContent from "@/components/sections/SwatContent";

export const metadata = {
  title: "SWAT — Phantom",
  description:
    "Rapid-response creative ideas in 48 hours. For all your creative emergencies.",
};

export default async function SwatPage() {
  const swat = await getSwat();

  return (
    <Container as="main" className="flex-1">
      <SwatContent initial={swat} />
    </Container>
  );
}
