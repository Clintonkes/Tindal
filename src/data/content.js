import { pexels } from '@/lib/img';

/**
 * Every photo on the site. Each Pexels ID was checked to resolve and to show
 * what its alt text describes.
 */
export const photos = {
  heroBlock: { src: pexels(5071177), alt: 'A row of two-story houses with neatly mown front lawns, young trees and a clean sidewalk edge' },
  twoFamily: { src: pexels(6303131), alt: 'Attached two-family home with a small, freshly cut front lawn beside the front steps' },
  mowerYard: { src: pexels(3999647), alt: 'Red push mower in a narrow fenced backyard, a fresh cut stripe running behind it' },
  mowerWheels: { src: pexels(4162016), alt: 'Low view of a red push mower’s wheels on short, even grass' },
  mowerStripes: { src: pexels(8174996), alt: 'Man pushing a reel mower across a lawn, leaving light and dark stripes' },
  trimmerEdge: { src: pexels(11400229), alt: 'String trimmer cutting grass along a paved edge, clippings flying' },
  trimmerEdge2: { src: pexels(11400230), alt: 'Close view of a string trimmer squaring off the grass line beside pavement' },
  trimmerWorker: { src: pexels(33123333), alt: 'Groundskeeper with a string trimmer working along a fence line' },
  hedgeRound: { src: pexels(24595769), alt: 'Man shaping a rounded evergreen shrub with an electric hedge trimmer' },
  hedgeShears: { src: pexels(38936347), alt: 'Hands with orange-handled shears levelling the top of a hedge' },
  hedgeTall: { src: pexels(7813043), alt: 'Man trimming the top of a tall hedge with a power trimmer held overhead' },
  leafPile: { src: pexels(35224519), alt: 'Pile of raked autumn leaves gathered on a green lawn' },
  leafBlow: { src: pexels(20805905), alt: 'Worker blowing fallen leaves out of planting beds into a pile' },
  raking: { src: pexels(7854124), alt: 'Two people raking fallen leaves off a tree-shaded lawn' },
  soilHands: { src: pexels(15182672), alt: 'Cupped hands holding a scoop of dark, crumbly soil' },
  mulchHand: { src: pexels(7782161), alt: 'Hand pressing into a fresh layer of shredded bark mulch' },
  tulipsMulch: { src: pexels(40528492), alt: 'Red and pink tulips rising from a freshly mulched bed' },
  bedsHouse: { src: pexels(8031873), alt: 'White brick house with fresh black mulch beds, potted shrubs at the door and a crisply edged lawn' },
  ranchLawn: { src: pexels(8031882), alt: 'Single-story house set behind a wide, even front lawn' },
  sodRoll: { src: pexels(5231232), alt: 'Worker kneeling to unroll a strip of new sod onto prepared soil' },
  sodHands: { src: pexels(5231237), alt: 'Hands pushing a roll of fresh sod tight against the last strip' },
  backyardPatio: { src: pexels(7546775), alt: 'Backyard with a covered patio and a level, freshly mown lawn' },
  backyardPavers: { src: pexels(17240696), alt: 'Fenced backyard lawn wrapped around a new paver patio' },
  brickYard: { src: pexels(35289470), alt: 'Narrow backyard with brick walls, a paved terrace and a deep green lawn' },
  dew: { src: pexels(12074287), alt: 'Close view of dew on dense green grass in morning light' },
  blade: { src: pexels(36403186), alt: 'Tall blades of grass beaded with dew' },
  flowers: { src: pexels(29468896), alt: 'Pink and white impatiens filling a summer flower bed' },
  tools: { src: pexels(7655612), alt: 'Hand trowel, rake and work glove laid out on burlap' },
};

export const galleryCategories = ['All', 'Mowing', 'Edges & hedges', 'Beds', 'Cleanups', 'Lawn repair', 'Finished yards'];

export const gallery = [
  { ...photos.heroBlock, category: 'Finished yards', title: 'A block of front lawns', caption: 'Even height house to house, edges cut back off the sidewalk.', shape: 'wide' },
  { ...photos.mowerYard, category: 'Mowing', title: 'Backyard behind the fence', caption: 'Narrow yards get a push mower that fits through the gate.', shape: 'tall' },
  { ...photos.trimmerEdge, category: 'Edges & hedges', title: 'The sidewalk line', caption: 'Grass trimmed back square to the pavement.' },
  { ...photos.bedsHouse, category: 'Beds', title: 'Fresh beds out front', caption: 'Dark mulch, defined bed edges and a clean lawn line.', shape: 'wide' },
  { ...photos.hedgeRound, category: 'Edges & hedges', title: 'Shaped, not sheared flat', caption: 'Rounded evergreens kept to their natural form.' },
  { ...photos.leafPile, category: 'Cleanups', title: 'Fall cleanup', caption: 'Leaves off the lawn before they mat down and smother the grass.' },
  { ...photos.sodRoll, category: 'Lawn repair', title: 'New sod going down', caption: 'Strips staggered like brickwork on graded, loosened soil.', shape: 'tall' },
  { ...photos.mowerStripes, category: 'Mowing', title: 'Stripes, on request', caption: 'Alternating passes leave the light-and-dark finish.', shape: 'tall' },
  { ...photos.backyardPavers, category: 'Finished yards', title: 'Lawn around the patio', caption: 'Grass trimmed tight to every paver.' },
  { ...photos.tulipsMulch, category: 'Beds', title: 'Spring bed refresh', caption: 'Mulch laid around the bulbs, not over them.' },
  { ...photos.hedgeShears, category: 'Edges & hedges', title: 'Hand-finished tops', caption: 'Shears for the last pass on formal hedges.' },
  { ...photos.leafBlow, category: 'Cleanups', title: 'Beds cleared out', caption: 'Leaves blown out of the beds and gathered for bagging.' },
  { ...photos.twoFamily, category: 'Finished yards', title: 'Small yard, sharp finish', caption: 'A front lawn the size of a parking space still gets the full treatment.' },
  { ...photos.sodHands, category: 'Lawn repair', title: 'Tight seams', caption: 'Each roll pushed snug so the seams knit and disappear.' },
  { ...photos.brickYard, category: 'Finished yards', title: 'Walled garden lawn', caption: 'Mown, edged along the brick and blown clean.', shape: 'wide' },
  { ...photos.mowerWheels, category: 'Mowing', title: 'Sharp blades, clean tips', caption: 'A clean cut heals fast; a torn one browns.' },
  { ...photos.soilHands, category: 'Lawn repair', title: 'Starting with the soil', caption: 'Loose, crumbly soil is what new seed and sod need.' },
  { ...photos.raking, category: 'Cleanups', title: 'Under the shade trees', caption: 'Raked by hand where blowers would scatter seed beds.' },
];

export const processSteps = [
  {
    n: '01',
    title: 'Tell us about the yard',
    text: 'Call, text or fill out the quote form. A few details on the property and what you want done is plenty to start.',
  },
  {
    n: '02',
    title: 'Free walk-through',
    text: 'We look at the lawn, the edges, the beds and the access in person, and talk through what the yard needs right now and over the season.',
  },
  {
    n: '03',
    title: 'A clear, written quote',
    text: 'You get one price per visit or per project, with exactly what is included spelled out line by line.',
  },
  {
    n: '04',
    title: 'Your day on the route',
    text: 'Regular yards get a set day of the week. The crew mows, edges, trims and blows every hard surface clean before leaving.',
  },
];

export const values = [
  {
    title: 'Edges make the yard',
    text: 'Most of what people notice from the sidewalk is the line between grass and concrete. We cut it every visit, not every other.',
  },
  {
    title: 'Mow high, cut clean',
    text: 'Cool-season grass in Queens does best kept around three inches and cut with sharp blades. Short scalped lawns burn out by July.',
  },
  {
    title: 'Same day, every week',
    text: 'A route day you can count on, so you are not wondering when the yard will get done before the weekend.',
  },
  {
    title: 'Leave it cleaner',
    text: 'Clippings blown off the walk, the stoop, the driveway and the street side. Gates closed behind us.',
  },
  {
    title: 'Straight answers',
    text: 'If a yard needs seed, not more fertilizer, or shade means grass will struggle, we say so before you spend money on it.',
  },
];

/** FAQ, grouped. Answers avoid anything that still needs confirming with the business. */
export const faqGroups = [
  {
    id: 'getting-started',
    title: 'Getting started',
    items: [
      {
        q: 'What areas do you cover?',
        a: 'We are based on 178th Place in Jamaica and work across Jamaica and the surrounding southeast Queens neighborhoods. If you are not sure whether your street is on a route, call or send a quote request and we will tell you straight away.',
      },
      {
        q: 'Do I need to be home for the walk-through?',
        a: 'Not necessarily. If the front and back yard are reachable through an unlocked gate, we can walk the property and call you afterward. If you would rather be there to point things out, we will set a time that suits you.',
      },
      {
        q: 'How soon can you start?',
        a: 'It depends on how full the route is on your side of the neighborhood. We give you a start date on the call after the walk-through, and one-time projects are usually booked within a couple of weeks.',
      },
      {
        q: 'Is the quote free?',
        a: 'Yes. The walk-through and the written quote cost nothing and you are under no obligation to book.',
      },
    ],
  },
  {
    id: 'regular-mowing',
    title: 'Regular mowing',
    items: [
      {
        q: 'Weekly or every other week: which do I need?',
        a: 'From mid-spring to early summer, cool-season grass grows fast enough that weekly cuts keep it healthiest. Every other week works for slower lawns, shady yards and the hotter stretch of summer when growth slows. We will recommend one on the walk-through.',
      },
      {
        q: 'What height do you mow at?',
        a: 'Around three to three and a half inches for most Queens lawns, which are usually tall fescue, ryegrass and bluegrass mixes. Taller grass shades out weeds and holds moisture through July and August.',
      },
      {
        q: 'Do you bag the clippings?',
        a: 'By default we mulch clippings back into the lawn, which returns nutrients to the soil. If the grass has grown long, or you prefer the clippings removed, we bag them.',
      },
      {
        q: 'What happens when it rains on my day?',
        a: 'Mowing soaking-wet grass tears it and ruts the lawn, so in heavy rain we move you to the next dry day and let you know.',
      },
      {
        q: 'Is edging included every time?',
        a: 'Yes. Every regular visit includes mowing, string trimming along fences and walls, edging along walks and curbs, and blowing clippings off every hard surface.',
      },
    ],
  },
  {
    id: 'seasonal-projects',
    title: 'Seasonal work and projects',
    items: [
      {
        q: 'When should I aerate and overseed?',
        a: 'Late August through September is the best window in New York. The soil is still warm for germination, the air is cooling, and new grass has two months to root before frost. Spring is the second choice.',
      },
      {
        q: 'What do you do in a fall cleanup?',
        a: 'Leaves come off the lawn, out of the beds and away from the fence lines, perennials are cut back where appropriate, and the last mow of the year is done a little shorter. The leaves are bagged for collection.',
      },
      {
        q: 'Should I patch bare spots with seed or sod?',
        a: 'Seed is cheaper and builds a tougher lawn, but needs the right season and steady watering. Sod gives you grass straight away and is the better fix for high-traffic spots, slopes or a yard you need usable fast.',
      },
      {
        q: 'Can you take care of hedges that have grown out of shape?',
        a: 'Usually, yes. Overgrown hedges are cut back in stages so they green back in rather than going bare and woody. We will tell you on the walk-through how many visits it should take.',
      },
    ],
  },
];
