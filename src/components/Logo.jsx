import { site } from '@/config/site';

/**
 * The Tindal mark: a chamfered fern badge (the blade cut) holding a "T", with
 * two cut lines underneath like fresh mowing stripes. On dark backgrounds the
 * badge turns light and the T turns fern.
 */
export function LogoMark({ className = 'h-10 w-10', tone = 'dark' }) {
  const badge = tone === 'dark' ? '#23483A' : '#ECEEE5';
  const mark = tone === 'dark' ? '#ECEEE5' : '#23483A';
  const cut = tone === 'dark' ? '#ECEEE5' : '#1C1B17';
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M0 0H37L48 11V48H0Z" fill={badge} />
      <path d="M9 11H33V17.5H9Z" fill={mark} />
      <path d="M17.5 17.5H24.5V30L17.5 37Z" fill={mark} />
      <path d="M27 37L35 29H39.5L31.5 37Z" fill={cut} opacity={tone === 'dark' ? 0.55 : 1} />
      <path d="M33.5 37L41.5 29H46L38 37Z" fill={mark} />
    </svg>
  );
}

export default function Logo({ tone = 'dark', className = '' }) {
  const text = tone === 'dark' ? 'text-loam' : 'text-fog';
  const sub = tone === 'dark' ? 'text-muted' : 'text-haze';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.45rem] font-extrabold tracking-[-0.045em] ${text}`}>Tindal</span>
        <span className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${sub}`}>Holdings · Lawn care</span>
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
