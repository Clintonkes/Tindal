import { Link } from 'react-router-dom';
import { Callout, HeightTable } from '@/components/PostParts';

/* Journal article bodies, keyed by slug. Rendered inside .prose-tindal. */

export const postBodies = {
  'mowing-height-one-third-rule': () => (
    <>
      <p>
        Every July the same thing happens on blocks across southeast Queens: lawns that looked thick in May turn straw-colored, crabgrass shows up
        in the thin spots, and the sprinkler starts running every evening. Most of that damage starts months earlier, with a mower set too low.
      </p>
      <p>
        The fix costs nothing. Raise the deck, mow a little more often, and follow one rule that turf scientists have repeated for decades.
      </p>

      <h2>The one-third rule</h2>
      <p>
        <strong>Never cut off more than one third of the grass blade in a single mowing.</strong> If you want the lawn to sit at three inches, mow
        it when it reaches four and a half, not six.
      </p>
      <p>
        Grass makes its food in the leaf. Take off too much at once and the plant has to pull stored energy out of its roots to regrow, so the
        roots get shallower. Shallow roots dry out faster, which is exactly why a scalped lawn browns first in a heat wave.
      </p>
      <Callout title="The quick math">
        <p>Target height × 1.5 = the height at which it is time to mow.</p>
        <p>Keep it at 3 in → mow at 4½ in. Keep it at 3½ in → mow at about 5¼ in.</p>
      </Callout>

      <h2>Why higher is better here</h2>
      <p>
        Lawns in Queens are almost all cool-season grasses: tall fescue, Kentucky bluegrass, perennial ryegrass, and fine fescues in the shady spots.
        They grow hard in spring and fall and struggle through the hottest weeks of summer. Taller grass helps them through it in three ways:
      </p>
      <ul>
        <li>
          <strong>Deeper roots.</strong> Leaf height and root depth track each other. A deeper root zone reaches moisture that a short lawn cannot.
        </li>
        <li>
          <strong>Shaded soil.</strong> A taller canopy keeps the soil surface cooler and slows evaporation.
        </li>
        <li>
          <strong>Fewer weeds.</strong> Crabgrass seed needs light on the soil to germinate. A dense, tall lawn simply blocks it.
        </li>
      </ul>
      <HeightTable />
      <p>
        If you do not know what your lawn is, three inches is a safe middle for almost any Queens yard, nudged up to three and a half or four
        inches from late June through August.
      </p>

      <h2>Sharp blades matter as much as height</h2>
      <p>
        Look closely at the tips of the grass a day after mowing. Clean, square tips mean a sharp blade. Ragged, shredded tips that turn white or
        tan mean the mower is tearing the grass instead of cutting it. Torn tips lose more water and give disease an easy way in. A blade that is
        sharpened a few times a season makes the whole lawn look greener from the sidewalk.
      </p>

      <h2>Leave the clippings</h2>
      <p>
        When you follow the one-third rule, the clippings are short enough to fall down between the blades and break down within days. They return
        nitrogen to the soil, and they do not cause thatch: thatch is built from roots and stems, not leaf clippings. Bag clippings only when the
        grass got away from you and they would sit in clumps on top of the lawn.
      </p>

      <h2>Got behind? Come down in stages</h2>
      <p>
        After a vacation or a rainy stretch, the temptation is to cut the lawn straight back to where it was. Instead, take a third off, wait a few
        days, and take another third. It looks a little shaggy for a week; it saves the lawn from a scalp that can take a month to recover.
      </p>

      <h2>The exception: the last mow of the year</h2>
      <p>
        In late fall, once growth has slowed, the final cut can drop to around two and a half inches. Shorter grass going into winter is less likely
        to mat down under leaves and snow, which helps prevent snow mold in spring.
      </p>

      <Callout title="Mowing checklist">
        <p>☐ Deck set to about 3 in (3½ – 4 in in midsummer)</p>
        <p>☐ Mow when the grass is half again as tall as your target</p>
        <p>☐ Blade sharpened at least two or three times a season</p>
        <p>☐ Clippings left on the lawn unless they clump</p>
        <p>☐ Change mowing direction each time</p>
        <p>☐ Skip the soaking-wet days</p>
      </Callout>
      <p>
        That is exactly how we mow on our weekly routes. If you would rather hand it off, see{' '}
        <Link to="/services/mowing-edging">mowing &amp; edging</Link> or <Link to="/quote">get a quote</Link>.
      </p>
    </>
  ),

  'september-aeration-overseeding': () => (
    <>
      <p>
        If your lawn came out of summer thin, patchy or worn down to dirt where the kids and the dog run, the next six weeks matter more than the
        rest of the year combined. In the New York area, late August through September is the best time to aerate and overseed a cool-season lawn,
        and it is not close.
      </p>

      <h2>Why fall beats spring</h2>
      <ul>
        <li>
          <strong>The soil is still warm.</strong> Seed germinates faster in warm soil, and in September the ground holds summer heat long after the
          air has cooled.
        </li>
        <li>
          <strong>The air is cooling.</strong> Seedlings are not fighting July heat the moment they sprout.
        </li>
        <li>
          <strong>Less competition.</strong> Crabgrass and other summer annuals are finishing their life cycle and die off with the first frost,
          leaving room for new grass.
        </li>
        <li>
          <strong>Time to root.</strong> Seed down by mid to late September has roughly two months to establish before the ground freezes, and
          another cool spring after that to thicken up before summer.
        </li>
      </ul>
      <p>
        Spring seeding works, but new grass has only a few months before its first summer, and spring crabgrass preventers can stop grass seed from
        germinating too.
      </p>

      <h2>Why aerate first</h2>
      <p>
        Queens yards take a beating: foot traffic, kids, dogs, parked trash cans, and soil that was often compacted during construction. Compacted
        soil keeps air, water and roots out. A core aerator pulls finger-sized plugs of soil out of the ground every few inches, which relieves the
        compaction and gives each seed a pocket of loose soil to fall into.
      </p>
      <p>
        <strong>Core aeration, not spike aeration.</strong> Spikes push holes into the soil and can pack the sides tighter. Coring removes soil,
        which is what actually relieves compaction.
      </p>

      <h2>The steps</h2>
      <ol>
        <li>
          <strong>Mow lower than usual</strong>, to around two inches, and bag the clippings this once, so seed can reach the soil.
        </li>
        <li>
          <strong>Aerate when the soil is moist</strong>, not soaked and not bone dry. A day after a good rain or a deep watering is ideal. Make two
          passes on heavily compacted areas.
        </li>
        <li>
          <strong>Overseed</strong> with a cool-season mix suited to the spot: mostly tall fescue for sunny yards, fine fescues for shade under street
          trees. Spread half the seed in one direction and half at right angles.
        </li>
        <li>
          <strong>Leave the plugs.</strong> They crumble back into the lawn in a week or two and act as a light top-dressing for the seed.
        </li>
        <li>
          <strong>Water lightly and often.</strong> The top inch of soil needs to stay moist until the seed germinates. That usually means short
          waterings once or twice a day for the first two to three weeks, then fewer, deeper waterings as the grass fills in.
        </li>
        <li>
          <strong>Hold the first mow</strong> until the new grass reaches three and a half to four inches, and use a sharp blade so seedlings are cut,
          not pulled.
        </li>
      </ol>

      <Callout title="A note on fertilizer in New York">
        <p>
          New York’s nutrient runoff law limits lawn fertilizer that contains phosphorus. It is allowed when you are establishing a new lawn or when
          a soil test shows the soil needs it. No lawn fertilizer may be applied between December 1 and April 1, and any that lands on a sidewalk
          or driveway should be swept back up, not hosed into the street.
        </p>
        <p>If you are not sure what your soil needs, a soil test is inexpensive and takes the guesswork out.</p>
      </Callout>

      <h2>What to expect</h2>
      <p>
        Perennial ryegrass is usually up in about a week, tall fescue in one to two weeks, and Kentucky bluegrass can take three weeks or more. The
        lawn will look patchy and uneven for a while, which is normal. By late October, the new grass should be blending in, and the real payoff
        shows the following May.
      </p>

      <h2>Mistakes that waste the seed</h2>
      <ul>
        <li>Letting the soil dry out for a day during germination. Seedlings that dry out do not come back.</li>
        <li>Seeding too late. Grass that sprouts in late October often does not survive its first winter.</li>
        <li>Raking leaves hard over new grass. Use a light touch or a blower on low.</li>
        <li>Using a crabgrass preventer at the same time. It stops grass seed as well as weeds.</li>
      </ul>

      <p>
        We run aeration and overseeding through September each year. See <Link to="/services/aeration-overseeding">aeration &amp; overseeding</Link>{' '}
        or <Link to="/quote">request a quote</Link> to get on the schedule.
      </p>
    </>
  ),
};
