import Image from "next/image";
import { APP_CONTENT } from "@/constants";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

export function Mentors() {
  const content = APP_CONTENT.mentors;

  return (
    <section id="mentors" className={`${SECTION_CLASS} bg-[var(--bg)]`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow={content.eyebrow} lead={content.headlineLead} accent={content.headlineAccent} copy={content.copy} />

        <ul className="mb-0 mt-14 grid list-none gap-x-6 gap-y-12 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((mentor) => (
            <li key={mentor.name}>
              <Image src={mentor.image} alt={mentor.name} width={627} height={627} sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw" className="aspect-square w-full rounded-[1.5rem] object-cover" />
              <h3 className="mb-0 mt-5 font-sans text-[21px] font-semibold tracking-tight text-[var(--ink)]">{mentor.name}</h3>
              <p className="mb-0 mt-1 font-sans text-[15px] font-medium text-[var(--primary)]">{mentor.field}</p>
              <p className="mb-0 mt-3 font-sans text-[15px] leading-relaxed text-[var(--ink)]">{mentor.focus}</p>
              <p className="mb-0 mt-2 font-sans text-[14px] leading-relaxed text-[var(--muted)]">{mentor.background}</p>
            </li>
          ))}
          <li className="flex flex-col justify-end rounded-[1.5rem] border-2 border-dashed border-[color:color-mix(in_srgb,var(--ink)_22%,transparent)] p-6">
            <span aria-hidden="true" className="mb-auto font-sans text-[44px] font-light leading-none text-[var(--ink)]">+</span>
            <h3 className="mb-0 mt-10 font-sans text-[21px] font-semibold tracking-tight text-[var(--ink)]">{content.bench.title}</h3>
            <p className="mb-0 mt-3 font-sans text-[15px] leading-relaxed text-[var(--muted)]">{content.bench.copy}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
