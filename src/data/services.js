import { Flower2, Leaf, Scissors, Sprout, SquareStack, Waves } from 'lucide-react';
import { serviceSlugs } from '@/config/site';
import { photos } from './content';

/**
 * Services, in display order. `slug` must match serviceSlugs in
 * src/config/site.js (used by the sitemap).
 */
export const services = [
  {
    slug: 'mowing-edging',
    name: 'Mowing & edging',
    icon: Waves,
    short: 'Weekly or every-other-week cuts with edging, trimming and blow-off on every visit.',
    lede: 'The weekly visit that keeps a Queens yard looking looked-after: mown at the right height, edged sharp and left clean.',
    photo: photos.mowerYard,
    detailPhoto: photos.trimmerEdge2,
    season: 'April – November',
    cadence: 'Weekly or every other week',
    idealFor: 'Front yards, backyards, side strips and the grass between the sidewalk and the curb.',
    includes: [
      'Mowing at around 3 to 3½ inches, adjusted for season and shade',
      'Edging along sidewalks, driveways, curbs and walkways',
      'String trimming along fences, walls, posts and beds',
      'Clippings blown off the walk, stoop, driveway and street side',
      'Clippings mulched back into the lawn, or bagged on request',
    ],
    steps: [
      { title: 'Edge first', text: 'Hard edges are cut before mowing so the mower picks up the trimmings.' },
      { title: 'Mow', text: 'Sharp blades, alternating direction from week to week so the grass stands upright.' },
      { title: 'Trim', text: 'Line trimmer around everything the mower cannot reach.' },
      { title: 'Clean', text: 'Every hard surface blown clear, gates latched behind us.' },
    ],
    goodToKnow: [
      'We never take more than a third of the blade in one cut. After a missed week, the lawn comes down over two visits.',
      'Grass is skipped on soaking-wet days to avoid ruts and torn blades.',
      'Stripes are available on request on lawns big enough to show them.',
    ],
  },
  {
    slug: 'hedges-shrubs',
    name: 'Hedges & shrubs',
    icon: Scissors,
    short: 'Privet, boxwood, yew and arborvitae trimmed to shape, with all clippings hauled off.',
    lede: 'Hedges that look shaped rather than chopped, along the fence, the front walk or the property line.',
    photo: photos.hedgeRound,
    detailPhoto: photos.hedgeTall,
    season: 'Late spring and again in late summer',
    cadence: 'One or two trims a season, or added to your route',
    idealFor: 'Privet hedges, boxwood borders, foundation shrubs, yews and arborvitae.',
    includes: [
      'Trimming to a clean, even shape with power trimmers and hand shears',
      'Tops kept slightly narrower than the base so the bottom stays green',
      'Shrubs pulled back off windows, walkways and the sidewalk',
      'Clippings raked out of beds and hauled away',
    ],
    steps: [
      { title: 'Set the line', text: 'We agree the height and width with you before the first cut.' },
      { title: 'Shape', text: 'Power trimmer for the bulk, shears for corners and tops.' },
      { title: 'Check', text: 'Step back to the sidewalk and fix anything uneven.' },
      { title: 'Clear', text: 'Clippings shaken out of the hedge, beds raked, walk blown.' },
    ],
    goodToKnow: [
      'Overgrown hedges are brought back over a season or two, not in one hard cut that leaves them bare.',
      'Trimming is timed around nesting birds in spring; we check before cutting into a dense hedge.',
    ],
  },
  {
    slug: 'seasonal-cleanups',
    name: 'Spring & fall cleanups',
    icon: Leaf,
    short: 'Leaves, sticks and winter debris cleared from lawns and beds, bagged and ready for collection.',
    lede: 'The two visits that bookend the season: one to wake the yard up, one to put it to bed properly.',
    photo: photos.leafPile,
    detailPhoto: photos.leafBlow,
    season: 'March – April and October – December',
    cadence: 'One-time, or one in spring and one in fall',
    idealFor: 'Any yard with trees nearby, and anyone starting regular mowing for the year.',
    includes: [
      'Leaves and debris raked and blown off the lawn, beds and fence lines',
      'Perennials and ornamental grasses cut back at the right time of year',
      'Beds cleared of leaves so crowns do not rot',
      'A final, slightly lower mow in fall to keep snow mold down',
      'Everything bagged and set out for collection',
    ],
    steps: [
      { title: 'Clear', text: 'Leaves out of beds, corners and along fences first.' },
      { title: 'Gather', text: 'Lawn raked or blown, depending on how soft the ground is.' },
      { title: 'Cut back', text: 'Perennials, grasses and dead growth trimmed.' },
      { title: 'Bag', text: 'Leaves and debris bagged; walks and street side blown clean.' },
    ],
    goodToKnow: [
      'Leaves left on the lawn over winter mat down and kill the grass beneath. One late cleanup after the oaks drop is often worth it.',
      'Spring cleanup is a good time to look at bare patches and book seed or sod.',
    ],
  },
  {
    slug: 'aeration-overseeding',
    name: 'Aeration & overseeding',
    icon: Sprout,
    short: 'Core aeration and fresh seed to thicken thin, compacted lawns, best done in September.',
    lede: 'The single best thing you can do for a thin Queens lawn: open up the soil and get new grass into it.',
    photo: photos.soilHands,
    detailPhoto: photos.dew,
    season: 'Late August – October (best), or April – May',
    cadence: 'Once a year, or every other year for healthy lawns',
    idealFor: 'Thin, patchy or compacted lawns, yards with kids and dogs, lawns that browned out over summer.',
    includes: [
      'Core aeration across the lawn, pulling plugs of soil to relieve compaction',
      'Overseeding with a cool-season mix suited to sun or shade',
      'Extra seed worked into bare and thin patches',
      'Watering instructions for the first three weeks',
    ],
    steps: [
      { title: 'Mow short', text: 'The lawn is cut lower than usual so seed reaches the soil.' },
      { title: 'Aerate', text: 'A core aerator pulls thousands of plugs across the yard.' },
      { title: 'Seed', text: 'Seed is spread in two directions for even coverage.' },
      { title: 'Water', text: 'You keep the top inch moist while it germinates. We tell you exactly how.' },
    ],
    goodToKnow: [
      'Leave the soil plugs on the lawn: they break down in a week or two and top-dress the new seed.',
      'Mowing is paused or raised on overseeded lawns until the new grass is established.',
    ],
  },
  {
    slug: 'beds-mulch',
    name: 'Beds & mulch',
    icon: Flower2,
    short: 'Beds weeded, re-edged and topped with fresh mulch, at a depth that helps plants.',
    lede: 'Clean, defined beds are what make a small front yard look finished. This is where curb appeal lives.',
    photo: photos.bedsHouse,
    detailPhoto: photos.mulchHand,
    season: 'April – June, with a fall top-up',
    cadence: 'Once or twice a year, plus weeding on your route',
    idealFor: 'Foundation beds, tree pits, front-walk borders and the planting strip by the fence.',
    includes: [
      'Hand weeding and clearing of old debris',
      'A crisp spade-cut edge between the bed and the lawn',
      'Fresh mulch at two to three inches, kept off stems and trunks',
      'Black, brown or natural mulch to suit the house',
    ],
    steps: [
      { title: 'Weed', text: 'Weeds pulled by the root, debris cleared.' },
      { title: 'Edge', text: 'A clean trench cut along every lawn-side bed edge.' },
      { title: 'Mulch', text: 'Spread evenly, pulled back from stems and the house.' },
      { title: 'Finish', text: 'Lawn and walks blown clean of stray mulch.' },
    ],
    goodToKnow: [
      'No mulch volcanoes: mulch piled against tree trunks invites rot and pests.',
      'Two to three inches is plenty. Deeper layers can starve roots of air.',
    ],
  },
  {
    slug: 'sod-lawn-repair',
    name: 'Sod & lawn repair',
    icon: SquareStack,
    short: 'Bare spots, dog patches and worn-out yards brought back with fresh sod or seed.',
    lede: 'For the yard that is more dirt than grass. New sod gives you a usable lawn in weeks, not seasons.',
    photo: photos.sodRoll,
    detailPhoto: photos.sodHands,
    season: 'April – June and September – October',
    cadence: 'Project work, quoted per job',
    idealFor: 'Bare or patchy yards, dog runs, spots damaged by construction, a lawn being started over.',
    includes: [
      'Removal of dead turf, weeds and debris',
      'Soil loosened, levelled and amended where needed',
      'Fresh sod laid in staggered rows with tight seams, or seed for smaller patches',
      'Rolled for good soil contact, with a clear watering plan',
    ],
    steps: [
      { title: 'Strip', text: 'Old turf and weeds removed down to soil.' },
      { title: 'Grade', text: 'Soil loosened and levelled so water runs away from the house.' },
      { title: 'Lay', text: 'Sod laid like brickwork, seams pushed tight.' },
      { title: 'Roll & water', text: 'Rolled for contact, then soaked on day one.' },
    ],
    goodToKnow: [
      'New sod needs daily watering for roughly two weeks, then tapering off as it roots.',
      'Stay off new sod for about two to three weeks, and hold off on the first mow until it is rooted.',
    ],
  },
];

if (import.meta.env.DEV) {
  const slugs = services.map((s) => s.slug).join();
  if (slugs !== serviceSlugs.join()) console.warn('services.js and serviceSlugs in site.js are out of sync');
}

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);

