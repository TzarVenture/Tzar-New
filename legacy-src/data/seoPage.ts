/* Copy shared by the SEO page (client) and its route files (server: metadata
   and structured data). Plain data only, so both sides can import it. */

export interface SeoFaq {
  id: number;
  question: string;
  answer: string;
}

export const SEO_FAQS: SeoFaq[] = [
  {
    id: 1,
    question: 'How long before I see results?',
    answer:
      'Rankings usually start to move within three to four months. Competitive keywords take longer, often six months or more, which is why we report on progress every step of the way.',
  },
  {
    id: 2,
    question: 'National, local or e-commerce: which plan fits?',
    answer:
      'Local if your customers come from one city or a few. E-commerce if you sell products online. National if you sell a service or brand across the country.',
  },
  {
    id: 3,
    question: 'What do the reports show?',
    answer:
      'Keyword rankings, traffic sources, conversions and the work done since the last report. Depending on the plan, you get them monthly or every two weeks.',
  },
  {
    id: 4,
    question: 'What access do you need?',
    answer:
      "Admin access to your website, plus Google Search Console and Google Analytics. If you don't have those set up yet, we do it for you.",
  },
  {
    id: 5,
    question: 'Do you write the content?',
    answer: 'Yes. Our larger plans include content writing, and every plan optimises the pages you already have.',
  },
  {
    id: 6,
    question: 'How is the price worked out?',
    answer:
      "It depends on the number of keywords and locations, and how competitive your market is. Share your website in the form and we'll send a plan with a fixed monthly price.",
  },
];

export type SeoCity = 'mumbai' | 'dubai';

export interface SeoCityCopy {
  name: string;
  path: string;
  country: string;
  title: string;
  description: string;
  h1: string;
  sub: string;
  faqs: SeoFaq[];
}

export const SEO_CITIES: Record<SeoCity, SeoCityCopy> = {
  mumbai: {
    name: 'Mumbai',
    path: '/seo-services-mumbai',
    country: 'India',
    title: 'SEO Services in Mumbai: Local, Technical and E-commerce SEO',
    description:
      'SEO for Mumbai businesses from our team in Andheri East: Google Business Profile, local search, technical fixes and content, with clear reports.',
    h1: 'SEO services in Mumbai.',
    sub: 'Local, technical and e-commerce SEO from our team in Andheri East.',
    faqs: [
      {
        id: 101,
        question: 'Can you help my Mumbai business show up on Google Maps?',
        answer:
          'Yes. Our Local plans set up and optimise your Google Business Profile, list you on the directories Mumbai customers use, and add pages for the areas you serve.',
      },
      {
        id: 102,
        question: 'Can we meet in person?',
        answer:
          'Yes. Our office is on Saki Vihar Road in Andheri East, Mumbai. Call us to set a time, or we can start on a video call.',
      },
    ],
  },
  dubai: {
    name: 'Dubai',
    path: '/seo-services-dubai',
    country: 'United Arab Emirates',
    title: 'SEO Services in Dubai: Local, Technical and E-commerce SEO',
    description:
      'SEO for businesses in Dubai and across the UAE: Google Business Profile, local search, technical fixes and content, with clear reports.',
    h1: 'SEO services in Dubai.',
    sub: 'Local, technical and e-commerce SEO for businesses across the UAE.',
    faqs: [
      {
        id: 201,
        question: 'Do you work with businesses in Dubai?',
        answer:
          'Yes. We run SEO for UAE businesses, including Google Business Profile for your Dubai locations, UAE directory listings and pages for the areas you serve.',
      },
      {
        id: 202,
        question: 'How do we work together from Dubai?',
        answer:
          'Over video calls and WhatsApp, with a report on a fixed schedule. You get one point of contact who knows your account.',
      },
    ],
  },
};
