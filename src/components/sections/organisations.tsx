import { ArrowRight } from "lucide-react";
import { APP_CONTENT } from "@/constants";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

export function Organisations({ onContactOpen }: { onContactOpen: () => void }) {
  const content = APP_CONTENT.organisations;

  return (
    <section id="organisations" className={`${SECTION_CLASS} bg-[var(--tint)]`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow={content.eyebrow} lead={content.headlineLead} accent={content.headlineAccent} copy={content.copy} />

        <ul className="mb-0 mt-14 grid list-none gap-10 p-0 md:grid-cols-3">
          {content.offers.map((offer) => (
            <li key={offer.title} className="border-t-2 border-[var(--ink)] pt-6">
              <h3 className="m-0 font-sans text-[26px] font-semibold tracking-tight text-[var(--ink)]">{offer.title}</h3>
              <p className="mb-0 mt-3 max-w-xs font-sans text-[16px] leading-relaxed text-[var(--muted)]">{offer.copy}</p>
            </li>
          ))}
        </ul>

        <h3 className="mb-5 mt-16 font-sans text-[17px] font-semibold text-[var(--ink)]">{content.rolloutLabel}</h3>
        <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {content.rollout.map((step, index) => (
            <li key={step} className="flex items-center gap-3 rounded-2xl bg-[var(--surface)] px-5 py-5 font-sans text-[16px] font-medium text-[var(--ink)]">
              <span className="tabular-nums text-[var(--muted)]">{index + 1}</span>{step}
            </li>
          ))}
        </ol>

        <button type="button" onClick={onContactOpen} className="group mt-10 inline-flex h-13 cursor-pointer items-center gap-2 rounded-full bg-[var(--ink)] px-8 font-sans text-[15px] font-medium text-[var(--bg)] transition-transform hover:scale-[1.02] active:scale-[0.98]">
          {content.cta}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
}
