import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useOpenNow } from '@/lib/hooks';
import Logo from './Logo';

export default function Footer() {
  const { open } = useOpenNow(site.hours, site.timeZone);
  const a = site.address;
  return (
    <footer className="on-dark relative overflow-hidden pb-24 md:pb-10" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <div className="stripes h-3" aria-hidden="true" />

      <div className="frame grid gap-12 pt-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Link to="/" aria-label={`${site.name}, home`} className="inline-block">
            <Logo tone="light" />
          </Link>
          <p className="mt-6 max-w-sm text-haze">{site.promise}</p>
          <Link to="/quote" className="btn-primary mt-8">
            Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {site.footerNav.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h3 className="eyebrow text-haze">{col.heading}</h3>
              <ul className="mt-5 space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="inline-flex min-h-[40px] items-center text-fog hover:text-sprout">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="eyebrow text-haze">Hours</h3>
            <p className="mt-5 flex items-center gap-2 text-[0.92rem] font-semibold">
              <span className={`h-2.5 w-2.5 ${open ? 'bg-sprout' : 'bg-haze/60'}`} aria-hidden="true" />
              {open ? 'Open now' : 'Closed right now'}
            </p>
            <dl className="mt-3 space-y-2 text-[0.95rem]">
              {site.hours.map((h) => (
                <div key={h.label}>
                  <dt className="text-haze">{h.short}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="frame mt-14">
        <address className="grid gap-px bg-rule-dark not-italic sm:grid-cols-3">
          <a href={site.phoneHref} className="group flex items-center gap-3 bg-loam py-5 pr-4 sm:px-5 sm:first:pl-0">
            <Phone className="h-5 w-5 shrink-0 text-sprout" aria-hidden="true" />
            <span>
              <span className="block text-[0.8rem] uppercase tracking-label text-haze">Call or text</span>
              <span className="font-display text-[1.15rem] font-semibold group-hover:text-sprout">{site.phoneDisplay}</span>
            </span>
          </a>
          <a href={site.emailHref} className="group flex items-center gap-3 bg-loam py-5 pr-4 sm:px-5">
            <Mail className="h-5 w-5 shrink-0 text-sprout" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-[0.8rem] uppercase tracking-label text-haze">Email</span>
              <span className="block break-all font-display text-[1.05rem] font-semibold group-hover:text-sprout">{site.email}</span>
            </span>
          </a>
          <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-3 bg-loam py-5 pr-4 sm:px-5">
            <MapPin className="h-5 w-5 shrink-0 text-sprout" aria-hidden="true" />
            <span>
              <span className="block text-[0.8rem] uppercase tracking-label text-haze">Based in</span>
              <span className="font-display text-[1.05rem] font-semibold group-hover:text-sprout">
                {a.street}, {a.city}, {a.region} {a.postal}
              </span>
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </span>
          </a>
        </address>
      </div>

      <div className="frame mt-10">
        <p
          aria-hidden="true"
          className="select-none font-display text-[clamp(4rem,17vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-fog/[0.06]"
        >
          Tindal
        </p>
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-rule-dark pt-6 text-[0.88rem] text-haze sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Lawn care in {a.city}, {a.borough}.
          </p>
          <p>Mowing · Edging · Hedges · Cleanups · Beds · Lawn repair</p>
        </div>
      </div>
    </footer>
  );
}
