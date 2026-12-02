import type { Metadata } from "next";
import { SocialMediaMarketingPage } from "@/legacy-src/pages/SocialMediaMarketingPage";
import { JsonLd } from "@/app/components/seo/JsonLd";
import { createServiceSchema, createBreadcrumbSchema, createFaqSchema } from "@/app/lib/schemas";
import { SMM_FAQS } from "@/legacy-src/data/socialMediaPage";

const URL = "https://www.tzar.co/social-media-marketing-services";
const TITLE = "Social Media Marketing Services: Content, Reels and Ads";
const DESCRIPTION =
  "Social media marketing by an in-house team: content plans, posts and reels, community management and paid ads on Instagram, Facebook, LinkedIn and YouTube. Get a free strategy.";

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
    images: [{ url: "/assets/images/social_media_marketing.webp", width: 1536, height: 1024 }],
  },
};

const serviceSchema = createServiceSchema({
  name: "Social Media Marketing Services",
  serviceType: "Social media marketing",
  description: DESCRIPTION,
  url: URL,
  image: "/assets/images/social_media_marketing.webp",
});

const breadcrumbSchema = createBreadcrumbSchema([
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Social Media Marketing", url: "/social-media-marketing-services" },
]);

const faqSchema = createFaqSchema(SMM_FAQS, URL);

export default function SocialMediaService() {
  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <SocialMediaMarketingPage />
    </>
  );
}
