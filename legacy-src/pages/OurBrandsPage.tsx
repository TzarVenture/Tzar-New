import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { WaveHero, DarkBackdrop, BrowserFrame } from "@/app/components/brand/BrandUI";
import { LiteYouTube } from "@/app/components/brand/LiteYouTube";

/* ── Content ─────────────────────────────────────────────────────────── */

interface Brand {
  slug: string;
  name: string;
  tagline: string;
  /** "A business by Tzar Digital Agency" or the parent company line */
  parent?: string;
  about: string;
  highlights: string[];
  address: string;
  logo: string;
  logoW: number;
  logoH: number;
  image: { src: string; w: number; h: number; alt: string };
  /** Website screenshot domain; shows the image in a browser frame */
  site?: string;
  link?: { href: string; label: string };
  videos?: { id: string; title: string }[];
  gallery?: { src: string; alt: string }[];
}

const BY_TZAR = "A business by Tzar Digital Agency";
const BY_ADROIT = "Parent company: The Adroit Group";

const BRANDS: Brand[] = [
  {
    slug: "tzar-digital-agency",
    name: "Tzar Digital Agency",
    tagline: "Websites, growth marketing and brand design",
    about:
      "Tzar is a digital agency in Mumbai that builds websites, mobile apps and custom software, then grows them with SEO, paid ads and conversion funnels. A brand and creative team handles identity, packaging, campaigns and product shoots for clients across India and Dubai.",
    highlights: ["Trusted by 1,500+ businesses", "Google Partner and Facebook Marketing Partner", "Web, apps, CRM and ERP under one roof"],
    address: "Andheri, Mumbai",
    logo: "/assets/images/brands/tzar-logo.webp",
    logoW: 600,
    logoH: 127,
    image: { src: "/optimized/assets/images/portfolio/case-studies/tzar-crm-desktop.webp", w: 1600, h: 1000, alt: "Tzar CRM dashboard built by Tzar Digital Agency" },
    site: "tzar.co",
    link: { href: "/about-us", label: "About Tzar" },
  },
  {
    slug: "adshalaa",
    name: "Adshalaa",
    tagline: "Digital marketing, design and web development courses",
    parent: BY_TZAR,
    about:
      "Adshalaa is a skill-development institute in Mumbai. Its certification programmes in digital marketing, graphic design and web development pair about three months of hands-on training on live projects with a one-month paid internship. No prior experience is needed.",
    highlights: ["36K+ students enrolled", "3 months of training plus a paid internship", "SEO, ads, social media, design and AI tools"],
    address: "Andheri, Mumbai",
    logo: "/assets/images/brands/adshalaa-logo.webp",
    logoW: 600,
    logoH: 169,
    image: { src: "/optimized/assets/images/portfolio/case-studies/adshalaa-desktop.webp", w: 1600, h: 1000, alt: "Adshalaa website homepage" },
    site: "adshalaa.com",
    link: { href: "https://adshalaa.com", label: "Visit adshalaa.com" },
  },
  {
    slug: "crownleaf",
    name: "Crownleaf",
    tagline: "Corporate gifts and employee hampers",
    parent: BY_TZAR,
    about:
      "Crownleaf makes custom-branded gifts for employees, clients and leadership teams, from new-hire welcome kits to executive sets and branded drinkware. It handles logo printing, engraving, packing and delivery across India.",
    highlights: ["2 lakh+ gifts delivered", "500+ corporate clients", "2,000+ gifting options, shipped pan-India"],
    address: "Andheri, Mumbai",
    logo: "/assets/images/brands/crownleaf-logo.webp",
    logoW: 600,
    logoH: 300,
    image: { src: "/optimized/assets/images/portfolio/case-studies/crownleaf-home-desktop.webp", w: 1600, h: 1000, alt: "Crownleaf website homepage" },
    site: "crownleaf.co",
    link: { href: "https://crownleaf.co", label: "Visit crownleaf.co" },
  },
  {
    slug: "titepo",
    name: "Titepo",
    tagline: "Toys, school essentials and return gifts for kids",
    parent: BY_TZAR,
    about:
      "Titepo is an online store for kids' toys and gifts: metal cars, bags, drinkware, lunch boxes and stationery, plus return-gift sets for birthday parties. Orders ship across India from Mumbai.",
    highlights: ["Dispatch on the next business day", "Free shipping over ₹500", "Return-gift solutions for parties"],
    address: "Andheri, Mumbai",
    logo: "/assets/images/brands/titepo-logo.webp",
    logoW: 600,
    logoH: 300,
    image: { src: "/optimized/assets/images/portfolio/case-studies/titepo-desktop.webp", w: 1600, h: 1000, alt: "Titepo website homepage" },
    site: "titepo.com",
    link: { href: "https://titepo.com", label: "Visit titepo.com" },
  },
  {
    slug: "pharaoh-lounge",
    name: "Pharaoh Pub & Lounge",
    tagline: "An Egyptian-themed lounge in Andheri",
    parent: BY_ADROIT,
    about:
      "Pharaoh is an Egyptian-themed lounge and restaurant in Chakala, Andheri East. A Sphinx greets guests at the door, and the menu mixes Indian and Continental dishes with Mediterranean and Egyptian specials. Good music and classic cocktails make it an easy place to unwind after work, and it hosts private parties and pre-wedding events.",
    highlights: ["Egyptian decor and a wooden deck bar", "Mediterranean and Egyptian specials", "Events for about 200 guests"],
    address: "Andheri, Mumbai",
    logo: "",
    logoW: 0,
    logoH: 0,
    image: { src: "/assets/images/brands/pharaoh-storefront.webp", w: 595, h: 400, alt: "Pharaoh Pub & Lounge storefront lit up at night" },
    videos: [
      { id: "RLSUarhKFRA", title: "Pharaoh Pub & Lounge, video 1" },
      { id: "KO6RTpW6wOY", title: "Pharaoh Pub & Lounge, video 2" },
      { id: "fV47me5PYMY", title: "Pharaoh Pub & Lounge, video 3" },
      { id: "N0DAp3JHTIY", title: "Pharaoh Pub & Lounge, video 4" },
    ],
  },
  {
    slug: "silver-spoon-hospitality",
    name: "Silver Spoon Hospitality",
    tagline: "Catering and hospitality for weddings and events",
    parent: BY_ADROIT,
    about:
      "Silver Spoon Hospitality caters weddings and large events in Mumbai. Its packages cover the full course, from beverages and appetisers to the main course and dessert.",
    highlights: ["Wedding and event catering", "Full-course menus", "Built for large gatherings"],
    address: "Andheri, Mumbai",
    logo: "/assets/images/brands/silver-spoon-logo.webp",
    logoW: 200,
    logoH: 200,
    image: { src: "/assets/images/brands/silver-spoon-event-3.webp", w: 206, h: 206, alt: "A live show hosted by Silver Spoon Hospitality" },
    gallery: [
      { src: "/assets/images/brands/silver-spoon-event-1.webp", alt: "Guests at a Silver Spoon Hospitality event" },
      { src: "/assets/images/brands/silver-spoon-event-2.webp", alt: "A performer on stage at Spoken 2019" },
      { src: "/assets/images/brands/silver-spoon-event-3.webp", alt: "A stage conversation in front of a large audience" },
      { src: "/assets/images/brands/silver-spoon-event-4.webp", alt: "The team with guests at an event" },
    ],
    videos: [
      { id: "r1-KgdFBrYA", title: "Silver Spoon Hospitality, video 1" },
      { id: "yHDfwTeNq1U", title: "Silver Spoon Hospitality, video 2" },
      { id: "SeNfL5ynC5w", title: "Silver Spoon Hospitality, video 3" },
    ],
  },
];

/* ── Pieces ──────────────────────────────────────────────────────────── */

function BrandSection({ brand, index }: { brand: Brand; index: number }) {
  const flip = index % 2 === 1;
  const external = brand.link?.href.startsWith("http");
  const n = String(index + 1).padStart(2, "0");
  const usesGallery = !!brand.gallery;

  return (
    <section id={brand.slug} aria-labelledby={`${brand.slug}-title`} className="scroll-mt-28 py-16 sm:py-20 lg:py-24 border-t border-white/10 first:border-t-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual */}
          <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
            {brand.site ? (
              <BrowserFrame src={brand.image.src} alt={brand.image.alt} domain={brand.site} sizes="(min-width:1024px) 600px, 100vw" />
            ) : usesGallery ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {brand.gallery!.map((g, i) => (
                  <div key={g.src} className={`relative aspect-square overflow-hidden rounded-2xl ${i % 2 === 1 ? "translate-y-6" : ""}`}>
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 280px, 45vw" className="object-cover" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative">
                <div aria-hidden="true" className="absolute -inset-3 sm:-inset-4 rounded-[28px] bg-[#FFAE00]/10 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl bg-[#EFE8E0] flex items-center justify-center aspect-[4/3]">
                  <Image
                    src={brand.image.src}
                    alt={brand.image.alt}
                    width={brand.image.w}
                    height={brand.image.h}
                    sizes="(min-width:1024px) 600px, 100vw"
                    className={brand.image.w / brand.image.h < 1.2 ? "h-full w-auto object-contain" : "h-full w-full object-cover"}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Copy */}
          <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
            <div className="flex items-center gap-4">
              <span className="font-montserrat font-black text-5xl sm:text-6xl text-[#FFAE00]/25 leading-none tabular-nums" aria-hidden="true">{n}</span>
              {brand.logo && (
                <span className="inline-flex items-center rounded-xl bg-[#EFE8E0] px-3 py-2">
                  <Image src={brand.logo} alt={`${brand.name} logo`} width={brand.logoW} height={brand.logoH} className="h-9 sm:h-10 w-auto max-w-[160px] object-contain" />
                </span>
              )}
            </div>

            <h2 id={`${brand.slug}-title`} className="mt-5 font-montserrat font-black text-3xl sm:text-4xl text-white tracking-tight">
              {brand.name}
            </h2>
            <p className="mt-2 text-[#B6F8DD] text-base sm:text-lg">{brand.tagline}</p>
            {brand.parent && <p className="mt-3 text-sm font-semibold text-[#FFAE00]">{brand.parent}</p>}

            <p className="mt-5 text-white/75 leading-relaxed max-w-xl">{brand.about}</p>

            <ul className="mt-6 space-y-2.5">
              {brand.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-white/90">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFAE00]" />
                  {h}
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-start gap-2.5 text-sm text-white/60 max-w-xl">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B6F8DD]" aria-hidden="true" />
              <span>{brand.address}</span>
            </p>

            {brand.link && (
              <div className="mt-7">
                {external ? (
                  <a href={brand.link.href} target="_blank" rel="noopener" className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary">
                    {brand.link.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link href={brand.link.href} className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary">
                    {brand.link.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Pharaoh storefront sits beside its copy; Silver Spoon's logo leads its gallery copy. Videos below. */}
        {brand.videos && (
          <div className="mt-12 sm:mt-14">
            <h3 className="font-montserrat font-bold text-lg text-white">Watch {brand.name}</h3>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {brand.videos.map((v, i, all) => (
                <div key={v.id} className={all.length % 2 === 1 && i === all.length - 1 ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : ""}>
                  <LiteYouTube id={v.id} title={v.title} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export function OurBrandsPage() {
  return (
    <div className="relative min-h-screen bg-[#061309] text-white overflow-x-clip">
      <DarkBackdrop />

      <WaveHero
        className="relative w-full pt-28 sm:pt-32 lg:pt-36 pb-0 bg-[#061309]"
        style={{
          backgroundColor: "#061309",
          backgroundImage: "radial-gradient(ellipse 85% 70% at 75% 30%, #1B4D25 0%, #0E2914 45%, #061309 80%, #030A05 100%)",
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#FFAE00] mb-5">
            <Link href="/" className="hover:underline opacity-80 hover:opacity-100">Home</Link>
            <span className="opacity-40">/</span>
            <span className="text-white font-bold">Our Brands</span>
          </nav>
          <h1 className="font-montserrat font-black text-[2.25rem] sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.05] max-w-3xl">
            Six brands, one <span className="text-[#FFAE00]">Andheri</span> address book.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#B6F8DD] leading-relaxed max-w-2xl">
            From digital marketing and education to corporate gifts, kids&apos; toys and hospitality, these are the brands we build and run from Mumbai.
          </p>

          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-white/15">
            {BRANDS.map((b, i) => (
              <li key={b.slug} className="border-b border-white/15">
                <a href={`#${b.slug}`} className="group flex items-baseline gap-4 py-4 transition-colors hover:text-[#FFAE00] focus-visible:text-[#FFAE00]">
                  <span className="font-mono text-sm text-[#FFAE00]/70 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-montserrat font-bold text-lg">{b.name}</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </WaveHero>

      <div className="relative">
        {BRANDS.map((b, i) => (
          <BrandSection key={b.slug} brand={b} index={i} />
        ))}
      </div>

      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl text-white tracking-tight">Building the next one?</h2>
          <p className="mt-3 text-white/70">The team behind these brands can help you launch and grow yours.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="h-11 sm:h-12 px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary">Talk to Tzar</Link>
            <Link href="/services" className="h-11 sm:h-12 px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost">See our services</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
