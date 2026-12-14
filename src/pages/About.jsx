import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { ArrowLink, Crumbs, CtaBand, CutMark, Eyebrow, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { photos, values } from '@/data/content';

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description={`${site.name} is a lawn care company based in Jamaica, Queens. How we work, what we care about, and why the edges matter on small city yards.`}
      />

      {/* Typographic hero on light stripes with an offset photo pair. */}
      <section aria-labelledby="about-title" className="stripes-light relative overflow-hidden pb-20 pt-[132px] md:pb-28 md:pt-[168px]">
        <div className="frame">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <h1 id="about-title" className="mt-8 max-w-5xl text-poster">
            Lawn care for the blocks <span className="text-fern">we work on every week.</span>
          </h1>
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <p className="text-[1.2rem] leading-relaxed text-loam lg:col-span-5 lg:pt-6">
              {site.name} looks after front yards, backyards and the grass strip by the curb across Jamaica and southeast Queens. We keep it simple:
              a set day, a sharp finish, and honest advice about what your yard actually needs.
            </p>
            <div className="relative grid grid-cols-5 gap-4 lg:col-span-7">
              <Reveal className="col-span-3">
                <Img {...photos.mowerStripes} sizes="(min-width:1024px) 30vw, 60vw" className="clip-cut-lg aspect-[3/4] w-full" priority />
              </Reveal>
              <Reveal delay={120} className="col-span-2 mt-16">
                <Img {...photos.hedgeShears} sizes="(min-width:1024px) 20vw, 40vw" className="clip-cut aspect-[3/4] w-full" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* The story: editorial columns with a pull quote. */}
      <section aria-labelledby="story-title" className="py-24 md:py-32">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow className="text-muted">The idea</Eyebrow>
            <h2 id="story-title" className="mt-5 text-title">
              Small yards deserve the same care as big ones.
            </h2>
          </Reveal>
          <Reveal delay={100} className="space-y-6 text-[1.1rem] leading-relaxed text-muted lg:col-span-5">
            <p>
              Plenty of lawn crews treat a city lot as a quick stop between bigger jobs: run the mower over it, skip the edges, leave the clippings on
              the walk. On a Queens block, where every yard sits a few feet from the sidewalk and next to the neighbors, that shows.
            </p>
            <p>
              Tindal Holdings was set up the other way round. The routes are built around the homes of Jamaica and southeast Queens: two-family
              houses with a patch of lawn by the stoop, detached homes with a real backyard behind the chain-link, corner lots with long stretches of
              sidewalk to edge.
            </p>
            <p>
              Each visit follows the same order: edge, mow, trim, clean. The grass stays at a height that keeps it green through August. Hedges get
              shaped, not hacked. And when a yard needs something we do not think is worth your money, we tell you.
            </p>
          </Reveal>
          <Reveal delay={200} className="lg:col-span-3">
            <figure className="border-l-4 border-fern pl-6">
              <blockquote className="font-display text-[1.6rem] font-bold leading-tight tracking-[-0.02em]">
                “Edge, mow, trim, clean. In that order, every visit.”
              </blockquote>
              <figcaption className="mt-4 text-[0.92rem] text-muted">The Tindal visit, in one line</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Values: a big numbered grid on loam. */}
      <section aria-labelledby="values-title" className="on-dark py-24 md:py-32">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <Eyebrow className="text-haze">What we care about</Eyebrow>
              <h2 id="values-title" className="mt-5 text-headline">
                Five things we will not cut corners on.
              </h2>
            </div>
            <CutMark className="h-16 w-24" />
          </div>
          <ol className="mt-16 grid gap-x-10 gap-y-0 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 100} className={`border-t border-rule-dark py-9 ${i === values.length - 1 ? 'md:col-span-2' : ''}`}>
                <div className="flex gap-6">
                  <span className="num w-12 shrink-0 text-[1.15rem] text-sprout">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-[1.6rem] leading-tight tracking-[-0.02em]">{v.title}</h3>
                    <p className="mt-3 max-w-lg text-haze">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Where we work: a short local section, not a service-area page. */}
      <section aria-labelledby="where-title" className="py-24 md:py-32">
        <div className="frame grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Img {...photos.brickYard} sizes="(min-width:1024px) 45vw, 100vw" className="clip-cut-lg aspect-[5/4] w-full" />
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow className="text-muted">Home base</Eyebrow>
            <h2 id="where-title" className="mt-5 text-title">
              Based on 178th Place, working the streets around it.
            </h2>
            <p className="mt-6 text-[1.1rem] text-muted">
              Keeping routes close means less time in traffic and more time on your yard. If you are in Jamaica or the neighborhoods around it in
              southeast Queens, there is a good chance a crew is already on your street during the week.
            </p>
            <address className="chamfer mt-8 p-6 not-italic" style={{ '--c': '#F7F8F3', '--cut': '16px' }}>
              <p className="font-display text-[1.15rem] font-bold">{site.name}</p>
              <p className="mt-1 text-muted">
                {site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}
              </p>
              <ArrowLink to={site.mapsUrl} external className="mt-4 text-loam decoration-fern hover:text-fern">
                Open in Google Maps
              </ArrowLink>
            </address>
          </Reveal>
        </div>
      </section>

      <CtaBand variant="loam" title="Want to see how we would handle your yard?" text="Book a free walk-through of the yard. You get a written quote afterward, with no obligation to book." />
    </>
  );
}
