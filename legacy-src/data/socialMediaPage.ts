/* Copy shared by the social media marketing page (client) and its route
   file (server: metadata and structured data). Plain data only. */

import type { SocialArtName } from '@/legacy-src/components/social-media/SocialArt';

export interface SocialItem {
  title: string;
  text: string;
  art: SocialArtName;
}

// What every campaign is built to do (from the original page)
export const SMM_GOALS: SocialItem[] = [
  {
    title: 'Audience growth',
    text: 'More of the right followers on the platforms that matter to your business.',
    art: 'growth',
  },
  {
    title: 'Engagement',
    text: 'Content your audience wants to like, comment on and share, posted where they will see it.',
    art: 'engagement',
  },
  {
    title: 'Website traffic',
    text: 'More clicks through to your website from people who are ready to buy.',
    art: 'traffic',
  },
  {
    title: 'Retargeting',
    text: 'Ads that bring existing customers and followers back to buy again.',
    art: 'retarget',
  },
  {
    title: 'Collaborations',
    text: 'Partnerships with brands and creators who put you in front of new followers.',
    art: 'collab',
  },
  {
    title: 'Video ads and live video',
    text: 'Reels, video ads and live sessions that build trust in real time.',
    art: 'video',
  },
];

export const SMM_BENEFITS: SocialItem[] = [
  {
    title: 'More people know your brand',
    text: 'Posts, reels and stories put your name and image in front of new people every day.',
    art: 'awareness',
  },
  {
    title: 'Customers stay loyal',
    text: 'Regular, friendly conversation builds trust in your brand, products and team.',
    art: 'loyalty',
  },
  {
    title: 'Honest feedback',
    text: 'Comments, reviews and messages tell you what customers think, so you can improve.',
    art: 'feedback',
  },
  {
    title: 'A list of future customers',
    text: 'Followers and enquiries become a base of people you can turn into paying customers.',
    art: 'leads',
  },
];

export const SMM_PRACTICES: SocialItem[] = [
  {
    title: 'One brand, every platform',
    text: 'Each platform has its own style, but your brand should feel the same everywhere, whether it is friendly, fun or trustworthy. We keep your look and voice consistent across all of them.',
    art: 'brandImage',
  },
  {
    title: 'Promoting your content',
    text: 'Social media is the fastest way to get your new blog posts and pages read. Once you have a loyal following, every new piece reaches them straight away, and good content brings in more followers.',
    art: 'contentPromo',
  },
  {
    title: 'Sharing useful links',
    text: 'Not everything you post has to be yours. Sharing helpful articles from other sources gives your audience more reasons to follow you.',
    art: 'curated',
  },
  {
    title: 'Watching competitors',
    text: 'We track what your competitors post and which of it works, then use those lessons to do better for you.',
    art: 'competitors',
  },
  {
    title: 'Facebook',
    text: 'We set up and run your Facebook business page with a clear layout, strong visuals and a light, friendly tone, and pair it with cost-effective ads to reach more people.',
    art: 'facebook',
  },
  {
    title: 'YouTube',
    text: 'YouTube is the biggest place to share video. Rather than chasing viral hits, we make useful how-to videos that rank well in Google and YouTube search.',
    art: 'youtube',
  },
];

export interface SocialFaq {
  id: number;
  question: string;
  answer: string;
}

export const SMM_FAQS: SocialFaq[] = [
  {
    id: 1,
    question: 'Which social media platforms do you manage?',
    answer:
      'Instagram, Facebook, LinkedIn and YouTube. We recommend the ones your customers actually use rather than trying to be everywhere.',
  },
  {
    id: 2,
    question: 'How much does social media marketing cost?',
    answer:
      'It depends on the platforms, how often you post and whether you run paid ads. Tell us your goals and we send a fixed monthly quote. The first strategy call is free.',
  },
  {
    id: 3,
    question: 'Do you create the posts and reels?',
    answer:
      'Yes. Our team plans, writes and designs the posts, carousels and reels, and shoots or edits video where needed. You approve everything before it goes live.',
  },
  {
    id: 4,
    question: 'Do you run paid ads as well?',
    answer:
      'Yes. We run Meta and LinkedIn ads for reach, traffic, leads and retargeting, alongside your regular posts.',
  },
  {
    id: 5,
    question: 'How soon will I see results?',
    answer:
      'Paid ads can bring traffic and enquiries within days. Organic growth in followers and engagement builds over a few months of regular posting.',
  },
  {
    id: 6,
    question: 'How will I know it is working?',
    answer:
      'You get a monthly report on reach, engagement, followers, website clicks and leads, with what we plan to do next.',
  },
];
