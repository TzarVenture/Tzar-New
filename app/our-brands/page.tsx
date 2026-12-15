import type { Metadata } from "next";
import { OurBrandsPage } from "@/legacy-src/pages/OurBrandsPage";
import { JsonLd } from "@/app/components/seo/JsonLd";
import { createBreadcrumbSchema } from "@/app/lib/schemas";

const URL = "https://www.tzar.co/our-brands";
const TITLE = "Our Brands: Tzar Digital Agency, Adshalaa, Crownleaf, Titepo and more";
const DESCRIPTION =
  "Meet the brands run from Andheri, Mumbai: Tzar Digital Agency, Adshalaa, Crownleaf, Titepo, Pharaoh Pub & Lounge and Silver Spoon Hospitality.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Tzar Digital Agency",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/optimized/assets/images/portfolio/case-studies/crownleaf-home-desktop.webp" }],
  },
};

const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "/" },
  { name: "Our Brands", url: "/our-brands" },
]);

export default function OurBrands() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema]} />
      <OurBrandsPage />
    </>
  );
}
