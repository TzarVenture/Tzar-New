import type { Metadata } from "next";
import { DevelopmentLanding } from "./DevelopmentLanding";

const title = "Website, App, CRM and ERP Development in Mumbai";
const description = "React and Next.js, apps, CRM, ERP, Shopify and WordPress development, with 1 year of free support.";
const url = "https://www.tzar.co/development-services";

export const metadata: Metadata = {
  title,
  description,
  // Hidden from Google: it overlaps with /website-development-services, which is the page Google should show.
  robots: { index: false, follow: true },
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Tzar Digital Agency",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/tzar-new-logo2026.png", width: 1200, height: 630, alt: "Tzar Digital Agency" }],
  },
};

export default function DevelopmentServices() {
  return <DevelopmentLanding />;
}
