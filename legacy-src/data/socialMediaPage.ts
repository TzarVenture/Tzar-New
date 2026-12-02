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
    text: 'More of the right followers, on the right platforms.',
    art: 'growth',
  },
  {
    title: 'Engagement',
    text: 'Posts people want to like, comment on and share.',
    art: 'engagement',
  },
  {
    title: 'Website traffic',
    text: 'Clicks to your site from people ready to buy.',
    art: 'traffic',
  },
  {
    title: 'Retargeting',
    text: 'Ads that bring past customers back to buy again.',
    art: 'retarget',
  },
  {
    title: 'Collaborations',
    text: 'Brand and creator partners who bring new followers.',
    art: 'collab',
  },
  {
    title: 'Video ads and live video',
    text: 'Reels, video ads and lives that build trust.',
    art: 'video',
  },
];

export const SMM_BENEFITS: SocialItem[] = [
  {
    title: 'More people know your brand',
    text: 'Your name in front of new people every day.',
    art: 'awareness',
  },
  {
    title: 'Customers stay loyal',
    text: 'Regular conversation that builds trust.',
    art: 'loyalty',
  },
  {
    title: 'Honest feedback',
    text: 'Comments and reviews show what to improve.',
    art: 'feedback',
  },
  {
    title: 'A list of future customers',
    text: 'Followers who become paying customers.',
    art: 'leads',
  },
];

export const SMM_PRACTICES: SocialItem[] = [
  {
    title: 'One brand, every platform',
    text: 'The same look and voice on every platform.',
    art: 'brandImage',
  },
  {
    title: 'Promoting your content',
    text: 'Every new blog post and page shared with your followers.',
    art: 'contentPromo',
  },
  {
    title: 'Sharing useful links',
    text: 'Helpful articles from others that give people a reason to follow.',
    art: 'curated',
  },
  {
    title: 'Watching competitors',
    text: 'We track what works for them and do it better.',
    art: 'competitors',
  },
  {
    title: 'Facebook',
    text: 'A well-run business page, backed by low-cost ads.',
    art: 'facebook',
  },
  {
    title: 'YouTube',
    text: 'Useful how-to videos that rank in Google and YouTube search.',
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
