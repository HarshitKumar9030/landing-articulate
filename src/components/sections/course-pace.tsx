import { APP_CONTENT } from "@/constants";

const HEIGHTS = ["lg:h-[110px]", "lg:h-[150px]", "lg:h-[190px]", "lg:h-[230px]"];

export function CoursePace() {
  const content = APP_CONTENT.courses.pace;

  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:items-end lg:gap-16">
      <div>
        <h3 className="m-0 font-sans text-[clamp(28px,3vw,40px)] font-semibold tracking-tight text-[var(--ink)]">{content.title}</h3>
        <p className="mb-0 mt-4 max-w-sm font-sans text-[16px] leading-relaxed text-[var(--muted)]">{content.copy}</p>
      </div>
      <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        {content.options.map((option, index) => (
          <li key={option.name} className={`flex flex-col justify-between gap-4 rounded-2xl bg-[var(--deep-bg)] p-5 text-[var(--deep-ink)] ring-1 ring-white/10 ${HEIGHTS[index]}`}>
            <span className="font-sans text-[15px] opacity-80">{option.name}</span>
            <span className="font-sans text-[26px] font-semibold leading-none tracking-tight">{option.length}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
