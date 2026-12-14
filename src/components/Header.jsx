import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { useFocusTrap, useScrollLock, useStoredState } from '@/lib/hooks';
import Logo from './Logo';

/** Thin dismissible strip above the navigation. */
export function AnnouncementBar() {
  const { announcement: a } = site;
  const [hidden, setHidden] = useStoredState(`tindal-announce-${a.id}`, false);
  if (hidden) return null;
  return (
    <div className="on-dark relative z-[51] border-b border-rule-dark text-[0.9rem]">
      <div className="frame flex min-h-[44px] items-center justify-center gap-3 py-2 pr-12 text-center">
        <span aria-hidden="true" className="hidden h-2.5 w-4 shrink-0 bg-[linear-gradient(115deg,transparent_0_22%,#F25A1E_22%_44%,transparent_44%_58%,#F25A1E_58%_80%,transparent_80%)] sm:inline-block" />
        <p>
          {a.text}{' '}
          <Link to={a.href} className="whitespace-nowrap font-semibold text-orange underline decoration-2 underline-offset-4 hover:text-fog">
            {a.linkLabel}
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setHidden(true)}
          className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-haze hover:text-fog sm:right-4"
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function DesktopLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative px-3 py-2 text-[0.97rem] font-medium transition-colors after:absolute after:bottom-0.5 after:left-3 after:right-3 after:h-[3px] after:origin-left after:bg-orange after:transition-transform after:duration-300 hover:text-fern ${
          isActive ? 'text-loam after:scale-x-100' : 'text-loam/80 after:scale-x-0 hover:after:scale-x-100'
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useScrollLock(open);
  useFocusTrap(panelRef, open, () => setOpen(false));

  return (
    <>
      <a href="#main" className="btn-dark sr-only z-[80] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          className={`chamfer mx-auto flex max-w-frame items-center gap-4 py-2 pl-4 pr-2 transition-shadow duration-300 sm:pl-5 ${
            scrolled ? 'shadow-[0_18px_40px_-24px_rgba(28,27,23,0.55)]' : 'shadow-[0_8px_30px_-26px_rgba(28,27,23,0.5)]'
          }`}
          style={{ '--c': 'rgba(247,248,243,0.94)', '--cut': '16px', backdropFilter: 'blur(10px)' }}
        >
          <Link to="/" className="mr-auto shrink-0 py-1" aria-label={`${site.name}, home`}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <DesktopLink to={n.href}>{n.label}</DesktopLink>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 px-2 font-display text-[0.97rem] font-semibold text-loam hover:text-fern xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-ember" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Link to="/quote" className="btn-primary hidden !min-h-[46px] !px-5 sm:inline-flex">
            Get a quote <ArrowRight className="arrow" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="btn-dark !min-h-[46px] !px-3.5 xs:!px-4 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" /> <span className="sr-only xs:not-sr-only">Menu</span>
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="on-dark stripes-loam fixed inset-0 z-[70] flex animate-fade flex-col overflow-y-auto"
        >
          <div className="frame flex items-center justify-between py-4">
            <Link to="/" aria-label={`${site.name}, home`}>
              <Logo tone="light" />
            </Link>
            <button type="button" data-autofocus onClick={() => setOpen(false)} className="btn-light !min-h-[46px] !px-4" aria-label="Close menu">
              <X aria-hidden="true" /> Close
            </button>
          </div>
          <nav aria-label="Mobile" className="frame mt-6 flex-1">
            <ul className="border-t border-rule-dark">
              {[{ label: 'Home', href: '/' }, ...site.nav].map((n, i) => (
                <li key={n.href} className="animate-rise border-b border-rule-dark" style={{ animationDelay: `${i * 35}ms` }}>
                  <NavLink
                    to={n.href}
                    end={n.href === '/'}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between py-4 font-display text-[2rem] font-bold leading-none tracking-[-0.03em] xs:text-[2.3rem] ${
                        isActive ? 'text-orange' : 'text-fog hover:text-orange'
                      }`
                    }
                  >
                    {n.label}
                    <span className="num text-[0.85rem] font-semibold text-haze">{String(i + 1).padStart(2, '0')}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="frame grid gap-3 py-8 sm:grid-cols-2">
            <Link to="/quote" className="btn-primary w-full">
              Get a free quote <ArrowRight className="arrow" aria-hidden="true" />
            </Link>
            <a href={site.phoneHref} className="btn-light w-full">
              <Phone aria-hidden="true" /> {site.phoneDisplay}
            </a>
            <a href={site.emailHref} className="flex min-h-[48px] items-center gap-2 break-all text-haze hover:text-fog sm:col-span-2">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {site.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
