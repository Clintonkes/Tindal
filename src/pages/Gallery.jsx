import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import Lightbox from '@/components/Lightbox';
import { Crumbs, CtaBand, Reveal } from '@/components/ui';
import { gallery, galleryCategories } from '@/data/content';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const count = (c) => (c === 'All' ? gallery.length : gallery.filter((g) => g.category === c).length);

  return (
    <>
      <Seo
        title="Gallery"
        description="Lawn care photos: mowing and edging, hedges, fresh mulch beds, fall cleanups, new sod and finished yards. The finish Tindal Holdings works to across southeast Queens."
      />

      <section aria-labelledby="gallery-title" className="pb-10 pt-[132px] md:pt-[168px]">
        <div className="frame">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <h1 id="gallery-title" className="max-w-4xl text-poster">
              Cut lines, clean beds, <span className="text-fern">finished yards.</span>
            </h1>
            <p className="max-w-xs text-muted">The look we work toward on every visit: mowing, edges, hedges, beds, cleanups and lawn repair.</p>
          </div>
        </div>
      </section>

      {/* Sticky filter bar. */}
      <div className="sticky top-[86px] z-30 border-y border-rule bg-fog/95 backdrop-blur">
        <div className="frame">
          <div role="group" aria-label="Filter photos by type of work" className="no-scrollbar flex gap-1 overflow-x-auto py-3">
            {galleryCategories.map((c) => {
              const on = c === filter;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c)}
                  className={`chamfer inline-flex min-h-[44px] shrink-0 items-center gap-2 px-4 text-[0.95rem] font-semibold transition-colors ${
                    on ? 'text-fog' : 'text-loam hover:text-fern'
                  }`}
                  style={{ '--c': on ? '#1C1B17' : 'transparent', '--cut': '8px' }}
                >
                  {c}
                  <span className={`num text-[0.78rem] ${on ? 'text-sprout' : 'text-muted'}`}>{count(c)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section aria-label={`${filter === 'All' ? 'All' : filter} photos`} className="py-12 md:py-16">
        <p className="sr-only" aria-live="polite">
          Showing {items.length} photos
        </p>
        <div className="frame">
          <ul className="grid auto-rows-[14rem] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:auto-rows-[16rem] lg:grid-cols-4">
            {items.map((g, i) => (
              <Reveal
                as="li"
                key={g.src}
                delay={(i % 4) * 60}
                className={`${g.shape === 'wide' ? 'sm:col-span-2' : ''} ${g.shape === 'tall' ? 'row-span-2' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block h-full w-full overflow-hidden text-left"
                  aria-label={`Open photo: ${g.title}`}
                >
                  <Img src={g.src} alt={g.alt} sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" className="clip-cut h-full w-full transition-transform duration-700 group-hover:scale-[1.05]" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-loam/85 via-loam/30 to-transparent p-4 pt-14 text-fog">
                    <span>
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-label text-straw">{g.category}</span>
                      <span className="block font-display text-[1.1rem] font-bold">{g.title}</span>
                    </span>
                    <Expand className="h-5 w-5 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
      <CtaBand variant="loam" title="Want your yard to look like this?" text="Start with a free walk-through and a written quote." />
    </>
  );
}
