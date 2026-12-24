import React from 'react';
import { ThemeToggle } from './ThemeToggle';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mb-16">
    <h2 className="font-headline text-heading text-ink font-bold uppercase mb-6 tracking-tighter border-b border-ink/20 pb-3">
      {title}
    </h2>
    {children}
  </section>
);

const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="font-mono text-label text-ink-soft bg-void px-1.5 py-0.5 border border-ink/10">
    {children}
  </code>
);

const TYPE_TOKENS = [
  { name: 'Display', token: '--text-display', className: 'text-display', font: 'font-headline', usage: 'Page hero titles — Search History, Initialize Scanner, constellation name' },
  { name: 'Title', token: '--text-title', className: 'text-title', font: 'font-headline', usage: 'App title, modal titles, major full-screen status headings' },
  { name: 'Heading', token: '--text-heading', className: 'text-heading', font: 'font-headline', usage: 'Section headers within a page — Astronomical Profile, Observation Metrics' },
  { name: 'Body', token: '--text-body', className: 'text-body', font: 'font-body', usage: 'Primary paragraph text' },
  { name: 'Body Sm', token: '--text-body-sm', className: 'text-body-sm', font: 'font-body', usage: 'Secondary text, data values, button labels' },
  { name: 'Label', token: '--text-label', className: 'text-label', font: 'font-body', usage: 'Uppercase field labels, captions, breadcrumbs, meta text' },
];

const COLOR_TOKENS = [
  { name: 'Phosphor', token: '--color-phosphor', className: 'bg-phosphor', dark: '#2ECC58', light: '#2ECC58', usage: 'Brand accent: primary button, cursor, constellation lines, underlines. Never text in light mode' },
  { name: 'Signal', token: '--color-signal', className: 'bg-signal', dark: '#2ECC58', light: '#14752F', usage: 'Accent-colored text, darkened in light mode so it stays readable' },
  { name: 'Ink', token: '--color-ink', className: 'bg-ink', dark: '#2ECC58', light: '#1D1D1F', usage: 'Text, hairlines and neutral fills' },
  { name: 'Star', token: '--color-star', className: 'bg-star', dark: '#2ECC58', light: '#1D1D1F', usage: 'Star points in the constellation chart and export card' },
  { name: 'Accent', token: '--color-accent', className: 'bg-accent', dark: '#35E6FF', light: '#1D1D1F', usage: 'Numeric values inside hatched meters' },
  { name: 'Void', token: '--color-void', className: 'bg-void', dark: '#0D0D0D', light: '#F5F5F7', usage: 'Base page background' },
  { name: 'Void Dark', token: '--color-void-dark', className: 'bg-void-dark', dark: '#020302', light: '#FFFFFF', usage: 'Input fields and visualizer backgrounds' },
  { name: 'Void Light', token: '--color-void-light', className: 'bg-void-light', dark: '#0B0D09', light: '#FFFFFF', usage: 'Raised surfaces: cards, panels, modal backgrounds' },
  { name: 'Danger', token: '--color-danger', className: 'bg-danger', dark: '#EF4444', light: '#C9000F', usage: 'Errors and destructive actions only' },
];

const TEXT_STEPS = ['text-ink', 'text-ink-soft', 'text-ink-muted', 'text-ink-faint'];

const NEW_COMPONENTS = [
  { name: 'WindowPanel', file: 'src/components/WindowPanel.tsx', usage: 'Panel shell with a window-chrome title bar and corner glyphs — the default container for detail-screen sections.' },
  { name: 'Meter', file: 'src/components/Meter.tsx', usage: 'Horizontal hatched bar gauge with a cyan numeric readout — used for observation metrics.' },
  { name: 'DitherField', file: 'src/components/DitherField.tsx', usage: 'Procedural dithered pixel texture with a light direction — gives flat surfaces a printed/CRT grain.' },
  { name: 'Waveform', file: 'src/components/Waveform.tsx', usage: 'Pixel-block telemetry strip — decorative "signal alive" readout in the header.' },
];

const BUTTON_VARIANTS: { label: string; classes: string; code: string }[] = [
  { label: 'INITIALIZE_SCAN', classes: 'btn btn-primary px-6 py-3', code: 'btn btn-primary' },
  { label: 'RESET_INPUT_', classes: 'btn btn-outline px-6 py-3', code: 'btn btn-outline' },
  { label: 'INITIALIZE_SCAN', classes: 'btn btn-disabled px-6 py-3', code: 'btn btn-disabled' },
  { label: 'CONFIRM', classes: 'btn btn-danger px-6 py-3', code: 'btn btn-danger' },
  { label: 'ERASE', classes: 'btn btn-danger-outline px-6 py-3', code: 'btn btn-danger-outline' },
  { label: '[Config]', classes: 'btn-compact btn-outline px-2 py-1', code: 'btn-compact btn-outline' },
  { label: '[X]', classes: 'btn-compact btn-outline px-2 py-1', code: 'btn-compact btn-outline' },
];

export const DesignSystem: React.FC = () => {
  return (
    <main className="pt-16 pb-32 px-6 max-w-5xl mx-auto">
      <header className="mb-4 pt-8">
        <div className="mb-6"><ThemeToggle /></div>
        <div className="inline-block px-3 py-1 bg-void-light mb-4">
          <span className="font-body text-label text-ink tracking-[0.2em] uppercase glow-text">
            Internal Reference // Not User Facing
          </span>
        </div>
        <h1 className="font-headline text-display font-extrabold tracking-tighter text-ink glow-text leading-none uppercase mb-3">
          Design System
        </h1>
        <p className="font-body text-body text-ink-soft leading-relaxed max-w-2xl">
          The token set and component rules behind Stellar Scan. Every screen in the app should be built
          from what's documented on this page — if a value isn't here, it isn't a sanctioned part of the system.
        </p>
      </header>

      {/* Fonts */}
      <Section title="Fonts">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-void-light p-6 border border-ink/10">
            <div className="font-body text-label text-ink-muted uppercase mb-2">font-headline</div>
            <div className="font-headline text-heading text-ink mb-3">VT323</div>
            <p className="font-body text-body-sm text-ink-soft leading-relaxed">
              Titles and headers <span className="text-ink">only</span>: page titles, section headers, modal titles.
              Never for body content, labels, values, or buttons.
            </p>
          </div>
          <div className="bg-void-light p-6 border border-ink/10">
            <div className="font-body text-label text-ink-muted uppercase mb-2">font-body</div>
            <div className="font-body text-heading text-ink mb-3">JetBrains Mono</div>
            <p className="font-body text-body-sm text-ink-soft leading-relaxed">
              Everything that isn't a title: paragraphs, labels, values, buttons, nav, breadcrumbs, badges.
              This is the default — <Code>body</Code> inherits it globally.
            </p>
          </div>
          <div className="bg-void-light p-6 border border-ink/10">
            <div className="font-body text-label text-ink-muted uppercase mb-2">font-mono</div>
            <div className="font-mono text-heading text-ink mb-3">JetBrains Mono</div>
            <p className="font-body text-body-sm text-ink-soft leading-relaxed">
              Reserved for raw technical readouts: boot log lines, star RA/DEC coordinates. Currently the
              same typeface as <Code>font-body</Code> — kept as a separate token since the two roles are
              conceptually distinct and may diverge again later.
            </p>
          </div>
        </div>
      </Section>

      {/* Type Scale */}
      <Section title="Type Scale">
        <p className="font-body text-body-sm text-ink-soft mb-6 max-w-2xl leading-relaxed">
          Six semantic sizes. Every piece of text in the app resolves to one of these — no arbitrary{' '}
          <Code>text-[10px]</Code> or ad-hoc <Code>text-sm</Code> values. The sliders in the Type Scale panel
          (top right, dev only) tweak these live.
        </p>
        <div className="flex flex-col gap-px bg-ink/10">
          {TYPE_TOKENS.map((t) => (
            <div key={t.name} className="bg-void-light p-4 md:p-6 grid grid-cols-1 md:grid-cols-[140px_1fr] gap-2 md:gap-6 items-baseline">
              <div>
                <div className="font-body text-label text-ink uppercase tracking-widest">{t.name}</div>
                <Code>{t.token}</Code>
              </div>
              <div className={`${t.font} text-ink truncate ${t.className}`}>
                The quick brown fox
              </div>
              <div className="md:col-span-2 font-body text-label text-ink-muted">{t.usage} — <Code>{t.className}</Code></div>
            </div>
          ))}
        </div>
      </Section>

      {/* Colors */}
      <Section title="Colors">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink/10 mb-6">
          {COLOR_TOKENS.map((c) => (
            <div key={c.name} className="bg-void-light p-4 flex items-center gap-4">
              <div className={`w-14 h-14 flex-shrink-0 border border-ink/20 ${c.className}`} />
              <div className="min-w-0">
                <div className="font-body text-body-sm text-ink uppercase tracking-widest">{c.name}</div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Code>{c.token}</Code>
                  <Code>dark {c.dark}</Code>
                  <Code>light {c.light}</Code>
                </div>
                <p className="font-body text-label text-ink-muted leading-snug">{c.usage}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="font-body text-body-sm text-ink-soft mb-3">
          Text steps, strongest to faintest. Each one is tuned separately for dark and light mode:
        </p>
        <div className="flex flex-wrap gap-3">
          {TEXT_STEPS.map((step) => (
            <div key={step} className="bg-void-light border border-ink/10 px-3 py-2 text-center">
              <div className={`font-body text-body-sm ${step}`}>Aa</div>
              <Code>{step}</Code>
            </div>
          ))}
        </div>
      </Section>

      {/* Buttons */}
      <Section title="Buttons">
        <p className="font-body text-body-sm text-ink-soft mb-6 max-w-2xl leading-relaxed">
          Every button composes exactly one size class (<Code>btn</Code> or <Code>btn-compact</Code>) with
          exactly one fill variant. Padding/width stay per-instance.
        </p>
        <div className="flex flex-wrap gap-4 items-center">
          {BUTTON_VARIANTS.map((b, i) => (
            <div key={i} className="flex flex-col items-start gap-2">
              <button type="button" className={b.classes} tabIndex={-1}>
                {b.label}
              </button>
              <Code>{b.code}</Code>
            </div>
          ))}
        </div>
      </Section>

      {/* Radius */}
      <Section title="Radius &amp; Shape">
        <p className="font-body text-body-sm text-ink-soft mb-6 max-w-2xl leading-relaxed">
          Every container, card, and button is a hard right angle — <Code>0px</Code> radius. The only curves
          in the app are things that are actually circles by nature (star points, status dots), plus one
          documented exception: the CRT bezel housing (see Ground Rules below).
        </p>
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 bg-void-light border border-ink/30" />
            <Code>0px radius</Code>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-star shadow-[var(--glow-star)]" />
            <Code>rounded-full (circles only)</Code>
          </div>
        </div>
      </Section>

      {/* CRT terminal components */}
      <Section title="CRT Terminal Components">
        <p className="font-body text-body-sm text-ink-soft mb-6 max-w-2xl leading-relaxed">
          Shared building blocks introduced by the CRT-terminal restyle. Reach for these before hand-rolling
          a new panel, gauge, or texture.
        </p>
        <div className="flex flex-col gap-px bg-ink/10 mb-6">
          {NEW_COMPONENTS.map((c) => (
            <div key={c.name} className="bg-void-light p-4 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-6">
              <div>
                <div className="font-body text-body-sm text-ink uppercase tracking-widest">{c.name}</div>
                <Code>{c.file}</Code>
              </div>
              <p className="font-body text-label text-ink-soft leading-snug">{c.usage}</p>
            </div>
          ))}
        </div>
        <p className="font-body text-body-sm text-ink-soft max-w-2xl leading-relaxed">
          <Code>.btn-toolbar</Code> (<Code>src/index.css</Code>) — opt-in container that collapses the shared
          edges of a row of <Code>.btn</Code>/<Code>.btn-compact</Code> siblings so they read as one bracket
          toolbar strip instead of separate buttons. Not the default for every button group.
        </p>
      </Section>

      {/* Rules */}
      <Section title="Ground Rules">
        <ul className="font-body text-body-sm text-ink-soft space-y-3 list-none">
          <li className="flex gap-3"><span className="text-ink">›</span> VT323 (<Code>font-headline</Code>) is for titles and headers only — never body content, labels, values, or buttons.</li>
          <li className="flex gap-3"><span className="text-ink">›</span> Every text size must be one of the six type-scale tokens above — no arbitrary pixel values.</li>
          <li className="flex gap-3"><span className="text-ink">›</span> Every button composes <Code>.btn</Code>/<Code>.btn-compact</Code> with a single fill variant — no one-off button styling.</li>
          <li className="flex gap-3"><span className="text-ink">›</span> Destructive actions use the <Code>danger</Code> color token, never a raw Tailwind color like <Code>red-500</Code>.</li>
          <li className="flex gap-3"><span className="text-ink">›</span> No border-radius except on elements that are genuinely circular.</li>
          <li className="flex gap-3"><span className="text-ink">›</span> <strong className="text-ink font-normal">Approved exception (radius):</strong> <Code>CrtBezel.tsx</Code> uses <Code>rounded-[34px]</Code> on its outer shell — it depicts a physical monitor housing, not a UI container.</li>
          <li className="flex gap-3"><span className="text-ink">›</span> <strong className="text-ink font-normal">Approved exception (type scale):</strong> <Code>WindowPanel.tsx</Code> and <Code>ExportCard.tsx</Code> use <Code>text-[8px]</Code> for the purely decorative corner glyphs in window chrome. Decorative glyphs only — never for readable copy.</li>
          <li className="flex gap-3"><span className="text-ink">›</span> This page is unlinked from the app's navigation by design — it's a reference for whoever's building the UI, not a user-facing feature.</li>
        </ul>
      </Section>
    </main>
  );
};
