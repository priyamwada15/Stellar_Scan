import React from 'react';

export const WindowPanel: React.FC<{
  title: string;
  className?: string;
  children: React.ReactNode;
  onClose?: () => void;
  titleFontSize?: number;
}> = ({ title, className = '', children, onClose, titleFontSize = 10 }) => (
  <div className={`relative border-[2.4px] light:border light:bg-void-light border-solid border-ink/25 ${className}`}>
    <div className="flex items-center justify-between gap-2 px-2 py-1 bg-ink/10 light:bg-ink/4 border-b border-ink/25">
      {onClose ? (
        <span className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
      ) : (
        <span
          aria-hidden="true"
          className="w-3 h-3 flex-shrink-0 border border-ink/25 flex items-center justify-center text-[8px] leading-none text-ink-soft"
        >
          &#8598;
        </span>
      )}
      <span
        className="font-body uppercase tracking-widest text-ink-soft truncate"
        style={{ fontSize: `${titleFontSize}px` }}
      >
        {title}
      </span>
      {onClose ? (
        <button
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="w-3 h-3 flex-shrink-0 border border-ink/25 flex items-center justify-center text-[8px] leading-none text-ink-soft hover:text-ink hover:border-ink/50"
        >
          &#10005;
        </button>
      ) : (
        <span
          aria-hidden="true"
          className="w-3 h-3 flex-shrink-0 border border-ink/25 flex items-center justify-center text-[8px] leading-none text-ink-soft"
        >
          ?
        </span>
      )}
    </div>
    <div className="p-6">{children}</div>
  </div>
);
