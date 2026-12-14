import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Crumbs, Eyebrow, Reveal } from '@/components/ui';
import { posts } from '@/data/posts';
import { formatDate } from '@/lib/date';
import { services } from '@/data/services';

export default function Blog() {
  const [lead, ...rest] = posts;
  return (
    <>
      <Seo
        title="Journal"
        description="Practical lawn notes for Queens homeowners: mowing height and the one-third rule, and when and how to aerate and overseed a cool-season lawn."
      />

      <section aria-labelledby="blog-title" className="pb-12 pt-[132px] md:pt-[168px]">
        <div className="frame">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Journal' }]} />
          <div className="mt-8 grid items-end gap-6 border-b-2 border-loam pb-8 md:grid-cols-[1fr_auto]">
            <h1 id="blog-title" className="text-poster">
              The Journal
            </h1>
            <p className="max-w-sm text-muted md:text-right">Notes on keeping a cool-season lawn healthy in Queens, from the people who mow them every week.</p>
          </div>
        </div>
      </section>

      {/* Lead story: a magazine cover layout. */}
      <section aria-label="Latest article" className="pb-16">
        <div className="frame">
          <Reveal as="article" className="group grid gap-8 lg:grid-cols-12 lg:items-center">
            <Link to={`/blog/${lead.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden lg:col-span-7">
              <Img {...lead.photo} alt="" priority sizes="(min-width:1024px) 58vw, 100vw" className="clip-cut-lg aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
            </Link>
            <div className="lg:col-span-5">
              <Eyebrow className="text-muted">
                {lead.topic} · <time dateTime={lead.date}>{formatDate(lead.date)}</time>
              </Eyebrow>
              <h2 className="mt-4 text-title">
                <Link to={`/blog/${lead.slug}`} className="hover:text-fern">
                  {lead.title}
                </Link>
              </h2>
              <p className="mt-5 text-[1.1rem] text-muted">{lead.excerpt}</p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link to={`/blog/${lead.slug}`} className="btn-dark">
                  Read the article <ArrowRight className="arrow" aria-hidden="true" />
                  <span className="sr-only">: {lead.title}</span>
                </Link>
                <span className="flex items-center gap-1.5 text-[0.95rem] text-muted">
                  <Clock className="h-4 w-4" aria-hidden="true" /> {lead.readMinutes} min read
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Remaining posts as a list, plus a "related services" rail. */}
      <section aria-labelledby="more-title" className="border-t border-rule bg-paper py-16 md:py-20">
        <div className="frame grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 id="more-title" className="eyebrow text-muted">
              More from the Journal
            </h2>
            <ul className="mt-6">
              {rest.map((p) => (
                <Reveal as="li" key={p.slug} className="border-t-2 border-loam">
                  <article className="group grid gap-6 py-8 sm:grid-cols-[12rem_1fr]">
                    <Img {...p.photo} alt="" sizes="12rem" className="clip-cut aspect-square w-full sm:w-48" />
                    <div>
                      <p className="text-[0.9rem] text-muted">
                        {p.topic} · <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readMinutes} min read
                      </p>
                      <h3 className="mt-2 text-[1.6rem] leading-tight tracking-[-0.02em]">
                        <Link to={`/blog/${p.slug}`} className="hover:text-fern">
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-muted">{p.excerpt}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
          <aside aria-labelledby="related-title" className="chamfer self-start p-7" style={{ '--c': '#1C1B17', '--cut': '22px' }}>
            <h2 id="related-title" className="font-display text-[1.35rem] font-bold text-fog">
              Rather we handled it?
            </h2>
            <ul className="mt-5 border-t border-rule-dark">
              {services.slice(0, 4).map((s) => (
                <li key={s.slug} className="border-b border-rule-dark">
                  <Link to={`/services/${s.slug}`} className="flex min-h-[48px] items-center justify-between text-fog hover:text-orange">
                    {s.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/quote" className="btn-primary mt-6 w-full">
              Get a quote
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
