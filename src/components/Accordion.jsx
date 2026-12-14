import { useId, useState } from 'react';
import { Plus } from 'lucide-react';

/**
 * Accessible accordion: each question is a button with aria-expanded that
 * controls a labelled region. Several items may be open at once.
 */
export function AccordionItem({ q, a, defaultOpen = false, dark = false, headingLevel = 3 }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const H = `h${headingLevel}`;
  return (
    <div className={`border-b ${dark ? 'border-rule-dark' : 'border-rule'}`}>
      <H className="font-sans">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((v) => !v)}
          className={`group flex w-full items-start justify-between gap-6 py-5 text-left font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.01em] sm:text-[1.25rem] ${
            dark ? 'hover:text-orange' : 'hover:text-fern'
          }`}
        >
          <span>{q}</span>
          <span
            aria-hidden="true"
            className={`chamfer mt-0.5 grid h-8 w-8 shrink-0 place-items-center transition-colors ${open ? 'text-loam' : dark ? 'text-fog' : 'text-loam'}`}
            style={{ '--c': open ? '#F25A1E' : dark ? '#2A2822' : '#D8C9A0', '--cut': '7px' }}
          >
            <Plus className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
          </span>
        </button>
      </H>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        hidden={!open}
        className={`max-w-2xl pb-6 pr-12 text-[1.03rem] leading-relaxed ${dark ? 'text-haze' : 'text-muted'}`}
      >
        {a}
      </div>
    </div>
  );
}
