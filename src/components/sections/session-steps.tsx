import Image from "next/image";
import { APP_CONTENT } from "@/constants";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

const TONES = ["bg-[#cdcfdf] text-[#161b2e]", "bg-[#a9aecb] text-[#161b2e]", "bg-[#4a5182] text-white", "bg-[#161b2e] text-white dark:bg-white dark:text-[#161b2e]"];

export function SessionSteps() {
  const content = APP_CONTENT.session;

  return (
    <section id="method" className={`${SECTION_CLASS} bg-[var(--tint)]`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow={content.eyebrow} lead={content.headlineLead} accent={content.headlineAccent} copy={content.copy} />

        {/* On large screens each column is as wide as its share of the hour. */}
        <ol className="mb-0 mt-14 grid list-none gap-8 p-0 sm:grid-cols-2 lg:grid-cols-[14fr_20fr_18fr_14fr] lg:gap-2">
          {content.steps.map((step, index) => (
            <li key={step.title} className="flex flex-col">
              <span className="mb-3 font-sans text-[14px] font-medium tabular-nums text-[var(--muted)]">{step.time}</span>
              <h3 className={`m-0 flex min-h-[104px] items-end rounded-2xl p-5 font-sans text-[20px] font-semibold leading-tight tracking-tight ${TONES[index]}`}>{step.title}</h3>
              <p className="mb-0 mt-4 max-w-sm pr-4 font-sans text-[15px] leading-relaxed text-[var(--ink)]">{step.copy}</p>
            </li>
          ))}
        </ol>

        <div aria-hidden="true" className="mt-14 flex items-end justify-center gap-8 sm:gap-16">
          <Character name="mentor" speech="Pause. Your “umm” is just thinking time." />
          <Character name="learner" speech="Got it!" />
        </div>
      </div>
    </section>
  );
}

function Character({ name, speech }: { name: string; speech: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="mb-1 max-w-[190px] rounded-xl border-2 border-[#161b2e] bg-white px-4 py-2 text-center font-[family-name:var(--font-hand)] text-[19px] leading-tight text-[#161b2e]">{speech}</span>
      <Image src={`/images/brochure/${name}.webp`} alt="" width={288} height={408} className="h-[190px] w-auto dark:rounded-2xl dark:bg-[#8e94b5]" />
    </div>
  );
}
