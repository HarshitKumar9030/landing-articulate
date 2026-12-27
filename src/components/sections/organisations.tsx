import { ArrowRight } from "lucide-react";
import { APP_CONTENT } from "@/constants";
import { buttonIconStyles, buttonStyles } from "../ui/button";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

const ROLLOUT_TONES = ["bg-[#cdcfdf] text-[#161b2e]", "bg-[#a9aecb] text-[#161b2e]", "bg-[#4a5182] text-white", "bg-[#161b2e] text-white dark:bg-white dark:text-[#161b2e]"];

// Arrow shapes on large screens, so the four stages read as one path.
const ROLLOUT_SHAPES = [
  "lg:[clip-path:polygon(0_0,calc(100%-24px)_0,100%_50%,calc(100%-24px)_100%,0_100%)]",
  "lg:[clip-path:polygon(0_0,calc(100%-24px)_0,100%_50%,calc(100%-24px)_100%,0_100%,24px_50%)] lg:-ml-4 lg:pl-14",
];

export function Organisations({ onContactOpen }: { onContactOpen: () => void }) {
  const content = APP_CONTENT.organisations;

  return (
    <section id="organisations" className={`${SECTION_CLASS} bg-[var(--tint)]`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow={content.eyebrow} lead={content.headlineLead} accent={content.headlineAccent} copy={content.copy} />

        <ul className="mb-0 mt-14 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-14">
          {content.offers.map((offer) => (
            <li key={offer.title}>
              <h3 className="m-0 font-sans text-[26px] font-semibold tracking-tight text-[var(--ink)]">{offer.title}</h3>
              <p className="mb-0 mt-3 max-w-xs font-sans text-[16px] leading-relaxed text-[var(--muted)]">{offer.copy}</p>
            </li>
          ))}
        </ul>

        <h3 className="mb-5 mt-16 font-sans text-[17px] font-semibold text-[var(--ink)]">{content.rolloutLabel}</h3>
        <ol className="m-0 grid list-none gap-1.5 p-0 lg:grid-cols-4 lg:gap-0">
          {content.rollout.map((step, index) => (
            <li key={step} className={`flex min-h-[76px] items-center gap-3 rounded-2xl px-6 font-sans text-[16px] font-medium lg:rounded-none lg:pl-11 lg:pr-8 ${ROLLOUT_TONES[index]} ${ROLLOUT_SHAPES[index === 0 ? 0 : 1]}`}>
              <span className="tabular-nums opacity-75">{index + 1}</span>{step}
            </li>
          ))}
        </ol>

        <button type="button" onClick={onContactOpen} className={buttonStyles({ size: "lg", className: "mt-10" })}>
          {content.cta}<ArrowRight aria-hidden="true" className={buttonIconStyles} />
        </button>
      </div>
    </section>
  );
}
