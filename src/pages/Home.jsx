import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { AccordionItem } from '@/components/Accordion';
import { ArrowLink, CtaBand, CutMark, Eyebrow, QuoteButtons, Reveal, SectionHead } from '@/components/ui';
import { site } from '@/config/site';
import { faqGroups, gallery, photos, processSteps } from '@/data/content';
import { services } from '@/data/services';
import { useOpenNow } from '@/lib/hooks';

function Hero() {
  const { open, today } = useOpenNow(site.hours, site.timeZone);
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-fog pt-[120px] lg:min-h-[44rem] lg:pt-0">
      {/* Photo with a diagonal cut along its left edge, bleeding to the right of the viewport. */}
      <div className="relative h-[19rem] xs:h-[23rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%]">
        <div className="absolute inset-0 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_100%,0_88%)] lg:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]">
          <Img {...photos.heroBlock} priority sizes="(min-width:1024px) 56vw, 100vw" className="settle h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-loam/25 to-transparent" aria-hidden="true" />
        </div>
        {/* The signature cut: a fern double stripe riding the diagonal. */}
        <div aria-hidden="true" className="absolute -left-2 bottom-0 top-0 hidden w-[24%] lg:block">
          <div className="absolute inset-0 bg-fern [clip-path:polygon(88%_0,100%_0,9%_100%,-3%_100%)]" />
          <div className="absolute inset-0 bg-fern/45 [clip-path:polygon(76%_0,83%_0,-8%_100%,-15%_100%)]" />
        </div>
        <p className="chamfer absolute bottom-10 right-4 max-w-[15rem] px-4 py-3 text-[0.85rem] font-medium text-loam sm:right-8 lg:bottom-12" style={{ '--c': '#F7F8F3', '--cut': '10px' }}>
          <span className="block font-display text-[1rem] font-bold">Jamaica, Queens</span>
          Front yards, backyards and the strip by the curb.
        </p>
      </div>

      <div className="frame relative grid lg:min-h-[44rem] lg:grid-cols-[48%_1fr] lg:items-center">
        <div className="relative z-10 pb-14 pt-10 lg:py-[150px] lg:pr-6">
          <Eyebrow className="animate-rise text-muted">Lawn care · Southeast Queens</Eyebrow>
          <h1 id="hero-title" className="mt-5 animate-rise text-poster [animation-delay:80ms]">
            Sharp lawns, <span className="relative whitespace-nowrap">block by<span aria-hidden="true" className="absolute -bottom-1 left-0 right-0 h-3 bg-[repeating-linear-gradient(115deg,#23483A_0_7px,transparent_7px_12px)]" /></span> block.
          </h1>
          <p className="mt-7 max-w-[34rem] animate-rise text-[1.16rem] text-muted [animation-delay:160ms]">
            {site.name} mows, edges, trims and cleans up yards across Jamaica and southeast Queens, on a set day each week, with every edge cut and every
            walk blown clean.
          </p>
          <QuoteButtons className="mt-9 animate-rise [animation-delay:240ms]" />
          <p className="mt-8 flex animate-rise items-center gap-2.5 text-[0.95rem] text-muted [animation-delay:320ms]">
            <span className={`h-2.5 w-2.5 ${open ? 'bg-fern' : 'bg-muted/50'}`} aria-hidden="true" />
            {open ? (
              <span>
                <strong className="font-semibold text-loam">Open now</strong>, phones answered until {today?.value.split('– ')[1]}
              </span>
            ) : (
              <span>
                <strong className="font-semibold text-loam">Closed right now.</strong> Leave a quote request and we reply next business day.
              </span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

/** A tilted ribbon of service names separated by cut marks. */
function Ribbon() {
  const words = ['Mowing', 'Edging', 'Hedges', 'Spring cleanup', 'Aeration', 'Overseeding', 'Mulch', 'Fall leaves', 'Sod'];
  const row = [...words, ...words];
  return (
    <div className="relative z-10 -my-4 overflow-hidden py-4" aria-hidden="true">
      <div className="on-dark -rotate-[1.6deg] scale-105 border-y-4 border-fern py-4">
        <div className="flex w-max animate-ribbon gap-8 whitespace-nowrap font-display text-[1.35rem] font-bold tracking-[-0.02em] motion-reduce:animate-none">
          {row.map((w, i) => (
            <span key={i} className="flex items-center gap-8">
              {w}
              <CutMark className="h-4 w-6" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Statement() {
  return (
    <section aria-labelledby="statement-title" className="pb-24 pt-24 md:pb-32 md:pt-32">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <Eyebrow className="text-muted">Why it matters here</Eyebrow>
          <h2 id="statement-title" className="mt-5 text-headline">
            In Queens, your lawn is <em className="not-italic text-fern">the first thing</em> everyone on the block sees.
          </h2>
          <div className="mt-8 grid gap-6 text-[1.08rem] text-muted sm:grid-cols-2">
            <p>
              Yards here are small and sit right on the sidewalk. There is nowhere for a ragged edge or a shaggy strip by the curb to hide, so the
              details carry the whole look.
            </p>
            <p>
              That is the work we are built around: the line along the walk, the fence corners a mower cannot reach, the hedge by the stoop, and a
              lawn kept tall enough to stay green through August.
            </p>
          </div>
          <ArrowLink to="/about" className="mt-8 text-loam decoration-fern hover:text-fern">
            How we work
          </ArrowLink>
        </Reveal>
        <Reveal delay={120} className="relative lg:col-span-5">
          <Img {...photos.twoFamily} sizes="(min-width:1024px) 38vw, 100vw" className="clip-cut-lg aspect-[4/5] w-full" />
          <div className="chamfer absolute -bottom-6 -left-3 max-w-[16rem] p-5 sm:-left-8" style={{ '--c': '#23483A', '--cut': '14px' }}>
            <p className="font-display text-[2.4rem] font-extrabold leading-none text-fog">3 in</p>
            <p className="mt-2 text-[0.92rem] text-haze">Where we keep most Queens lawns: tall enough to shade out crabgrass.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesList() {
  const [active, setActive] = useState(0);
  const current = services[active];
  return (
    <section aria-labelledby="services-title" className="border-t border-rule bg-paper py-24 md:py-32">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Services" title="Six jobs, done properly." id="services-title" />
          <ArrowLink to="/services" className="text-loam decoration-fern hover:text-fern">
            All service details
          </ArrowLink>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <ol className="border-t-2 border-loam">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.slug} className="border-b border-rule">
                  <Link
                    to={`/services/${s.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-5 gap-y-1 py-6 sm:items-center"
                  >
                    <span className="num pt-1 text-[0.95rem] text-muted sm:pt-0">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="flex items-center gap-3 font-display text-[1.5rem] font-bold leading-tight tracking-[-0.025em] transition-colors group-hover:text-fern sm:text-[1.85rem]">
                        <Icon className="hidden h-6 w-6 text-fern sm:block" aria-hidden="true" />
                        {s.name}
                      </span>
                      <span className="mt-1.5 block max-w-xl text-[0.99rem] text-muted">{s.short}</span>
                    </span>
                    <span
                      className={`chamfer grid h-11 w-11 place-items-center transition-colors ${active === i ? 'text-fog' : 'text-loam'}`}
                      style={{ '--c': active === i ? '#23483A' : '#ECEEE5', '--cut': '9px' }}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <div className="relative hidden lg:block">
            <div className="sticky top-32">
              <Img key={current.slug} {...current.photo} sizes="40vw" className="clip-cut-lg aspect-[4/5] w-full animate-fade" />
              <div className="mt-4 flex items-baseline justify-between gap-4 text-[0.95rem]">
                <p className="font-semibold">{current.name}</p>
                <p className="text-muted">{current.season}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="on-dark stripes-loam py-24 md:py-32">
      <div className="frame">
        <SectionHead
          dark
          eyebrow="How it works"
          id="process-title"
          title="From first call to your day on the route."
          intro="A walk-through, a written quote and a set day of the week. That is the whole process."
        />
        <ol className="mt-16 grid gap-px bg-rule-dark sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 90} className="relative bg-loam p-7 pt-8 lg:min-h-[19rem]">
              <span className="num block text-[3.5rem] leading-none text-sprout">{s.n}</span>
              <h3 className="mt-8 text-[1.35rem] leading-tight">{s.title}</h3>
              <p className="mt-3 text-[0.99rem] text-haze">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Year() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // [label, start month index, end month index (inclusive), colour class]
  const bands = [
    ['Spring cleanup', 2, 3, 'bg-loam text-fog'],
    ['Mowing & edging', 3, 10, 'bg-fern text-fog'],
    ['Beds & mulch', 3, 5, 'bg-loam text-fog'],
    ['Hedges', 4, 8, 'bg-fern text-fog'],
    ['Aerate & overseed', 7, 9, 'bg-loam text-fog'],
    ['Fall leaves', 9, 11, 'bg-fern text-fog'],
  ];
  return (
    <section aria-labelledby="year-title" className="py-24 md:py-32">
      <div className="frame">
        <SectionHead
          eyebrow="The Queens lawn year"
          id="year-title"
          title="What happens when."
          intro="Cool-season grass has two growing peaks, spring and fall. The calendar follows them."
        />
        <Reveal className="relative mt-12 overflow-x-auto pb-2">
          <div className="min-w-[44rem]">
            <div className="grid grid-cols-12 border-b-2 border-loam pb-2">
              {months.map((m) => (
                <span key={m} className="num text-[0.85rem] text-muted">
                  {m}
                </span>
              ))}
            </div>
            <ul className="relative mt-3 space-y-2" aria-label="Seasonal services by month">
              {bands.map(([label, a, b, cls]) => (
                <li key={label} className="grid grid-cols-12">
                  <span
                    className={`flex min-h-[44px] items-center px-4 text-[0.95rem] font-semibold ${cls}`}
                    style={{
                      gridColumn: `${a + 1} / ${b + 2}`,
                      clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)',
                    }}
                  >
                    {label}
                    <span className="sr-only">
                      : {months[a]} to {months[b]}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GalleryTeaser() {
  const picks = [gallery[0], gallery[3], gallery[1], gallery[4]];
  return (
    <section aria-labelledby="gallery-title" className="border-y border-rule bg-paper py-24 md:py-32">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Gallery" id="gallery-title" title="The finish we work to." />
          <Link to="/gallery" className="btn-dark">
            Open the gallery <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:grid-rows-[15rem_15rem]">
          {picks.map((p, i) => {
            const layout = [
              'col-span-2 lg:col-span-6 lg:row-span-2',
              'lg:col-span-3',
              'lg:col-span-3 lg:row-span-2',
              'lg:col-span-3',
            ][i];
            return (
              <Reveal key={p.title} delay={i * 70} className={`group relative overflow-hidden ${layout} ${i === 0 ? 'aspect-[4/3] lg:aspect-auto' : 'aspect-square lg:aspect-auto'}`}>
                <Img src={p.src} alt={p.alt} sizes="(min-width:1024px) 40vw, 50vw" className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${i === 0 ? 'clip-cut-lg' : 'clip-cut'}`} />
                <p className="pointer-events-none absolute bottom-3 left-3 bg-loam px-3 py-1.5 text-[0.85rem] font-semibold text-fog">{p.title}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FaqTeaser() {
  const items = [faqGroups[0].items[0], faqGroups[1].items[0], faqGroups[1].items[2], faqGroups[2].items[0]];
  return (
    <section aria-labelledby="faq-title" className="py-24 md:py-32">
      <div className="frame grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <SectionHead eyebrow="Questions" id="faq-title" title="Asked on almost every walk-through." />
          <ArrowLink to="/faq" className="mt-8 text-loam decoration-fern hover:text-fern">
            Read every answer
          </ArrowLink>
        </Reveal>
        <Reveal delay={100} className="border-t-2 border-loam">
          {items.map((it) => (
            <AccordionItem key={it.q} q={it.q} a={it.a} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        description={`${site.name}: lawn care in Jamaica, Queens. Weekly mowing and edging, hedges, spring and fall cleanups, aeration and overseeding, mulch and sod across southeast Queens. Free walk-through and quote.`}
      />
      <Hero />
      <Ribbon />
      <Statement />
      <ServicesList />
      <Process />
      <Year />
      <GalleryTeaser />
      <FaqTeaser />
      <CtaBand title="Get on the route before the spring rush." text="Tell us about the yard in about two minutes. We call or text within one business day to set up a free walk-through." />
    </>
  );
}
