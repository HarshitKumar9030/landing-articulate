import Image from "next/image";
import { APP_CONTENT } from "@/constants";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

const ROOM = ["room-phone", "room-yawn", "room-asleep"];

export function LostRooms() {
  const content = APP_CONTENT.lostRooms;

  return (
    <section className={`${SECTION_CLASS} bg-[var(--bg)]`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow={content.eyebrow} lead={content.headlineLead} accent={content.headlineAccent} copy={content.copy} />

        <dl className="mb-0 mt-14 grid gap-10 border-t border-[color:color-mix(in_srgb,var(--ink)_14%,transparent)] pt-10 sm:grid-cols-2">
          {content.stats.map((stat) => (
            <div key={stat.value} className="flex flex-col-reverse justify-end gap-3">
              <dt className="max-w-xs font-sans text-[16px] leading-relaxed text-[var(--muted)]">{stat.label}</dt>
              <dd className="m-0 font-sans text-[clamp(56px,8vw,112px)] font-semibold leading-none tracking-[-.05em] text-[var(--ink)]">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="rounded-[2rem] bg-[var(--deep-bg)] p-8 text-[var(--deep-ink)] md:p-10">
            <p className="m-0 font-sans text-[clamp(20px,2vw,26px)] leading-snug tracking-tight">{content.scene}</p>
            <p className="mb-0 mt-8 font-sans text-[16px] font-medium leading-relaxed opacity-80">{content.promise}</p>
          </div>
          <div className="flex flex-col justify-center">
            <div aria-hidden="true" className="mb-6 flex items-end gap-4">
              {ROOM.map((name) => <Image key={name} src={`/images/brochure/${name}.webp`} alt="" width={198} height={198} className="size-20 rounded-full bg-[#e3e6f1] object-cover dark:bg-[#8e94b5]" />)}
              <span className="mb-3 -rotate-3 font-[family-name:var(--font-hand)] text-[20px] text-[var(--muted)]">the room, around minute three</span>
            </div>
            <ul className="m-0 grid list-none gap-4 p-0">
              {content.points.map((point) => (
                <li key={point} className="flex gap-3 font-sans text-[16px] leading-relaxed text-[var(--ink)]">
                  <svg aria-hidden="true" viewBox="0 0 10 12" className="mt-[7px] h-3 w-2.5 shrink-0 fill-[var(--primary)]"><path d="M0 0l10 6-10 6z" /></svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mb-0 mt-10 font-sans text-[13px] leading-relaxed text-[var(--muted)]">{content.sources}</p>
      </div>
    </section>
  );
}
