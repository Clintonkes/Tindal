import { postSlugs } from '@/config/site';
import { photos } from './content';

/** Journal post metadata. Bodies live in postBodies.jsx, keyed by slug. */
export const posts = [
  {
    slug: 'september-aeration-overseeding',
    title: 'Why September is the month to aerate and overseed',
    excerpt:
      'Warm soil, cooling air and two months before frost: the short window when a thin Queens lawn can be rebuilt for the cost of seed. Here is how to use it.',
    date: '2026-08-18',
    readMinutes: 7,
    topic: 'Seasonal',
    photo: photos.soilHands,
  },
  {
    slug: 'mowing-height-one-third-rule',
    title: 'Mow high: the one-third rule for Queens lawns',
    excerpt:
      'The cheapest fix for a lawn that browns out every July is not fertilizer or more water. It is raising the mower deck and following one simple rule.',
    date: '2026-05-12',
    readMinutes: 6,
    topic: 'Mowing',
    photo: photos.mowerWheels,
  },
];

if (import.meta.env.DEV && [...posts.map((p) => p.slug)].sort().join() !== [...postSlugs].sort().join()) {
  console.warn('posts.js and postSlugs in site.js are out of sync');
}

export const postBySlug = (slug) => posts.find((p) => p.slug === slug);
