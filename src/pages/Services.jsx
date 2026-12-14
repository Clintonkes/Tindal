import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Crumbs, CtaBand, Eyebrow, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { photos } from '@/data/content';
import { services } from '@/data/services';

const visit = [
  ['Edge', 'Walks, drive, curb'],
  ['Mow', 'Around 3 inches'],
  ['Trim', 'Fences, walls, beds'],
  ['Clean', 'Every hard surface'],
];

export default function Services() {
  return (
    <>
      <Seo
        title="Lawn Care Services"
        description="Mowing and edging, hedges and shrubs, spring and fall cleanups, aeration and overseeding, beds and mulch, and sod and lawn repair in Jamaica and southeast Queens."
      />

      {/* Dark hero with a jump index of every service. */}
      <section aria-labelledby="services-title" className="on-dark relative overflow-hidden pb-16 pt-[132px] md:pt-[168px]">
        <div className="absolute inset-y-0 right-0 hidden w-[38%] lg:block" aria-hidden="true">
          <Img src={photos.dew.src} alt="" sizes="38vw" className="h-full w-full opacity-60 [clip-path:polygon(30%_0,100%_0,100%_100%,0_100%)]" priority />
        </div>
        <div className="frame relative">
          <Crumbs dark items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
          <h1 id="services-title" className="mt-8 max-w-3xl text-poster">
            Everything a <span className="text-sprout">city yard</span> needs.
          </h1>
          <p className="mt-7 max-w-xl text-[1.15rem] text-haze">
            Weekly care on a route, plus the seasonal jobs that keep a lawn thick and the beds sharp. Pick one, or let us build a season around your
            yard.
          </p>
          <nav aria-label="Jump to a service" className="mt-12">
            <ul className="flex flex-wrap gap-2">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <a
                    href={`#${s.slug}`}
                    className="chamfer inline-flex min-h-[44px] items-center gap-2 px-4 text-[0.95rem] font-semibold text-fog transition-colors hover:text-sprout"
                    style={{ '--c': '#2A2822', '--cut': '8px' }}
                  >
                    <span className="num text-[0.8rem] text-haze">{String(i + 1).padStart(2, '0')}</span>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* The regular visit, as four beats. */}
      <section aria-labelledby="visit-title" className="border-b border-rule bg-paper">
        <div className="frame grid gap-6 py-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
          <h2 id="visit-title" className="font-display text-[1.3rem] font-bold">
            Every regular visit
          </h2>
          <ol className="grid grid-cols-2 gap-px bg-rule md:grid-cols-4">
            {visit.map(([t, d], i) => (
              <li key={t} className="bg-paper px-4 py-3">
                <span className="num text-[0.85rem] text-fern">{String(i + 1).padStart(2, '0')}</span>
                <p className="font-display text-[1.25rem] font-bold">{t}</p>
                <p className="text-[0.92rem] text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* One editorial section per service, alternating sides. */}
      <div className="py-12 md:py-20">
        {services.map((s, i) => {
          const Icon = s.icon;
          const flip = i % 2 === 1;
          return (
            <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="scroll-mt-28 py-12 md:py-16">
              <div className="frame grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <Reveal className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
                  <Link to={`/services/${s.slug}`} tabIndex={-1} aria-hidden="true" className="group block overflow-hidden">
                    <Img {...s.photo} alt="" sizes="(min-width:1024px) 46vw, 100vw" className="clip-cut-lg aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                  </Link>
                </Reveal>
                <Reveal delay={100} className="lg:col-span-6">
                  <div className="flex items-center gap-4">
                    <span className="num text-[3.25rem] leading-none text-loam/15">{String(i + 1).padStart(2, '0')}</span>
                    <span className="chamfer grid h-12 w-12 place-items-center text-fog" style={{ '--c': '#23483A', '--cut': '10px' }}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>
                  <h2 id={`${s.slug}-title`} className="mt-5 text-title">
                    {s.name}
                  </h2>
                  <p className="mt-4 text-[1.12rem] text-muted">{s.lede}</p>
                  <ul className="cut-list mt-6 space-y-2.5">
                    {s.includes.slice(0, 3).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <p className="mt-6 flex items-center gap-2 text-[0.95rem] text-muted">
                    <CalendarDays className="h-4 w-4 text-fern" aria-hidden="true" /> {s.season} · {s.cadence}
                  </p>
                  <Link to={`/services/${s.slug}`} className="btn-dark mt-8">
                    {s.name}: full details <ArrowRight className="arrow" aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="combo-title" className="stripes-light border-y border-rule py-20">
        <div className="frame grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <Eyebrow className="text-loam">Not sure what you need?</Eyebrow>
            <h2 id="combo-title" className="mt-4 text-title">
              Tell us what bothers you about the yard. We will tell you what fixes it.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <Link to="/quote" className="btn-dark">
              Start a quote <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            <Link to="/pricing" className="btn-line text-loam hover:text-fern">
              How pricing works
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title={`Call ${site.phoneDisplay} or start online.`} text="A free walk-through, a written quote, and your yard on the route." />
    </>
  );
}
