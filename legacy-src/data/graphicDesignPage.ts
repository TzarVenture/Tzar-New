/* Copy shared by the graphic design page (client) and its route file
   (server: metadata and structured data). Plain data only. */

import type { DesignArtName } from '@/legacy-src/components/graphic-design/DesignArt';

export interface DesignCategory {
  id: string;
  label: string;
  lead: string;
  items: { title: string; art: DesignArtName }[];
}

export const DESIGN_CATEGORIES: DesignCategory[] = [
  {
    id: 'logo-branding',
    label: 'Logo and branding',
    lead: 'A logo, colours and type that people recognise, carried onto everything your brand touches.',
    items: [
      { title: 'Logo design', art: 'logo' },
      { title: 'Business cards', art: 'businessCard' },
      { title: 'Letterheads', art: 'letterhead' },
      { title: 'Stationery sets', art: 'stationery' },
      { title: 'Labels', art: 'label' },
      { title: 'Signage', art: 'signage' },
      { title: 'Billboards', art: 'billboard' },
      { title: 'Car and van wraps', art: 'carWrap' },
      { title: 'Trade show booths', art: 'booth' },
    ],
  },
  {
    id: 'web-design',
    label: 'Web design',
    lead: 'Pages, stores and emails designed for screens, ready for your developer or ours.',
    items: [
      { title: 'Website design', art: 'web' },
      { title: 'Landing pages', art: 'landing' },
      { title: 'App screens', art: 'app' },
      { title: 'Icons', art: 'icon' },
      { title: 'WordPress themes', art: 'wordpress' },
      { title: 'Shopify stores', art: 'store' },
      { title: 'WooCommerce stores', art: 'productPage' },
      { title: 'Wix sites', art: 'builder' },
      { title: 'Squarespace sites', art: 'portfolioSite' },
      { title: 'Banner ads', art: 'bannerAd' },
      { title: 'Email campaigns', art: 'email' },
      { title: 'Newsletters', art: 'newsletter' },
    ],
  },
  {
    id: 'print-design',
    label: 'Print design',
    lead: 'Print-ready files with the right bleed, colour and resolution, so the first run comes out right.',
    items: [
      { title: 'Flyers', art: 'flyer' },
      { title: 'Brochures', art: 'brochure' },
      { title: 'Posters', art: 'poster' },
      { title: 'Catalogues', art: 'catalogue' },
      { title: 'Magazines', art: 'magazine' },
      { title: 'Press ads', art: 'advert' },
      { title: 'Newspaper ads', art: 'newspaper' },
      { title: 'Menus', art: 'menu' },
      { title: 'Envelopes', art: 'envelope' },
      { title: 'Postcards', art: 'postcard' },
      { title: 'Stickers', art: 'sticker' },
      { title: 'Resumes', art: 'resume' },
      { title: 'Word templates', art: 'docTemplate' },
      { title: 'Print artwork', art: 'print' },
    ],
  },
  {
    id: 'graphic-design',
    label: 'Graphic design',
    lead: 'Visuals for presentations, social posts, reports and campaigns.',
    items: [
      { title: 'Social and ad graphics', art: 'graphic' },
      { title: 'Presentations', art: 'slides' },
      { title: 'Infographics', art: 'infographic' },
      { title: 'Vector artwork', art: 'vector' },
      { title: 'Photo editing', art: 'photo' },
      { title: '3D renders', art: 'threeD' },
      { title: 'Podcast covers', art: 'podcast' },
      { title: 'Mascots', art: 'mascot' },
    ],
  },
  {
    id: 'product-merchandise',
    label: 'Packaging and merchandise',
    lead: 'Boxes, labels and branded gear for your shelf, your team and your events.',
    items: [
      { title: 'Packaging', art: 'packaging' },
      { title: 'T-shirts', art: 'tshirt' },
      { title: 'Apparel', art: 'apparel' },
      { title: 'Mugs and cups', art: 'mug' },
      { title: 'Bags and totes', art: 'tote' },
      { title: 'Merchandise', art: 'merch' },
    ],
  },
  {
    id: 'art-illustration',
    label: 'Art and illustration',
    lead: 'Drawn by hand for covers, characters, cards and campaigns.',
    items: [
      { title: 'Illustrations', art: 'illustration' },
      { title: 'Characters', art: 'character' },
      { title: 'Book covers', art: 'bookCover' },
      { title: 'eBook covers', art: 'ebook' },
      { title: 'Album covers', art: 'cdCover' },
      { title: 'Invitations', art: 'invitation' },
      { title: 'Greeting cards', art: 'greeting' },
      { title: 'Card design', art: 'cards' },
      { title: 'Art prints', art: 'art' },
      { title: 'Tattoo designs', art: 'tattoo' },
    ],
  },
];

export interface DesignFaq {
  id: number;
  question: string;
  answer: string;
}

export const DESIGN_FAQS: DesignFaq[] = [
  {
    id: 1,
    question: 'How much does graphic design cost?',
    answer:
      'It depends on what you need: a single flyer costs far less than a full brand identity. Tell us what you need and we send a fixed quote before any work starts. The first consultation is free.',
  },
  {
    id: 2,
    question: 'How long does a design take?',
    answer:
      'Single pieces such as a flyer, post or banner usually take a few working days. A logo and brand identity takes longer because it goes through concepts and feedback. You get a timeline with the quote.',
  },
  {
    id: 3,
    question: 'Do I get the source files?',
    answer:
      'Yes. You get the editable source files (Illustrator, Photoshop or Figma), print-ready PDFs and web formats such as SVG and PNG. The final artwork is yours to use.',
  },
  {
    id: 4,
    question: 'How many changes can I ask for?',
    answer:
      'The number of revision rounds is agreed in the quote before we start, so there are no surprises. Most projects are signed off well within it.',
  },
  {
    id: 5,
    question: 'Can you work with our existing brand guidelines?',
    answer:
      'Yes. Send us your guidelines, logo files and fonts and we design within them. If you do not have guidelines yet, we can create them.',
  },
  {
    id: 6,
    question: 'Are your designs ready for print?',
    answer:
      'Yes. Print files are set up in CMYK with bleed and crop marks at the size your printer needs. Tell us the printer’s specs and we match them.',
  },
];
