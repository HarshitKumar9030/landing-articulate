"use client";

import Image from "next/image";
import { useState } from "react";
import { Slider } from "@base-ui/react/slider";
import { APP_CONTENT } from "@/constants";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

const STEPS = APP_CONTENT.session.steps;

function stepAt(minute: number) {
  const next = STEPS.findIndex((step) => minute < step.start);
  return next === -1 ? STEPS.length - 1 : next - 1;
}

export function SessionSteps() {
  const content = APP_CONTENT.session;
  const [minute, setMinute] = useState(0);
  const active = stepAt(minute);

  return (
    <section id="method" className={`${SECTION_CLASS} bg-[var(--tint)]`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow={content.eyebrow} lead={content.headlineLead} accent={content.headlineAccent} copy={content.copy} />

        {/* Drag through the hour. The columns below are as wide as their share of it. */}
        <Slider.Root value={minute} onValueChange={(value) => setMinute(value)} min={0} max={60} className="mt-14 hidden lg:block">
          <Slider.Control className="flex h-12 cursor-pointer touch-none select-none items-center px-9">
            <Slider.Track className="h-2 w-full rounded-full bg-[color:color-mix(in_srgb,var(--ink)_12%,transparent)]">
              <Slider.Indicator className="rounded-full bg-[var(--ink)]" />
              <Slider.Thumb
                getAriaLabel={() => "Minute of the session"}
                getAriaValueText={(_, value) => `Minute ${value}: ${STEPS[stepAt(value)].title}`}
                className="grid h-10 w-[72px] cursor-grab place-items-center rounded-full bg-[var(--ink)] font-sans text-[14px] font-medium tabular-nums text-[var(--bg)] outline-none active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-[var(--primary)]"
              >
                {minute} min
              </Slider.Thumb>
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>

        <ol className="mb-0 mt-12 grid list-none gap-8 p-0 sm:grid-cols-2 lg:mt-4 lg:grid-cols-[10fr_20fr_18fr_12fr] lg:gap-1.5">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex min-w-0 flex-col">
              <h3 className="m-0">
                <button
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setMinute(step.start)}
                  className={`flex min-h-[132px] w-full cursor-pointer flex-col justify-between gap-4 rounded-2xl border-0 p-5 text-left font-sans outline-none transition-[background-color,color] duration-(--duration-fast) ease-(--ease-smooth-out) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] ${
                    active === index ? "bg-[var(--ink)] text-[var(--bg)]" : "bg-[color:color-mix(in_srgb,var(--ink)_8%,transparent)] text-[var(--ink)] hover:bg-[color:color-mix(in_srgb,var(--ink)_13%,transparent)]"
                  }`}
                >
                  <span className="text-[14px] font-medium tabular-nums opacity-75">{step.time}</span>
                  <span className="text-[20px] font-semibold leading-tight tracking-tight">{step.title}</span>
                </button>
              </h3>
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
      <span className="relative mb-4 max-w-[190px] rounded-2xl bg-[var(--ink)] px-5 py-3 text-center font-[family-name:var(--font-hand)] text-[19px] leading-tight text-[var(--bg)] after:absolute after:left-1/2 after:top-[calc(100%-1px)] after:h-2.5 after:w-4 after:-translate-x-1/2 after:bg-[var(--ink)] after:content-[''] after:[clip-path:polygon(0_0,100%_0,50%_100%)]">{speech}</span>
      <Image src={`/images/brochure/${name}.webp`} alt="" width={288} height={408} className="h-[190px] w-auto dark:rounded-2xl dark:bg-[#8e94b5]" />
    </div>
  );
}
