import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import Seo from '@/components/Seo';
import { AccordionItem } from '@/components/Accordion';
import { Crumbs, CtaBand, Eyebrow, Reveal, SectionHead } from '@/components/ui';

const factors = [
  { k: 'Size', title: 'How much lawn there is', text: 'Square footage of grass to mow, measured on the walk-through, not guessed from a satellite photo.', weight: 5 },
  { k: 'Edges', title: 'How much there is to edge and trim', text: 'A corner lot with two long sidewalks takes longer than a mid-block yard of the same size.', weight: 4 },
  { k: 'Access', title: 'Getting equipment in', text: 'A wide driveway is quick. A narrow side gate, steps or a backyard reached only through the house takes longer.', weight: 3 },
  { k: 'Condition', title: 'Where the yard is starting from', text: 'An overgrown first cut or a neglected hedge takes more than a yard that is already maintained.', weight: 3 },
  { k: 'Frequency', title: 'How often we come', text: 'Regular route visits cost less per visit than one-off cuts, because the yard never gets away from us.', weight: 4 },
];

const plans = ['Weekly route', 'Every other week', 'One-time visit', 'Seasonal project'];
const rows = [
  ['Mowing at the right height', [1, 1, 1, 0]],
  ['Edging walks, drive and curb', [1, 1, 1, 0]],
  ['String trimming fences and beds', [1, 1, 1, 0]],
  ['Hard surfaces blown clean', [1, 1, 1, 1]],
  ['Set day of the week', [1, 1, 0, 0]],
  ['Light bed weeding while on site', [1, 1, 0, 0]],
  ['Priority for add-on jobs', [1, 1, 0, 0]],
  ['Hedges, cleanups, aeration, mulch, sod', ['Add-on', 'Add-on', 'Add-on', 1]],
  ['Priced', ['Per visit', 'Per visit', 'Per visit', 'Per project']],
];

const quoteShows = [
  'The exact services, listed line by line',
  'The price per visit, or the total for a project',
  'How often we come, and the day of the week for route yards',
  'Anything that is not included, said plainly',
];

const pricingFaq = [
  {
    q: 'Why don’t you list prices online?',
    a: 'Two yards on the same block can take very different amounts of time. A flat online price would either overcharge the small, easy yards or leave out the work the bigger ones need. Seeing the yard first means one honest number.',
  },
  {
    q: 'Will the price change during the season?',
    a: 'The per-visit price on your written quote is what you pay for the visits it covers. If you add work, such as a hedge trim or a cleanup, that is quoted separately before we do it.',
  },
  {
    q: 'Is a first cut on an overgrown lawn priced differently?',
    a: 'Sometimes. If the grass is well past mowing height, the first visit takes longer and is brought down in stages to avoid scalping. We tell you on the walk-through if that applies.',
  },
  {
    q: 'Can I combine services into one quote?',
    a: 'Yes. Most route customers add one or two seasonal jobs, like a spring cleanup and fall aeration, and get them on the same written quote.',
  },
];

function Cell({ v }) {
  if (v === 1)
    return (
      <>
        <Check className="mx-auto h-5 w-5 text-fern" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    );
  if (v === 0)
    return (
      <>
        <Minus className="mx-auto h-5 w-5 text-muted/60" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    );
  return <span className="text-[0.92rem] font-medium">{v}</span>;
}

export default function Pricing() {
  return (
    <>
      <Seo
        title="How Pricing Works"
        description="How Tindal Holdings prices lawn care in Jamaica, Queens: what affects a quote, what each type of visit includes, and what your written quote shows."
      />

      {/* Split hero: headline left, "one number" panel right. */}
      <section aria-labelledby="pricing-title" className="pb-16 pt-[132px] md:pb-24 md:pt-[168px]">
        <div className="frame grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Pricing' }]} />
            <h1 id="pricing-title" className="mt-8 text-poster">
              One clear price, <span className="text-fern">after we see the yard.</span>
            </h1>
          </div>
          <Reveal className="chamfer on-dark p-8" style={{ '--c': '#23483A', '--cut': '28px' }}>
            <p className="text-[1.1rem] leading-relaxed text-fog">
              Every quote starts with a free walk-through. You get a written price per visit or per project, with exactly what it covers, before any
              work starts.
            </p>
            <Link to="/quote" className="btn-primary mt-7">
              Book a walk-through <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* What moves the number. */}
      <section aria-labelledby="factors-title" className="border-y border-rule bg-paper py-20 md:py-28">
        <div className="frame">
          <SectionHead eyebrow="What shapes a quote" id="factors-title" title="Five things decide the price." />
          <ol className="mt-14 grid gap-px bg-rule md:grid-cols-5">
            {factors.map((f, i) => (
              <Reveal as="li" key={f.k} delay={i * 70} className="flex flex-col bg-paper p-6">
                <span className="num text-[0.85rem] text-fern">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-[1.5rem]">{f.k}</h3>
                <p className="mt-1 font-semibold">{f.title}</p>
                <p className="mt-3 flex-1 text-[0.97rem] text-muted">{f.text}</p>
                <div className="mt-6 flex gap-1" role="img" aria-label={`Effect on price: ${f.weight} out of 5`}>
                  {Array.from({ length: 5 }, (_, j) => (
                    <span key={j} className={`h-2 flex-1 -skew-x-[25deg] ${j < f.weight ? 'bg-fern' : 'bg-rule'}`} />
                  ))}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparison table. */}
      <section aria-labelledby="compare-title" className="py-20 md:py-28">
        <div className="frame">
          <SectionHead
            eyebrow="Compare"
            id="compare-title"
            title="What each kind of visit includes."
            intro="Route yards get the most for their money: a set day, extras while we are there, and first call on seasonal work."
          />
          <Reveal className="relative mt-12 overflow-x-auto">
            <table className="w-full min-w-[46rem] border-collapse text-left">
              <caption className="sr-only">Comparison of weekly, every-other-week, one-time and seasonal project visits</caption>
              <thead>
                <tr>
                  <td className="w-[34%]" />
                  {plans.map((p, i) => (
                    <th key={p} scope="col" className="px-2 pb-4 text-center align-bottom">
                      <span
                        className={`chamfer block px-3 py-4 font-display text-[1.05rem] font-bold ${i === 0 ? 'text-fog' : 'text-loam'}`}
                        style={{ '--c': i === 0 ? '#23483A' : '#D8C9A0', '--cut': '12px' }}
                      >
                        {p}
                        {i === 0 && <span className="mt-0.5 block text-[0.78rem] font-semibold uppercase tracking-label">Best value per visit</span>}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, vals]) => (
                  <tr key={label} className="border-t border-rule">
                    <th scope="row" className="py-4 pr-4 font-medium">
                      {label}
                    </th>
                    {vals.map((v, j) => (
                      <td key={j} className={`px-2 py-4 text-center ${j === 0 ? 'bg-fern/[0.07]' : ''}`}>
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* What the written quote shows + pricing questions. */}
      <section aria-labelledby="quote-shows-title" className="on-dark py-20 md:py-28">
        <div className="frame grid gap-14 lg:grid-cols-2">
          <Reveal>
            <Eyebrow className="text-haze">Your written quote</Eyebrow>
            <h2 id="quote-shows-title" className="mt-5 text-title">
              No surprises on the page.
            </h2>
            <ul className="cut-list mt-8 space-y-4 text-[1.08rem]">
              {quoteShows.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-[1.6rem]">Pricing questions</h2>
            <div className="mt-6 border-t-2 border-fog">
              {pricingFaq.map((f) => (
                <AccordionItem key={f.q} q={f.q} a={f.a} dark />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Get your number." text="A free walk-through and a written quote. No obligation to book." />
    </>
  );
}
