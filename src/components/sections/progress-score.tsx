import { APP_CONTENT } from "@/constants";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

export function ProgressScore() {
  const content = APP_CONTENT.progress;

  return (
    <section className={`${SECTION_CLASS} bg-[var(--tint)]`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow={content.eyebrow} lead={content.headlineLead} accent={content.headlineAccent} copy={content.copy} />

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <ol className="m-0 grid list-none gap-8 p-0">
            {content.stages.map((stage) => (
              <li key={stage.title}>
                <h3 className="m-0 font-sans text-[19px] font-semibold tracking-tight text-[var(--ink)]">{stage.title}</h3>
                <p className="mb-0 mt-1.5 max-w-sm font-sans text-[16px] leading-relaxed text-[var(--muted)]">{stage.copy}</p>
              </li>
            ))}
          </ol>

          <figure className="m-0 rounded-[2rem] bg-[#161b2e] p-6 text-white ring-1 ring-white/10 sm:p-10">
            <ul className="m-0 grid list-none grid-cols-5 gap-2 p-0 sm:gap-6">
              {content.skills.map((skill) => (
                <li key={skill.name} className="flex flex-col items-center gap-4">
                  <div aria-hidden="true" className="relative h-[240px] w-full max-w-[68px] overflow-hidden rounded-full bg-[#2b3157] sm:h-[300px]">
                    <div className="absolute inset-x-0 bottom-0 rounded-full bg-[#cdcfdf]" style={{ height: `${skill.after}%` }} />
                    <div className="absolute inset-x-[22%] border-t-2 border-dashed border-[#161b2e]" style={{ bottom: `${skill.before}%` }} />
                  </div>
                  <span className="text-center font-sans text-[11px] font-medium sm:text-[15px]">{skill.name}</span>
                </li>
              ))}
            </ul>
            <figcaption className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-[14px] text-white/75">
              <span className="flex items-center gap-2"><span aria-hidden="true" className="w-6 border-t-2 border-dashed border-white/75" />Day 1</span>
              <span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-full bg-[#cdcfdf]" />Week 12</span>
              <span>Illustrative scorecard</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
