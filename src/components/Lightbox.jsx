import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useFocusTrap, useScrollLock } from '@/lib/hooks';
import { sized } from '@/lib/img';

/** Full-screen photo viewer with keyboard arrows, focus trap and a counter. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const ref = useRef(null);
  const open = index !== null;
  useScrollLock(open);
  useFocusTrap(ref, open, onClose);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, items.length, onIndex]);

  if (!open) return null;
  const item = items[index];
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.title}`}
      className="on-dark fixed inset-0 z-[90] flex animate-fade flex-col bg-loam/[0.97]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="frame flex items-center justify-between py-4">
        <p className="num text-[0.95rem] text-haze" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <button type="button" data-autofocus onClick={onClose} className="btn-light !min-h-[46px] !px-4" aria-label="Close photo viewer">
          <X aria-hidden="true" /> Close
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img key={item.src} src={sized(item.src, 1800)} alt={item.alt} className="clip-cut-lg max-h-full max-w-full animate-fade object-contain" />
        <button
          type="button"
          onClick={() => onIndex((index - 1 + items.length) % items.length)}
          className="btn-light absolute left-2 top-1/2 !h-12 !min-h-0 !w-12 -translate-y-1/2 !p-0 sm:left-5"
          aria-label="Previous photo"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onIndex((index + 1) % items.length)}
          className="btn-light absolute right-2 top-1/2 !h-12 !min-h-0 !w-12 -translate-y-1/2 !p-0 sm:right-5"
          aria-label="Next photo"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="frame py-5">
        <p className="font-display text-[1.25rem] font-bold">{item.title}</p>
        <p className="mt-1 max-w-2xl text-haze">{item.caption}</p>
      </div>
    </div>
  );
}
