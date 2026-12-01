import type { Metadata } from "next";
import { SeoServicePage } from "@/legacy-src/pages/SeoServicePage";
import { JsonLd } from "@/app/components/seo/JsonLd";
import { createServiceSchema, createBreadcrumbSchema, createFaqSchema } from "@/app/lib/schemas";
import { SEO_FAQS } from "@/legacy-src/data/seoPage";

const URL = "https://www.tzar.co/search-engine-optimization-services";
const TITLE = "SEO Services in India: Technical, Local and E-commerce SEO";
const DESCRIPTION =
  "SEO services for Indian businesses: technical fixes, keyword research, local and e-commerce SEO, content and link building, with clear reports. Run a free SEO audit.";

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
  },
};

const serviceSchema = createServiceSchema({
  name: "Search Engine Optimization Services",
  serviceType: "Search engine optimization",
  description: DESCRIPTION,
  url: URL,
  image: "/assets/images/seo_page.webp",
});

const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "SEO", url: "/search-engine-optimization-services" },
]);

const faqSchema = createFaqSchema(SEO_FAQS, URL);

export default function SeoService() {
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <SeoServicePage />
    </>
  );
}
