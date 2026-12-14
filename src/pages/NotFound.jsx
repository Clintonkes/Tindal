import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';
import { CutMark } from '@/components/ui';
import { site } from '@/config/site';

const shortcuts = [
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description={`This page could not be found on the ${site.name} website.`} noindex />
      <section aria-labelledby="nf-title" className="on-dark stripes relative overflow-hidden pb-24 pt-[140px] md:pt-[180px]">
        <div className="frame relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-sprout">Error 404</p>
            {/* The number reads as an uncut lawn: tall blades that stop at a sharp mowing line. */}
            <p
              aria-hidden="true"
              className="mt-6 bg-[repeating-linear-gradient(100deg,#ECEEE5_0_5px,transparent_5px_11px)] bg-clip-text font-display text-[clamp(7rem,26vw,17rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent"
            >
              404
            </p>
            <div className="mt-2 h-3 max-w-[38rem] bg-[repeating-linear-gradient(115deg,#F25A1E_0_10px,transparent_10px_16px)]" aria-hidden="true" />
            <h1 id="nf-title" className="mt-10 max-w-xl text-headline">
              Nothing is growing on this page.
            </h1>
            <p className="mt-5 max-w-lg text-[1.12rem] text-haze">
              The page you were after has moved or never existed. The rest of the yard is in good shape, though.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/" className="btn-primary">
                Back to home <ArrowRight className="arrow" aria-hidden="true" />
              </Link>
              <Link to="/quote" className="btn-light">
                Get a quote
              </Link>
            </div>
          </div>
          <nav aria-label="Popular pages" className="chamfer p-7" style={{ '--c': '#1C1B17', '--cut': '24px' }}>
            <div className="flex items-center justify-between">
              <p className="font-display text-[1.2rem] font-bold">Try one of these</p>
              <CutMark className="h-5 w-8" />
            </div>
            <ul className="mt-4 border-t border-rule-dark">
              {shortcuts.map((s) => (
                <li key={s.href} className="border-b border-rule-dark">
                  <Link to={s.href} className="flex min-h-[50px] items-center justify-between font-semibold hover:text-orange">
                    {s.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
