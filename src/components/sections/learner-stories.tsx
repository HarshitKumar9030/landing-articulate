import Image from "next/image";
import { APP_CONTENT } from "@/constants";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

export function LearnerStories() {
  const { before, after, ...content } = APP_CONTENT.stories;

  return (
    <section className={`${SECTION_CLASS} bg-[var(--bg)]`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow={content.eyebrow} lead={content.headlineLead} accent={content.headlineAccent} />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <figure className="m-0 flex flex-col justify-between gap-10 rounded-[2rem] bg-[var(--surface)] p-8 text-[var(--ink)] ring-1 ring-[color:color-mix(in_srgb,var(--ink)_12%,transparent)] md:p-10">
            <blockquote className="m-0 font-sans text-[clamp(20px,2vw,26px)] leading-snug tracking-tight">“{before.quote}”</blockquote>
            <figcaption className="font-sans text-[16px] font-semibold">{before.week}</figcaption>
          </figure>
          <figure className="relative m-0 flex flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-[#4a5182] p-8 text-white md:p-10 sm:pr-[190px] md:pr-[210px]">
            <blockquote className="m-0 font-sans text-[clamp(24px,2.7vw,36px)] font-medium leading-[1.2] tracking-tight">“{after.quote}”</blockquote>
            <figcaption className="font-sans text-[16px] font-semibold">{after.week}</figcaption>
            <Image src="/images/brochure/closed-it.webp" alt="" width={288} height={408} className="absolute -bottom-4 right-5 hidden h-[250px] w-auto sm:block" />
          </figure>
        </div>
      </div>
    </section>
  );
}
