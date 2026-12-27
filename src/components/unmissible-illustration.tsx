const ART = "/images/brochure";

/** The "um… uh…" to "Unmissible!" drawing from the brochure cover. */
export function UnmissibleIllustration({ className = "" }: { className?: string }) {
  const bubble = "fill-white stroke-[#161b2e]";
  const speech = "fill-[#161b2e] font-[family-name:var(--font-hand)]";
  const disc = "fill-white/45 dark:fill-[#252a4a]";

  return (
    <svg role="img" aria-label="A nervous speaker saying “um… uh…” becomes a confident one who is “Unmissible!”" viewBox="0 0 610 420" className={className}>
      <circle cx="138" cy="290" r="126" className={disc} />
      <circle cx="415" cy="235" r="183" className={disc} />
      <rect x="30" y="402" width="560" height="8" rx="4" className="fill-[#4a5182]" />
      <image href={`${ART}/nervous.webp`} x="61" y="206" width="154" height="218" />
      <image href={`${ART}/unmissible.webp`} x="302" y="112" width="226" height="320" />
      <path d="M232 266h38m-14-13 14 13-14 13" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="stroke-[var(--ink)]" />
      <g strokeWidth="3" strokeLinejoin="round">
        <path className={bubble} d="M57 146h132q8 0 8 8v34q0 8-8 8h-58l-13 13-4-13H57q-8 0-8-8v-34q0-8 8-8Z" />
        <path className={bubble} d="M321 14h204q8 0 8 8v40q0 8-8 8h-94l-14 15-5-15h-91q-8 0-8-8V22q0-8 8-8Z" />
      </g>
      <text x="123" y="180" textAnchor="middle" fontSize="27" className={speech}>um… uh…</text>
      <text x="423" y="53" textAnchor="middle" fontSize="36" className={speech}>Unmissible!</text>
    </svg>
  );
}
