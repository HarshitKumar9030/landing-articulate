import type { ReactNode } from "react";
import { Reveal } from "../reveal";

type SectionHeadingProps = { eyebrow: string; lead: string; accent: string; copy?: string; children?: ReactNode };

export const SECTION_CLASS = "relative scroll-mt-16 px-[clamp(24px,5vw,80px)] py-20 md:py-28";

export function SectionHeading({ eyebrow, lead, accent, copy, children }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
        <div>
          <div className="mb-6 inline-flex rounded-full bg-[color:color-mix(in_srgb,var(--ink)_5%,transparent)] px-4 py-1.5 font-sans text-[13px] font-medium tracking-tight text-[var(--ink)]">{eyebrow}</div>
          <h2 className="m-0 max-w-4xl text-balance font-sans text-[clamp(36px,5vw,72px)] font-semibold leading-[1] tracking-[-.04em] text-[var(--ink)]">
            {lead} <span className="text-[color:color-mix(in_srgb,var(--ink)_52%,transparent)]">{accent}</span>
          </h2>
        </div>
        {copy && <p className="m-0 max-w-md font-sans text-[16px] leading-relaxed text-[var(--muted)] lg:justify-self-end">{copy}</p>}
        {children}
      </div>
    </Reveal>
  );
}
