/* Metadata and structured data for the SEO city pages (/seo-services-mumbai,
   /seo-services-dubai). Each route file calls these with its city. */

import type { Metadata } from "next";
import { SeoServicePage } from "@/legacy-src/pages/SeoServicePage";
import { JsonLd } from "@/app/components/seo/JsonLd";
import { createServiceSchema, createBreadcrumbSchema, createFaqSchema, SITE_URL } from "@/app/lib/schemas";
import { SEO_CITIES, SEO_FAQS, type SeoCity } from "@/legacy-src/data/seoPage";

export function seoCityMetadata(city: SeoCity): Metadata {
  const c = SEO_CITIES[city];
  const url = `${SITE_URL}${c.path}`;
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: url },
    openGraph: {
      title: c.title,
      description: c.description,
      url,
      siteName: "Tzar Digital Agency",
      locale: city === "dubai" ? "en_AE" : "en_IN",
      type: "website",
    },
  };
}

export function SeoCityRoute({ city }: { city: SeoCity }) {
  const c = SEO_CITIES[city];
  const url = `${SITE_URL}${c.path}`;
  const service = {
    ...createServiceSchema({
      name: `SEO Services in ${c.name}`,
      serviceType: "Search engine optimization",
      description: c.description,
      url,
      image: "/assets/images/seo_page.webp",
    }),
    areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "Country", name: c.country } },
  };
  const breadcrumb = createBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "SEO", url: "/search-engine-optimization-services" },
    { name: c.name, url: c.path },
  ]);
  const faq = createFaqSchema([...c.faqs, ...SEO_FAQS], url);

  return (
    <>
      <JsonLd data={[service, breadcrumb, faq]} />
      <SeoServicePage city={city} />
    </>
  );
}
