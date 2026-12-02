import type { Metadata } from "next";
import { GraphicDesigningPage } from "@/legacy-src/pages/GraphicDesigningPage";
import { JsonLd } from "@/app/components/seo/JsonLd";
import { createServiceSchema, createBreadcrumbSchema, createFaqSchema } from "@/app/lib/schemas";
import { DESIGN_FAQS } from "@/legacy-src/data/graphicDesignPage";

const URL = "https://www.tzar.co/graphic-designing";
const TITLE = "Graphic Design Services: Logos, Print, Packaging and Web";
const DESCRIPTION =
  "Graphic design by an in-house team: logos and branding, brochures and flyers, packaging, merchandise, web and social graphics, and illustration. Get a free consultation.";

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
    images: [{ url: "/assets/images/graphic_designing.webp", width: 1536, height: 1024 }],
  },
};

const serviceSchema = createServiceSchema({
  name: "Graphic Design Services",
  serviceType: "Graphic design",
  description: DESCRIPTION,
  url: URL,
  image: "/assets/images/graphic_designing.webp",
});

const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Graphic Design", url: "/graphic-designing" },
]);

const faqSchema = createFaqSchema(DESIGN_FAQS, URL);

export default function GraphicDesigning() {
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <GraphicDesigningPage />
    </>
  );
}
