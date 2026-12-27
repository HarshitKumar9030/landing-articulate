import Image from "next/image";
import { APP_CONTENT } from "@/constants";

export function FoundersNote() {
  const content = APP_CONTENT.founders;

  return (
    <section className="bg-[var(--deep-bg)] px-[clamp(24px,5vw,80px)] py-20 text-[var(--deep-ink)] md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="m-0 font-sans text-[clamp(36px,5.6vw,78px)] font-semibold leading-[1.02] tracking-[-.045em]">
          <span className="block opacity-60">{content.headlineLead}</span>
          <span className="block">{content.headlineAccent}</span>
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="m-0 font-sans text-[16px] font-semibold">{content.eyebrow}</p>
            {content.paragraphs.map((paragraph) => <p key={paragraph} className="mb-0 mt-4 max-w-xl font-sans text-[17px] leading-relaxed opacity-80">{paragraph}</p>)}
          </div>
          <ul className="m-0 grid list-none content-start gap-5 p-0">
            {content.people.map((person) => (
              <li key={person.name} className="flex items-center gap-4">
                <span className="size-16 shrink-0 overflow-hidden rounded-full">
                  <Image src={person.image} alt="" width={128} height={128} className="size-full scale-150 object-cover object-[50%_25%]" />
                </span>
                <div>
                  <p className="m-0 font-sans text-[18px] font-semibold tracking-tight">{person.name}</p>
                  <p className="m-0 font-sans text-[15px] opacity-75">{person.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
