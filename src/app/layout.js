import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { SiteProvider } from "@/lib/live";
import { getSite } from "@/lib/api";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Phantom",
  description:
    "Phantom Ideas — we aren't defined by a medium. We're defined by ideas.",
};

export default async function RootLayout({ children }) {
  const site = await getSite();

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {/* Header, footer and contact details re-read /site in the browser, so edits show without a rebuild */}
        <SiteProvider initial={site}>
          <div className="sticky top-0 z-50 bg-white">
            <Container>
              <Header />
            </Container>
          </div>
          {children}
          <Footer />
        </SiteProvider>
      </body>
    </html>
  );
}
