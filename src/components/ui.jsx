import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useReveal } from '@/lib/hooks';

/** Fades and lifts its children in once scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={delay ? { '--d': `${delay}ms` } : undefined} {...rest}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/** The two-stroke cut mark, used large as decoration. */
export function CutMark({ className = 'h-8 w-12', color = '#9FD3A8' }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true" focusable="false">
      <path d="M0 40L22 0H34L12 40Z" fill={color} />
      <path d="M26 40L48 0H60L38 40Z" fill={color} />
    </svg>
  );
}

/** A section heading with an eyebrow, a large title and optional intro. */
export function SectionHead({ eyebrow, title, intro, id, align = 'left', className = '', titleClass = 'text-title', dark = false }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <Eyebrow className={dark ? 'text-haze' : 'text-muted'}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`mt-4 ${titleClass}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 max-w-2xl text-[1.12rem] ${dark ? 'text-haze' : 'text-muted'} ${align === 'center' ? 'mx-auto' : ''}`}>{intro}</p>}
    </div>
  );
}

/** Primary call to action pair used across pages. */
export function QuoteButtons({ dark = false, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      <Link to="/quote" className="btn-primary">
        Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
      </Link>
      <a href={site.phoneHref} className={`btn-line ${dark ? 'text-fog hover:text-sprout' : 'text-loam hover:text-fern'}`}>
        <Phone aria-hidden="true" /> {site.phoneDisplay}
      </a>
    </div>
  );
}

/** Text link with an arrow. */
export function ArrowLink({ to, children, className = '', external = false }) {
  const cls = `group inline-flex items-center gap-1.5 font-display font-semibold underline decoration-2 underline-offset-[6px] transition-colors ${className}`;
  if (external) {
    return (
      <a href={to} className={cls} target="_blank" rel="noreferrer">
        {children} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link to={to} className={cls}>
      {children} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

/** Breadcrumb trail for inner pages. */
export function Crumbs({ items, dark = false }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-x-2 text-[0.9rem] ${dark ? 'text-haze' : 'text-muted'}`}>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.to ? (
              <Link to={it.to} className={`underline-offset-4 hover:underline ${dark ? 'hover:text-fog' : 'hover:text-loam'}`}>
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? 'text-fog' : 'text-loam'}>
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Closing call-to-action band. Variant picks one of two compositions so pages don't repeat. */
export function CtaBand({ title = 'Let’s get your yard on the route.', text, variant = 'solid' }) {
  if (variant === 'loam') {
    return (
      <section aria-labelledby="cta-title" className="on-dark stripes-loam py-20 md:py-24">
        <div className="frame grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 id="cta-title" className="text-headline">
              {title}
            </h2>
            {text && <p className="mt-5 max-w-xl text-[1.1rem] text-haze">{text}</p>}
          </Reveal>
          <Reveal delay={120} className="md:justify-self-end">
            <QuoteButtons dark />
          </Reveal>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="cta-title" className="on-dark relative overflow-hidden !bg-fern py-20 md:py-24">
      <CutMark className="pointer-events-none absolute -right-10 -top-6 h-72 w-[26rem] opacity-[0.12]" color="#ECEEE5" />
      <div className="frame relative">
        <Reveal className="max-w-4xl">
          <h2 id="cta-title" className="text-headline">
            {title}
          </h2>
          {text && <p className="mt-5 max-w-2xl text-[1.12rem]">{text}</p>}
        </Reveal>
        <Reveal delay={120} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link to="/quote" className="btn-dark">
            Start my quote <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
          <a href={site.phoneHref} className="btn-line text-fog hover:text-sprout">
            <Phone aria-hidden="true" /> Call {site.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
