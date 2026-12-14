import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ArrowUpRight, Clock, Loader2, Mail, MapPin, MessageSquareText, Phone, Send } from 'lucide-react';
import Seo from '@/components/Seo';
import { Crumbs } from '@/components/ui';
import { site } from '@/config/site';
import { useOpenNow } from '@/lib/hooks';
import { submitForm } from '@/lib/submitForm';
import { isEmail } from '@/lib/validate';

const topics = ['A general question', 'I am already a customer', 'Rescheduling a visit', 'Something else'];
const MIN = site.formSettings.minMessageLength;

/** Stylised street-grid map placeholder with a pin, linking out to Google Maps. */
function MapPanel() {
  const a = site.address;
  return (
    <a
      href={site.mapsUrl}
      target="_blank"
      rel="noreferrer"
      className="group relative block overflow-hidden bg-fern"
      aria-label={`Map: ${a.street}, ${a.city}, ${a.region} ${a.postal}. Opens Google Maps in a new tab.`}
    >
      <svg viewBox="0 0 800 360" className="h-[18rem] w-full sm:h-[22rem]" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="800" height="360" fill="#23483A" />
        {/* blocks */}
        <g fill="#2C5545">
          {Array.from({ length: 9 }, (_, c) =>
            Array.from({ length: 5 }, (_, r) => <rect key={`${c}-${r}`} x={c * 92 + 8} y={r * 74 + 8} width="76" height="58" />),
          )}
        </g>
        {/* a park and an avenue on the diagonal */}
        <rect x="560" y="82" width="168" height="132" fill="#2F6A50" />
        <path d="M-20 330L820 120" stroke="#ECEEE5" strokeOpacity="0.5" strokeWidth="14" />
        <path d="M-20 330L820 120" stroke="#1C1B17" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="10 12" />
        {/* the cut-line motif as the route */}
        <path d="M120 300L400 170" stroke="#9FD3A8" strokeWidth="6" strokeDasharray="14 10" />
      </svg>
      <span className="absolute left-[50%] top-[47%] -translate-x-1/2 -translate-y-full">
        <span className="chamfer block whitespace-nowrap px-4 py-2.5 font-display text-[0.95rem] font-bold text-fog" style={{ '--c': '#1C1B17', '--cut': '10px' }}>
          <MapPin className="mr-1.5 inline h-4 w-4" aria-hidden="true" />
          Tindal Holdings
        </span>
        <span className="mx-auto block h-4 w-[3px] bg-loam" />
      </span>
      <span className="chamfer absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 p-4 sm:left-auto sm:w-[24rem]" style={{ '--c': '#F7F8F3', '--cut': '12px' }}>
        <span className="text-[0.95rem] text-loam">
          <span className="block font-semibold">{a.street}</span>
          {a.city}, {a.region} {a.postal}
        </span>
        <span className="flex shrink-0 items-center gap-1 font-display font-semibold text-loam group-hover:text-fern">
          Directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}

export default function Contact() {
  const { open, today } = useOpenNow(site.hours, site.timeZone);
  const [v, setV] = useState({ name: '', email: '', topic: topics[0], message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const formRef = useRef(null);

  const update = (k) => (e) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (v.name.trim().length < 2) e.name = 'Enter your name.';
    if (!isEmail(v.email)) e.email = 'Enter an email address like name@example.com.';
    if (v.message.trim().length < MIN) e.message = `Write a little more (at least ${MIN} characters) so we can help.`;
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await submitForm('contact', v);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const err = (k) =>
    errors[k] && (
      <p id={`c-${k}-error`} className="error-text">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        {errors[k]}
      </p>
    );
  const aria = (k) => ({ id: `c-${k}`, name: k, 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `c-${k}-error` : undefined });

  return (
    <>
      <Seo
        title="Contact"
        description={`Contact ${site.name} in Jamaica, Queens. Call or text ${site.phoneDisplay}, email ${site.email}, or send a quick message. Hours, address and directions.`}
      />

      <section aria-labelledby="contact-title" className="pt-[132px] md:pt-[168px]">
        <div className="frame">
          <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <h1 id="contact-title" className="mt-8 max-w-4xl text-poster">
            Talk to a person.
          </h1>
          <p className="mt-6 max-w-xl text-[1.15rem] text-muted">
            A question, a schedule change or something about a visit: reach us whichever way is easiest. Looking for a price?{' '}
            <Link to="/quote" className="font-semibold text-fern underline decoration-2 underline-offset-4 hover:decoration-loam">
              Use the quote form
            </Link>{' '}
            instead.
          </p>
        </div>
      </section>

      {/* Big tap targets: call, text, email. */}
      <section aria-label="Ways to reach us" className="pt-12">
        <div className="frame">
          <ul className="grid gap-3 md:grid-cols-3">
            {[
              { I: Phone, label: 'Call', value: site.phoneDisplay, href: site.phoneHref, note: open ? 'Open now, we will pick up' : 'Leave a message, we call back', primary: true },
              { I: MessageSquareText, label: 'Text', value: site.phoneDisplay, href: site.smsHref, note: 'Photos of the yard welcome' },
              { I: Mail, label: 'Email', value: site.email, href: site.emailHref, note: site.formSettings.replyPromise },
            ].map(({ I, label, value, href, note, primary }) => (
              <li key={label}>
                <a
                  href={href}
                  className={`chamfer group flex h-full flex-col justify-between gap-10 p-6 transition-transform hover:-translate-y-0.5 sm:p-7 ${label === 'Email' ? 'text-loam' : 'text-fog'}`}
                  style={{ '--c': primary ? '#23483A' : label === 'Text' ? '#1C1B17' : '#F7F8F3', '--cut': '22px' }}
                >
                  <span className="flex items-center justify-between">
                    <span className="eyebrow before:!hidden">{label}</span>
                    <I className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block break-all font-display text-[1.6rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.8rem]">{value}</span>
                    <span className={`mt-2 block text-[0.95rem] ${label === 'Email' ? 'text-muted' : 'text-haze'}`}>{note}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form + hours. */}
      <section aria-label="Message and hours" className="py-16 md:py-24">
        <div className="frame grid gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div className="border-t-2 border-loam pt-8">
            {status === 'done' ? (
              <div role="status" className="py-6">
                <Send className="h-10 w-10 text-fern" aria-hidden="true" />
                <h2 className="mt-5 text-title">Message sent.</h2>
                <p className="mt-4 max-w-md text-[1.08rem] text-muted">
                  Thanks, {v.name.trim().split(' ')[0]}. {site.formSettings.replyPromise} We will reply to <strong className="text-loam">{v.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setV({ name: '', email: '', topic: topics[0], message: '' });
                    setStatus('idle');
                  }}
                  className="btn-line mt-8 text-loam hover:text-fern"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="form-title">
                <h2 id="form-title" className="text-[1.7rem]">
                  Send a quick message
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="label">
                      Name
                    </label>
                    <input {...aria('name')} autoComplete="name" className="input" value={v.name} onChange={update('name')} />
                    {err('name')}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="label">
                      Email
                    </label>
                    <input {...aria('email')} type="email" autoComplete="email" className="input" value={v.email} onChange={update('email')} />
                    {err('email')}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-topic" className="label">
                      What is it about?
                    </label>
                    <select id="c-topic" name="topic" className="input appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231C1B17' stroke-width='2'/%3E%3C/svg%3E\")" }} value={v.topic} onChange={update('topic')}>
                      {topics.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className="label">
                      Message
                    </label>
                    <textarea {...aria('message')} rows={5} className="input min-h-[140px] resize-y" value={v.message} onChange={update('message')} />
                    <div className="flex items-start justify-between gap-4">
                      {err('message') || <span />}
                      <span className="mt-1.5 shrink-0 text-[0.85rem] text-muted" aria-hidden="true">
                        {v.message.trim().length}/{MIN}+
                      </span>
                    </div>
                  </div>
                </div>
                {status === 'error' && (
                  <p role="alert" className="mt-6 border-l-4 border-alert bg-paper p-4">
                    That did not go through. Please try again, or email{' '}
                    <a className="font-semibold underline" href={site.emailHref}>
                      {site.email}
                    </a>
                    .
                  </p>
                )}
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button type="submit" className="btn-fern min-w-[12rem]" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message <ArrowRight className="arrow" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="text-[0.92rem] text-muted">{site.formSettings.replyPromise}</p>
                </div>
                <p className="sr-only" aria-live="polite">
                  {status === 'sending' ? 'Sending your message' : ''}
                </p>
              </form>
            )}
          </div>

          <aside aria-labelledby="hours-title" className="stripes-light self-start border border-rule p-7 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 id="hours-title" className="text-[1.6rem]">
                Hours
              </h2>
              <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-[0.85rem] font-semibold ${open ? 'bg-fern text-fog' : 'bg-loam text-fog'}`}>
                <Clock className="h-4 w-4" aria-hidden="true" /> {open ? 'Open now' : 'Closed now'}
              </span>
            </div>
            <dl className="mt-6 border-t-2 border-loam">
              {site.hours.map((h) => {
                const isToday = today && today.label === h.label;
                return (
                  <div key={h.label} className={`flex justify-between gap-4 border-b border-loam/20 py-3.5 ${isToday ? 'font-semibold' : ''}`}>
                    <dt>
                      {h.label}
                      {isToday && <span className="ml-2 text-[0.8rem] uppercase tracking-label">Today</span>}
                    </dt>
                    <dd className="num">{h.value}</dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-6 text-[0.95rem]">Phones are answered during these hours. Messages and quote requests sent after hours are picked up the next business day.</p>
            <address className="mt-6 border-t-2 border-loam pt-5 not-italic">
              <p className="font-display font-bold">{site.name}</p>
              <p>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postal}
              </p>
            </address>
          </aside>
        </div>
      </section>

      <section aria-label="Location" className="pb-20">
        <div className="frame">
          <MapPanel />
        </div>
      </section>
    </>
  );
}
