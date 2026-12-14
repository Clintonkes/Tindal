import { Link } from 'react-router-dom';
import { Mail, MessageSquareText, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import { AccordionItem } from '@/components/Accordion';
import { Crumbs, CutMark, Eyebrow, Reveal } from '@/components/ui';
import { site } from '@/config/site';
import { faqGroups } from '@/data/content';

export default function Faq() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
    ),
  };
  return (
    <>
      <Seo
        title="FAQ"
        description="Answers about lawn care with Tindal Holdings in Jamaica, Queens: getting started, weekly mowing, mowing height, clippings, rain days, aeration, cleanups and sod."
        jsonLd={jsonLd}
      />

      <section aria-labelledby="faq-title" className="on-dark relative overflow-hidden pb-16 pt-[132px] md:pb-20 md:pt-[168px]">
        <CutMark className="absolute -right-8 bottom-0 h-56 w-80 opacity-20" />
        <div className="frame relative">
          <Crumbs dark items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
          <h1 id="faq-title" className="mt-8 max-w-4xl text-poster">
            Questions, answered <span className="text-sprout">straight.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.12rem] text-haze">
            The things people ask on the phone and on walk-throughs, grouped so you can find yours quickly.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="frame grid gap-12 lg:grid-cols-[17rem_1fr]">
          {/* Sticky group index. */}
          <aside className="lg:sticky lg:top-32 lg:self-start" aria-label="FAQ topics">
            <Eyebrow className="text-muted">Topics</Eyebrow>
            <ul className="mt-4 border-t-2 border-loam">
              {faqGroups.map((g, i) => (
                <li key={g.id} className="border-b border-rule">
                  <a href={`#${g.id}`} className="flex min-h-[48px] items-center justify-between gap-3 py-2 font-display text-[1.08rem] font-semibold hover:text-fern">
                    {g.title}
                    <span className="num text-[0.85rem] text-muted">{String(i + 1).padStart(2, '0')}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="chamfer mt-8 hidden border-l-4 border-fern p-5 lg:block" style={{ '--c': '#F7F8F3', '--cut': '14px' }}>
              <p className="font-display font-bold">Still wondering?</p>
              <a href={site.phoneHref} className="mt-2 flex items-center gap-2 font-semibold underline decoration-2 underline-offset-4 hover:text-fern">
                <Phone className="h-4 w-4" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </div>
          </aside>

          <div className="space-y-16">
            {faqGroups.map((g, i) => (
              <Reveal as="section" key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-32">
                <div className="flex items-baseline gap-4">
                  <span className="num text-[1rem] text-fern">{String(i + 1).padStart(2, '0')}</span>
                  <h2 id={`${g.id}-title`} className="text-title">
                    {g.title}
                  </h2>
                </div>
                <div className="mt-6 border-t-2 border-loam">
                  {g.items.map((it, j) => (
                    <AccordionItem key={it.q} q={it.q} a={it.a} defaultOpen={i === 0 && j === 0} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ask us directly: three ways. */}
      <section aria-labelledby="ask-title" className="border-t border-rule bg-paper py-16 md:py-20">
        <div className="frame">
          <h2 id="ask-title" className="text-title">
            Did not find it?
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { I: Phone, label: 'Call', value: site.phoneDisplay, href: site.phoneHref },
              { I: MessageSquareText, label: 'Text', value: site.phoneDisplay, href: site.smsHref },
              { I: Mail, label: 'Email', value: site.email, href: site.emailHref },
            ].map(({ I, label, value, href }) => (
              <li key={label}>
                <a href={href} className="chamfer group flex h-full items-center gap-4 p-6 transition-colors" style={{ '--c': '#ECEEE5', '--cut': '16px' }}>
                  <I className="h-6 w-6 shrink-0 text-fern" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-[0.85rem] uppercase tracking-label text-muted">{label}</span>
                    <span className="block break-all font-display text-[1.15rem] font-bold group-hover:text-fern">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-muted">
            Or send a question through the <Link to="/contact" className="font-semibold text-fern underline underline-offset-4">contact form</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
