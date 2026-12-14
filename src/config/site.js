/**
 * Tindal Holdings LLC: single source of truth.
 * Business details, brand colours, fonts, navigation and form settings live
 * here. tailwind.config.js and vite.config.js import this file too, so a
 * change here flows through the whole site (plus sitemap and JSON-LD) on the
 * next build. Keep this file free of imports: Node loads it at build time.
 */

export const site = {
  name: 'Tindal Holdings LLC',
  shortName: 'Tindal',
  legalName: 'Tindal Holdings LLC',
  industry: 'Lawn care',
  tagline: 'Lawn care for Jamaica and southeast Queens',
  promise: 'Tight edges, clean lines and a yard that looks cared for every week of the season.',
  description:
    'Tindal Holdings LLC is a lawn care company in Jamaica, Queens: mowing and edging, hedge and shrub care, spring and fall cleanups, aeration and overseeding, beds and mulch, and sod and lawn repair for front yards, backyards and small properties across southeast Queens.',

  phone: '+1 (347) 777-3497',
  phoneDisplay: '(347) 777-3497',
  phoneHref: 'tel:+13477773497',
  smsHref: 'sms:+13477773497',

  email: 'htindalllc@gmail.com',
  get emailHref() {
    return `mailto:${this.email}`;
  },

  address: {
    street: '12021 178th Pl',
    city: 'Jamaica',
    region: 'NY',
    postal: '11434',
    country: 'US',
    borough: 'Queens',
  },
  // Approximate position of 178th Pl, Jamaica 11434. Used for JSON-LD only.
  geo: { lat: 40.6858, lng: -73.7688 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12021+178th+Pl+Jamaica+NY+11434',
  timeZone: 'America/New_York',
  areaServed: ['Jamaica, Queens, NY', 'Southeast Queens, NY'],

  /** Office and phone hours. */
  hours: [
    { label: 'Monday – Friday', short: 'Mon–Fri', days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], open: '07:00', close: '18:00', value: '7:00 am – 6:00 pm' },
    { label: 'Saturday', short: 'Sat', days: ['Sa'], open: '08:00', close: '14:00', value: '8:00 am – 2:00 pm' },
    { label: 'Sunday', short: 'Sun', days: ['Su'], open: null, close: null, value: 'Closed' },
  ],

  announcement: {
    id: 'tindal-season-v1',
    text: 'Weekly and every-other-week mowing routes are filling for the season.',
    linkLabel: 'Reserve a spot',
    href: '/quote',
  },

  /** Brand palette. Tailwind utilities use these names (bg-fog, text-fern…). */
  colors: {
    loam: '#1C1B17', // ink: text and dark sections
    fog: '#ECEEE5', // canvas: page background
    fern: '#23483A', // deep primary: links, secondary buttons, feature panels
    straw: '#D8C9A0', // warm secondary surface
    orange: '#F25A1E', // the bold accent (mower orange): primary buttons, motif. Never text on light.
  },

  fonts: {
    display: 'Bricolage Grotesque',
    body: 'Instrument Sans',
    googleHref:
      'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:ital,wght@0,400..700;1,400..600&display=swap',
  },

  /** Primary navigation (desktop pill and mobile overlay). */
  nav: [
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Journal', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],

  footerNav: [
    {
      heading: 'Lawn care',
      links: [
        { label: 'All services', href: '/services' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Get a quote', href: '/quote' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About Tindal', href: '/about' },
        { label: 'Gallery', href: '/gallery' },
        { label: 'Journal', href: '/blog' },
      ],
    },
    {
      heading: 'Help',
      links: [
        { label: 'FAQ', href: '/faq' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ],

  formSettings: {
    /** How long the placeholder submit function "sends" for, in ms. */
    simulatedDelayMs: 1200,
    minMessageLength: 15,
    referencePrefix: 'TDL',
    replyPromise: 'Messages are answered within one business day.',
    quoteReplyPromise: 'Expect a call or text within one business day to set up a free walk-through of the yard.',
  },

  deploy: {
    // GitHub Pages project path. The router and public/404.html use this so
    // one build works at https://clintonkes.github.io/Tindal/ and at the root
    // of a custom domain.
    repoBase: 'Tindal',
    githubUrl: 'https://clintonkes.github.io/Tindal',
    // Canonical origin for meta tags and sitemap once a custom domain exists,
    // e.g. 'https://tindalholdings.com'. Empty: the github.io URL is used.
    domain: '',
  },
};

/** Service slugs, shared with src/data/services.js and the sitemap. */
export const serviceSlugs = [
  'mowing-edging',
  'hedges-shrubs',
  'seasonal-cleanups',
  'aeration-overseeding',
  'beds-mulch',
  'sod-lawn-repair',
];

/** Journal post slugs, shared with src/data/posts.js and the sitemap. */
export const postSlugs = ['mowing-height-one-third-rule', 'september-aeration-overseeding'];

/** Every public route, used by the sitemap generator in vite.config.js. */
export const routes = [
  '/',
  '/about',
  '/services',
  ...serviceSlugs.map((s) => `/services/${s}`),
  '/pricing',
  '/gallery',
  '/faq',
  '/blog',
  ...postSlugs.map((s) => `/blog/${s}`),
  '/quote',
  '/contact',
];
