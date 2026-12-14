import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Pencil, Phone } from 'lucide-react';
import Seo from '@/components/Seo';
import { CutMark, Eyebrow } from '@/components/ui';
import { site } from '@/config/site';
import { services } from '@/data/services';
import { submitForm } from '@/lib/submitForm';
import { formatPhone, isEmail, isPhone, required } from '@/lib/validate';

/* ── Questions ───────────────────────────────────────────── */

const OPTIONS = {
  propertyType: [
    { v: 'single', label: 'Single-family house', hint: 'Detached or semi-detached' },
    { v: 'two-family', label: 'Two-family house', hint: 'One yard shared by two units' },
    { v: 'attached', label: 'Attached rowhouse', hint: 'Small front lawn, yard out back' },
    { v: 'multi', label: 'Small building or business', hint: 'Multi-unit, church, storefront' },
  ],
  areas: [
    { v: 'front', label: 'Front yard' },
    { v: 'back', label: 'Backyard' },
    { v: 'side', label: 'Side yard or driveway strip' },
    { v: 'curb', label: 'Grass strip by the curb' },
  ],
  lawnSize: [
    { v: 'small', label: 'Small', hint: 'About the size of a parking space or two' },
    { v: 'medium', label: 'Medium', hint: 'A typical detached-house front and back' },
    { v: 'large', label: 'Large', hint: 'Corner lot, double lot or wide yard' },
    { v: 'unsure', label: 'Not sure', hint: 'We will measure on the walk-through' },
  ],
  frequency: [
    { v: 'weekly', label: 'Weekly', hint: 'Best for spring and early summer growth' },
    { v: 'biweekly', label: 'Every other week', hint: 'Good for slower or shady lawns' },
    { v: 'once', label: 'Just once', hint: 'A one-time cut or catch-up' },
  ],
  condition: [
    { v: 'kept', label: 'Kept up', hint: 'Mown recently, just needs maintaining' },
    { v: 'overgrown', label: 'A bit overgrown', hint: 'Missed a few cuts' },
    { v: 'very-overgrown', label: 'Very overgrown', hint: 'Knee-high or untouched for months' },
    { v: 'bare', label: 'Thin or bare', hint: 'More dirt than grass in places' },
  ],
  access: [
    { v: 'open', label: 'Open from the street', hint: 'No gate, or front yard only' },
    { v: 'gate', label: 'Gate, unlocked', hint: 'We can let ourselves in' },
    { v: 'locked', label: 'Gate, locked', hint: 'Needs a code, key or someone home' },
    { v: 'through', label: 'Through the house or garage', hint: 'No outside path to the back' },
  ],
  pets: [
    { v: 'no', label: 'No pets in the yard' },
    { v: 'yes', label: 'Yes, a dog uses the yard' },
  ],
  timing: [
    { v: 'asap', label: 'As soon as possible' },
    { v: '2weeks', label: 'Within two weeks' },
    { v: 'month', label: 'Next month' },
    { v: 'season', label: 'Planning for next season' },
  ],
  contactPref: [
    { v: 'call', label: 'Call' },
    { v: 'text', label: 'Text' },
    { v: 'email', label: 'Email' },
  ],
};

const labelOf = (key, v) => OPTIONS[key]?.find((o) => o.v === v)?.label ?? '';
const serviceName = (slug) => services.find((s) => s.slug === slug)?.name ?? slug;

const STEPS = [
  { key: 'property', title: 'The property', short: 'Property' },
  { key: 'work', title: 'The work', short: 'Services' },
  { key: 'yard', title: 'Yard details', short: 'Details' },
  { key: 'contact', title: 'Your details', short: 'Contact' },
  { key: 'review', title: 'Review & send', short: 'Review' },
];

const initial = {
  propertyType: '',
  areas: [],
  lawnSize: '',
  zip: '',
  services: [],
  frequency: '',
  condition: '',
  access: '',
  pets: '',
  timing: '',
  name: '',
  phone: '',
  email: '',
  contactPref: '',
  street: '',
  notes: '',
};

const needsFrequency = (d) => d.services.includes('mowing-edging');

function validateStep(step, d) {
  const e = {};
  if (step === 0) {
    if (!required(d.propertyType)) e.propertyType = 'Choose the type of property.';
    if (!required(d.areas)) e.areas = 'Pick at least one area of the yard.';
    if (!required(d.lawnSize)) e.lawnSize = 'Choose a size, or “Not sure”.';
    if (!/^\d{5}$/.test(d.zip.trim())) e.zip = 'Enter a 5-digit ZIP code, for example 11434.';
  }
  if (step === 1) {
    if (!required(d.services)) e.services = 'Pick at least one service.';
    if (needsFrequency(d) && !required(d.frequency)) e.frequency = 'Choose how often you would like mowing.';
  }
  if (step === 2) {
    if (!required(d.condition)) e.condition = 'Tell us roughly how the yard looks now.';
    if (!required(d.access)) e.access = 'Tell us how we get into the yard.';
    if (!required(d.pets)) e.pets = 'Let us know whether a dog uses the yard.';
    if (!required(d.timing)) e.timing = 'Choose when you would like to start.';
  }
  if (step === 3) {
    if (d.name.trim().length < 2) e.name = 'Enter your name.';
    if (!isPhone(d.phone)) e.phone = 'Enter a 10-digit phone number.';
    if (!isEmail(d.email)) e.email = 'Enter an email address like name@example.com.';
    if (!required(d.contactPref)) e.contactPref = 'Choose how you would like us to reach you.';
    if (d.street.trim().length < 4) e.street = 'Enter the street address of the property.';
  }
  return e;
}

/** Focuses a text field, or the first option of a choice group, and scrolls it into view. */
function focusField(key) {
  const el = document.getElementById(`field-${key}`);
  if (!el) return;
  const target = el.tagName === 'FIELDSET' ? el.querySelector('input') || el : el;
  el.scrollIntoView({ block: 'center' });
  target.focus({ preventScroll: true });
}

/* ── Field pieces ────────────────────────────────────────── */

function ErrorText({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="error-text">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

function Choice({ name, legend, hint, options, value, onChange, error, multiple = false, cols = 'sm:grid-cols-2' }) {
  const errId = `${name}-error`;
  const hintId = `${name}-hint`;
  return (
    <fieldset id={`field-${name}`} aria-describedby={[hint && hintId, error && errId].filter(Boolean).join(' ') || undefined} aria-invalid={error ? 'true' : undefined} tabIndex={-1} className="outline-none">
      <legend className="label !mb-1 text-[1.1rem]">{legend}</legend>
      {hint && (
        <p id={hintId} className="mb-3 text-[0.95rem] text-muted">
          {hint}
        </p>
      )}
      <div className={`mt-2 grid gap-3 ${cols}`}>
        {options.map((o) => {
          const checked = multiple ? value.includes(o.v) : value === o.v;
          return (
            <label key={o.v} className="tile">
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={name}
                value={o.v}
                checked={checked}
                onChange={() => onChange(multiple ? (checked ? value.filter((x) => x !== o.v) : [...value, o.v]) : o.v)}
                className="mt-1 h-[18px] w-[18px] shrink-0 accent-[#23483A]"
              />
              <span>
                <span className="block font-semibold leading-snug">{o.label}</span>
                {o.hint && <span className="mt-0.5 block text-[0.92rem] text-muted">{o.hint}</span>}
              </span>
            </label>
          );
        })}
      </div>
      <ErrorText id={errId}>{error}</ErrorText>
    </fieldset>
  );
}

function TextField({ name, label, error, hint, optional, textarea, ...rest }) {
  const Tag = textarea ? 'textarea' : 'input';
  const errId = `${name}-error`;
  const hintId = `${name}-hint`;
  return (
    <div>
      <label htmlFor={`field-${name}`} className="label">
        {label} {optional && <span className="font-sans text-[0.9rem] font-normal text-muted">(optional)</span>}
      </label>
      {hint && (
        <p id={hintId} className="-mt-0.5 mb-2 text-[0.92rem] text-muted">
          {hint}
        </p>
      )}
      <Tag
        id={`field-${name}`}
        name={name}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={[hint && hintId, error && errId].filter(Boolean).join(' ') || undefined}
        className={`input ${textarea ? 'min-h-[120px] resize-y' : ''}`}
        {...rest}
      />
      <ErrorText id={errId}>{error}</ErrorText>
    </div>
  );
}

/* ── Live summary ────────────────────────────────────────── */

function Summary({ d, step, onEdit }) {
  const sections = [
    {
      step: 0,
      title: 'Property',
      rows: [
        ['Type', labelOf('propertyType', d.propertyType)],
        ['Areas', d.areas.map((a) => labelOf('areas', a)).join(', ')],
        ['Size', labelOf('lawnSize', d.lawnSize)],
        ['ZIP', d.zip],
      ],
    },
    {
      step: 1,
      title: 'Work',
      rows: [
        ['Services', d.services.map(serviceName).join(', ')],
        ['Mowing', needsFrequency(d) ? labelOf('frequency', d.frequency) : ''],
      ],
    },
    {
      step: 2,
      title: 'Yard',
      rows: [
        ['Condition', labelOf('condition', d.condition)],
        ['Access', labelOf('access', d.access)],
        ['Dog', d.pets ? (d.pets === 'yes' ? 'Yes' : 'No') : ''],
        ['Start', labelOf('timing', d.timing)],
      ],
    },
    {
      step: 3,
      title: 'Contact',
      rows: [
        ['Name', d.name],
        ['Phone', d.phone],
        ['Email', d.email],
        ['Prefers', labelOf('contactPref', d.contactPref)],
        ['Address', d.street],
      ],
    },
  ];
  return (
    <div className="space-y-6">
      {sections.map((s) => {
        const filled = s.rows.filter(([, v]) => v);
        return (
          <div key={s.title}>
            <div className="flex items-center justify-between gap-3 border-b border-rule-dark pb-2">
              <h3 className="font-display text-[1rem] font-bold">{s.title}</h3>
              {onEdit && step > s.step && (
                <button type="button" onClick={() => onEdit(s.step)} className="inline-flex min-h-[36px] items-center gap-1 text-[0.85rem] font-semibold text-sprout hover:text-fog">
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit<span className="sr-only"> {s.title.toLowerCase()}</span>
                </button>
              )}
            </div>
            {filled.length ? (
              <dl className="mt-2 space-y-1.5 text-[0.93rem]">
                {filled.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-2">
                    <dt className="text-haze">{k}</dt>
                    <dd className="break-words">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-[0.9rem] text-haze">Not answered yet</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────── */

export default function Quote() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [result, setResult] = useState(null);
  const headingRef = useRef(null);
  const errorRef = useRef(null);
  const firstRender = useRef(true);

  const set = (k) => (v) => {
    setD((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };
  const setInput = (k) => (e) => set(k)(e.target.value);

  // Move focus to the step heading when the step changes (not on first load).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
    const top = headingRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 90 || top > window.innerHeight * 0.6) window.scrollTo({ top: window.scrollY + top - 130 });
  }, [step]);

  const goNext = () => {
    const e = validateStep(step, d);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }
    setStep((s) => s + 1);
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (step < STEPS.length - 1) {
      goNext();
      return;
    }
    // Re-check every step before sending.
    for (let i = 0; i < STEPS.length - 1; i++) {
      const e = validateStep(i, d);
      if (Object.keys(e).length) {
        setErrors(e);
        setStep(i);
        return;
      }
    }
    setStatus('sending');
    try {
      const res = await submitForm('quote', {
        ...d,
        frequency: needsFrequency(d) ? d.frequency : '',
        services: d.services.map(serviceName),
      });
      setResult(res);
      setStatus('done');
      window.scrollTo(0, 0);
    } catch {
      setStatus('error');
    }
  };

  const errorList = Object.entries(errors).filter(([, v]) => v);
  const progress = status === 'done' ? 100 : (step / (STEPS.length - 1)) * 100;

  if (status === 'done') {
    return (
      <>
        <Seo title="Quote request sent" description="Your quote request has been sent to Tindal Holdings." noindex />
        <section className="pb-24 pt-[132px] md:pt-[168px]" aria-labelledby="done-title">
          <div className="frame grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div role="status">
              <CheckCircle2 className="h-14 w-14 text-fern" aria-hidden="true" />
              <h1 id="done-title" className="mt-6 text-headline">
                Thanks, {d.name.trim().split(' ')[0]}. Your request is in.
              </h1>
              <p className="mt-6 max-w-xl text-[1.15rem] text-muted">{site.formSettings.quoteReplyPromise}</p>
              {result?.reference && (
                <p className="chamfer mt-8 inline-block px-5 py-3 text-fog" style={{ '--c': '#23483A', '--cut': '10px' }}>
                  Reference <strong className="num ml-1 text-[1.15rem]">{result.reference}</strong>
                </p>
              )}
              <h2 className="mt-12 text-[1.4rem]">What happens next</h2>
              <ol className="mt-5 space-y-4">
                {[
                  `We ${d.contactPref === 'email' ? 'email' : d.contactPref === 'text' ? 'text' : 'call'} you to set a time for the walk-through.`,
                  'We walk the yard and talk through what it needs.',
                  'You get a written quote. Book only if it suits you.',
                ].map((t, i) => (
                  <li key={t} className="flex gap-4">
                    <span className="num grid h-8 w-8 shrink-0 place-items-center bg-loam text-[0.9rem] text-fog">{i + 1}</span>
                    <span className="pt-1">{t}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/" className="btn-dark">
                  Back to home
                </Link>
                <Link to="/blog" className="btn-line text-loam hover:text-fern">
                  Read the Journal
                </Link>
              </div>
            </div>
            <aside className="chamfer on-dark self-start p-7" style={{ '--c': '#1C1B17', '--cut': '24px' }} aria-label="What you sent">
              <p className="eyebrow text-haze">What you sent</p>
              <div className="mt-5">
                <Summary d={d} step={0} />
              </div>
            </aside>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo
        title="Get a Free Quote"
        description="Request a free lawn care quote from Tindal Holdings in Jamaica, Queens. Answer a few questions about your yard and we will set up a free walk-through."
      />

      {/* Compact hero with the progress bar. */}
      <section aria-labelledby="quote-title" className="on-dark pb-10 pt-[124px] md:pt-[150px]">
        <div className="frame">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="text-haze">Free quote · about 2 minutes</Eyebrow>
              <h1 id="quote-title" className="mt-4 text-headline">
                Tell us about your yard.
              </h1>
            </div>
            <a href={site.phoneHref} className="btn-line text-fog hover:text-sprout">
              <Phone aria-hidden="true" /> Rather talk? {site.phoneDisplay}
            </a>
          </div>

          <div className="mt-10">
            <div
              className="relative h-3 overflow-hidden bg-loam-2"
              role="progressbar"
              aria-label="Quote progress"
              aria-valuemin={1}
              aria-valuemax={STEPS.length}
              aria-valuenow={step + 1}
              aria-valuetext={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step].title}`}
            >
              <div
                className="h-full bg-sprout bg-[repeating-linear-gradient(115deg,rgba(28,27,23,0.25)_0_6px,transparent_6px_14px)] transition-[width] duration-500 ease-out"
                style={{ width: `${Math.max(progress, 4)}%` }}
              />
            </div>
            <ol className="mt-4 grid grid-cols-5 gap-2 text-[0.8rem] sm:text-[0.9rem]">
              {STEPS.map((s, i) => (
                <li key={s.key} className={`flex items-center gap-2 ${i === step ? 'font-semibold text-fog' : i < step ? 'text-sprout' : 'text-haze'}`} aria-current={i === step ? 'step' : undefined}>
                  <span className="num hidden sm:inline">{i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : String(i + 1).padStart(2, '0')}</span>
                  <span className="truncate">{s.short}</span>
                  {i < step && <span className="sr-only">(done)</span>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <form onSubmit={onSubmit} noValidate aria-labelledby="step-title">
            <div className="flex items-center gap-4">
              <span className="num text-[1rem] text-fern">
                {String(step + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
              </span>
              <span className="cut-rule max-w-[8rem]" aria-hidden="true" />
            </div>
            <h2 id="step-title" ref={headingRef} tabIndex={-1} className="mt-3 text-title outline-none">
              {STEPS[step].title}
            </h2>

            {errorList.length > 0 && (
              <div ref={errorRef} tabIndex={-1} role="alert" className="mt-6 border-l-4 border-alert bg-paper p-5 outline-none">
                <p className="font-display font-bold text-alert">
                  {errorList.length === 1 ? 'One thing needs fixing' : `${errorList.length} things need fixing`} before you continue:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.95rem]">
                  {errorList.map(([k, v]) => (
                    <li key={k}>
                      <button type="button" onClick={() => focusField(k)} className="text-left underline underline-offset-4 hover:text-fern">
                        {v}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 space-y-10">
              {step === 0 && (
                <>
                  <Choice name="propertyType" legend="What kind of property is it?" options={OPTIONS.propertyType} value={d.propertyType} onChange={set('propertyType')} error={errors.propertyType} />
                  <Choice name="areas" legend="Which parts of the yard need work?" hint="Choose all that apply." options={OPTIONS.areas} value={d.areas} onChange={set('areas')} error={errors.areas} multiple />
                  <Choice name="lawnSize" legend="Roughly how much lawn is there?" options={OPTIONS.lawnSize} value={d.lawnSize} onChange={set('lawnSize')} error={errors.lawnSize} />
                  <div className="max-w-xs">
                    <TextField name="zip" label="ZIP code of the property" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="11434" value={d.zip} onChange={(e) => set('zip')(e.target.value.replace(/\D/g, ''))} error={errors.zip} />
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <Choice
                    name="services"
                    legend="What would you like done?"
                    hint="Choose all that apply. Not sure? Pick the closest and we will sort out the rest on the walk-through."
                    options={services.map((s) => ({ v: s.slug, label: s.name, hint: s.short }))}
                    value={d.services}
                    onChange={set('services')}
                    error={errors.services}
                    multiple
                  />
                  {needsFrequency(d) && (
                    <div className="animate-rise">
                      <Choice name="frequency" legend="How often should we mow?" options={OPTIONS.frequency} value={d.frequency} onChange={set('frequency')} error={errors.frequency} cols="sm:grid-cols-3" />
                    </div>
                  )}
                </>
              )}

              {step === 2 && (
                <>
                  <Choice name="condition" legend="How does the yard look right now?" options={OPTIONS.condition} value={d.condition} onChange={set('condition')} error={errors.condition} />
                  <Choice name="access" legend="How do we get into the yard?" options={OPTIONS.access} value={d.access} onChange={set('access')} error={errors.access} />
                  <Choice name="pets" legend="Does a dog use the yard?" hint="We check gates twice and look out for anything left on the lawn." options={OPTIONS.pets} value={d.pets} onChange={set('pets')} error={errors.pets} />
                  <Choice name="timing" legend="When would you like to start?" options={OPTIONS.timing} value={d.timing} onChange={set('timing')} error={errors.timing} />
                </>
              )}

              {step === 3 && (
                <>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <TextField name="name" label="Your name" autoComplete="name" value={d.name} onChange={setInput('name')} error={errors.name} />
                    <TextField
                      name="phone"
                      label="Phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="(347) 555-0123"
                      value={d.phone}
                      onChange={(e) => set('phone')(formatPhone(e.target.value))}
                      error={errors.phone}
                    />
                    <TextField name="email" label="Email" type="email" autoComplete="email" placeholder="name@example.com" value={d.email} onChange={setInput('email')} error={errors.email} />
                    <TextField name="street" label="Street address of the property" autoComplete="street-address" placeholder="e.g. 120-21 178th Pl" value={d.street} onChange={setInput('street')} error={errors.street} />
                  </div>
                  <Choice name="contactPref" legend="Best way to reach you?" options={OPTIONS.contactPref} value={d.contactPref} onChange={set('contactPref')} error={errors.contactPref} cols="grid-cols-3" />
                  <TextField
                    name="notes"
                    label="Anything else we should know?"
                    optional
                    textarea
                    rows={4}
                    hint="Problem spots, gate codes, parking, the hedge by the neighbor’s fence…"
                    value={d.notes}
                    onChange={setInput('notes')}
                  />
                </>
              )}

              {step === 4 && (
                <div>
                  <p className="max-w-xl text-[1.08rem] text-muted">
                    Check everything looks right. You can go back to any section to change it. When you send, we get in touch to arrange the
                    walk-through.
                  </p>
                  <div className="chamfer on-dark mt-6 p-6 sm:p-8 lg:hidden" style={{ '--c': '#1C1B17', '--cut': '20px' }}>
                    <Summary d={d} step={step} onEdit={setStep} />
                  </div>
                  <div className="mt-6 hidden lg:block">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {STEPS.slice(0, 4).map((s, i) => (
                        <li key={s.key}>
                          <button type="button" onClick={() => setStep(i)} className="tile w-full items-center justify-between text-left">
                            <span className="font-semibold">{s.title}</span>
                            <span className="inline-flex items-center gap-1 text-[0.9rem] text-fern">
                              <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {d.notes && (
                    <div className="mt-6 border-l-4 border-fern pl-4">
                      <p className="font-semibold">Your notes</p>
                      <p className="mt-1 whitespace-pre-line text-muted">{d.notes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {status === 'error' && (
              <p role="alert" className="mt-8 border-l-4 border-alert bg-paper p-4">
                Something went wrong sending your request. Please try again, or call us on{' '}
                <a href={site.phoneHref} className="font-semibold underline">
                  {site.phoneDisplay}
                </a>
                .
              </p>
            )}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-2 border-loam pt-6">
              {step > 0 ? (
                <button type="button" onClick={() => { setErrors({}); setStep((s) => s - 1); }} className="btn-line text-loam hover:text-fern" disabled={status === 'sending'}>
                  <ArrowLeft aria-hidden="true" /> Back
                </button>
              ) : (
                <span />
              )}
              {step < STEPS.length - 1 ? (
                <button type="submit" className="btn-dark">
                  Continue to {STEPS[step + 1].short.toLowerCase()} <ArrowRight className="arrow" aria-hidden="true" />
                </button>
              ) : (
                <button type="submit" className="btn-primary min-w-[14rem]" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    <>
                      Send my quote request <ArrowRight className="arrow" aria-hidden="true" />
                    </>
                  )}
                </button>
              )}
            </div>
            <p className="sr-only" aria-live="polite">
              {status === 'sending' ? 'Sending your quote request' : ''}
            </p>
          </form>

          {/* Live summary rail. */}
          <aside className="hidden lg:block" aria-label="Your answers so far">
            <div className="chamfer on-dark sticky top-28 p-7" style={{ '--c': '#1C1B17', '--cut': '24px' }}>
              <div className="flex items-center justify-between">
                <p className="eyebrow text-haze">Your answers</p>
                <CutMark className="h-5 w-8" />
              </div>
              <div className="mt-6">
                <Summary d={d} step={step} onEdit={(i) => { setErrors({}); setStep(i); }} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
