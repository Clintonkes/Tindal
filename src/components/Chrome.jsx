import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp, Phone } from 'lucide-react';
import { site } from '@/config/site';
import { useStoredState } from '@/lib/hooks';

/** Scrolls to top (or to a hash target) on route change, and moves focus to main. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}

/** Thumb-reach call button on phones. */
export function MobileCallButton() {
  return (
    <a
      href={site.phoneHref}
      className="btn-primary fixed bottom-4 left-4 z-40 !min-h-[54px] shadow-[0_16px_30px_-14px_rgba(28,27,23,0.9)] md:hidden"
      aria-label={`Call Tindal at ${site.phoneDisplay}`}
    >
      <Phone aria-hidden="true" /> Call now
    </a>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`btn-dark fixed bottom-4 right-4 z-40 !h-[54px] !min-h-0 !w-[54px] !p-0 shadow-lg md:bottom-8 md:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp aria-hidden="true" />
    </button>
  );
}

/** Cookie notice. The site sets no tracking cookies; this records the visitor's choice on this device only. */
export function CookieBanner() {
  const [choice, setChoice] = useStoredState('tindal-cookies-v1', null);
  if (choice) return null;
  return (
    <section
      aria-label="Cookie notice"
      className="chamfer fixed bottom-24 left-3 right-3 z-50 max-w-[26rem] animate-rise border-l-4 border-fern p-5 text-loam shadow-[0_24px_60px_-24px_rgba(28,27,23,0.7)] sm:bottom-6 sm:left-6 sm:right-auto md:bottom-8 md:left-8"
      style={{ '--c': '#F7F8F3', '--cut': '18px' }}
    >
      <p className="font-display text-[1.1rem] font-bold">A quick word on cookies</p>
      <p className="mt-1.5 text-[0.95rem]">
        This site keeps only small settings on your device, like whether you closed this notice. No advertising trackers.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setChoice('accepted')} className="btn-dark !min-h-[44px] !px-5 !py-2 !text-[0.95rem]">
          Accept
        </button>
        <button type="button" onClick={() => setChoice('essential')} className="min-h-[44px] border-b-2 border-loam px-1 text-[0.95rem] font-semibold hover:border-fern hover:text-fern">
          Essential only
        </button>
      </div>
    </section>
  );
}
