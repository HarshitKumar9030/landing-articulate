import { APP_CONTENT } from "@/constants";
import { RollingNumber } from "../ui/rolling-number";

export function Numbers() {
  return (
    <section aria-label="ArticulateX in numbers" className="bg-[var(--deep-bg)] px-[clamp(24px,5vw,80px)] py-14 text-[var(--deep-ink)] md:py-20">
      <dl className="mx-auto my-0 grid max-w-[1200px] gap-10 sm:grid-cols-3">
        {APP_CONTENT.numbers.map((item) => (
          <div key={item.label} className="flex flex-col-reverse gap-2">
            <dt className="font-sans text-[16px] opacity-75">{item.label}</dt>
            <dd className="m-0 font-sans text-[clamp(52px,7vw,96px)] font-semibold leading-none tracking-[-.05em]"><RollingNumber value={item.value} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
