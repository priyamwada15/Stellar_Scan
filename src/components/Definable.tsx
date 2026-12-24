import React, { useState, useRef, useEffect } from 'react';

const DEFAULT_BUTTON_CLASSES =
  'font-body text-ink underline decoration-dotted decoration-phosphor/40 light:decoration-phosphor underline-offset-4 hover:bg-ink/10';

export const Definable: React.FC<{
  label: string;
  definition: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ label, definition, className, style }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <span ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={className || DEFAULT_BUTTON_CLASSES}
        style={style}
      >
        {label}
      </button>
      {open && (
        <div className="absolute z-30 right-0 top-full mt-2 w-56 p-3 bg-void-dark border border-ink/30 text-label text-ink-soft leading-relaxed font-body shadow-[var(--shadow-popover)]">
          {definition}
        </div>
      )}
    </span>
  );
};
