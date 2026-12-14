import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Info, Repeat, Target } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Crumbs, CtaBand, Eyebrow, QuoteButtons, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { serviceBySlug, services } from '@/data/services';
import { absoluteUrl } from '@/lib/paths';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return <NotFound />;
  const Icon = s.icon;
  const index = services.indexOf(s);
  const next = services[(index + 1) % services.length];
  const others = services.filter((x) => x.slug !== s.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.short,
    url: absoluteUrl(`/services/${s.slug}`),
    provider: { '@id': `${absoluteUrl('/').replace(/\/$/, '')}/#business` },
    areaServed: site.areaServed,
  };

  return (
    <>
      <Seo title={`${s.name} in Jamaica, Queens`} description={`${s.short} ${site.name}, serving Jamaica and southeast Queens.`} jsonLd={jsonLd} image={`${s.photo.src}?auto=compress&cs=tinysrgb&w=1200`} />

      {/* Full-bleed photo header with the title set on a loam panel cut into it. */}
      <section aria-labelledby="svc-title" className="relative">
        <div className="relative h-[26rem] sm:h-[32rem] lg:h-[38rem]">
          <Img {...s.photo} priority sizes="100vw" className="settle h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-loam/50 via-transparent to-transparent" aria-hidden="true" />
        </div>
        <div className="frame relative -mt-40 sm:-mt-48">
          <div className="chamfer on-dark max-w-3xl p-7 sm:p-10" style={{ '--c': '#1C1B17', '--cut': '34px' }}>
            <Crumbs dark items={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: s.name }]} />
            <div className="mt-6 flex items-center gap-3 text-sprout">
              <Icon className="h-6 w-6" aria-hidden="true" />
              <span className="num text-[0.95rem]">
                {String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
              </span>
            </div>
            <h1 id="svc-title" className="mt-3 text-headline">
              {s.name}
            </h1>
            <p className="mt-5 text-[1.15rem] text-haze">{s.lede}</p>
          </div>
        </div>
      </section>

      {/* Facts rail + what's included. */}
      <section aria-labelledby="incl-title" className="py-20 md:py-28">
        <div className="frame grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4" aria-label="At a glance">
            <dl className="space-y-px bg-rule lg:sticky lg:top-32">
              {[
                [CalendarDays, 'Season', s.season],
                [Repeat, 'How often', s.cadence],
                [Target, 'Best for', s.idealFor],
              ].map(([I, k, v]) => (
                <div key={k} className="flex gap-4 bg-paper p-5">
                  <I className="mt-1 h-5 w-5 shrink-0 text-fern" aria-hidden="true" />
                  <div>
                    <dt className="eyebrow !gap-0 text-muted before:!hidden">{k}</dt>
                    <dd className="mt-1 font-medium">{v}</dd>
                  </div>
                </div>
              ))}
              <div className="bg-paper p-5">
                <Link to="/quote" className="btn-primary w-full">
                  Quote this service <ArrowRight className="arrow" aria-hidden="true" />
                </Link>
              </div>
            </dl>
          </aside>
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow className="text-muted">What is included</Eyebrow>
              <h2 id="incl-title" className="mt-4 text-title">
                Every {s.name.toLowerCase()} job covers:
              </h2>
              <ul className="mt-10 border-t-2 border-loam">
                {s.includes.map((x, i) => (
                  <li key={x} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-rule py-5 text-[1.1rem]">
                    <span className="num text-fern">{String(i + 1).padStart(2, '0')}</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="mt-14 grid gap-6 sm:grid-cols-[1fr_1.1fr] sm:items-end">
              <Img {...s.detailPhoto} sizes="(min-width:1024px) 30vw, 100vw" className="clip-cut aspect-[4/5] w-full" />
              <div className="space-y-4">
                {s.goodToKnow.map((g) => (
                  <div key={g} className="chamfer flex gap-3 border-l-4 border-fern p-5" style={{ '--c': '#F7F8F3', '--cut': '14px' }}>
                    <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <p className="text-[1rem]">{g}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The steps on a striped fern band. */}
      <section aria-labelledby="steps-title" className="on-dark stripes py-20 md:py-24">
        <div className="frame">
          <h2 id="steps-title" className="text-title">
            How we do it
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 90} className="border-t-2 border-sprout pt-5">
                <span className="num text-[0.95rem] text-sprout">Step {i + 1}</span>
                <h3 className="mt-2 text-[1.45rem]">{st.title}</h3>
                <p className="mt-2 text-haze">{st.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Other services + next. */}
      <section aria-labelledby="more-title" className="py-20 md:py-24">
        <div className="frame grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="more-title" className="text-title">
              Pair it with
            </h2>
            <p className="mt-4 max-w-sm text-muted">Most yards get two or three of these across a season.</p>
            <QuoteButtons className="mt-8" />
          </div>
          <ul className="border-t-2 border-loam">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-rule">
                <Link to={`/services/${o.slug}`} className="group flex items-center justify-between gap-6 py-4">
                  <span className="font-display text-[1.3rem] font-semibold group-hover:text-fern">{o.name}</span>
                  <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="frame mt-14">
          <Link to={`/services/${next.slug}`} className="group chamfer flex items-center justify-between gap-6 p-6 sm:p-8" style={{ '--c': '#F7F8F3', '--cut': '20px' }}>
            <span>
              <span className="eyebrow text-muted">Next service</span>
              <span className="mt-2 block font-display text-[1.6rem] font-bold sm:text-[2rem]">{next.name}</span>
            </span>
            <span className="btn-primary pointer-events-none !px-4" aria-hidden="true">
              <ArrowRight className="arrow" />
            </span>
          </Link>
        </div>
      </section>

      <CtaBand title={`Ready for ${s.name.toLowerCase()}?`} text="Send a few details and we will set up a free walk-through." />
    </>
  );
}
