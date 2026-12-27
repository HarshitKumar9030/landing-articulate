"use client";

import { useState } from "react";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { APP_CONTENT } from "@/constants";
import { SECTION_CLASS, SectionHeading } from "./section-heading";

const MOMENTS = [
  { key: "before", label: "Day 1" },
  { key: "after", label: "Week 12" },
] as const;

type Moment = (typeof MOMENTS)[number]["key"];

export function ProgressScore() {
  const content = APP_CONTENT.progress;
  const [moment, setMoment] = useState<Moment>("after");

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

          <figure className="m-0 rounded-[2rem] bg-[#161b2e] p-6 text-white dark:bg-[#262c4b] sm:p-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <ToggleGroup
                aria-label="Show scores from"
                value={[moment]}
                onValueChange={([next]) => next && setMoment(next as Moment)}
                className="relative grid grid-cols-2 rounded-full bg-white/10 p-1"
              >
                <span aria-hidden="true" className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white transition-transform duration-(--duration-fast) ease-(--ease-smooth-out) ${moment === "after" ? "translate-x-full" : ""}`} />
                {MOMENTS.map((item) => (
                  <Toggle
                    key={item.key}
                    value={item.key}
                    className="relative h-10 cursor-pointer rounded-full border-0 bg-transparent px-5 font-sans text-[14px] font-medium text-white outline-none transition-colors duration-(--duration-fast) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white data-pressed:text-[#161b2e]"
                  >
                    {item.label}
                  </Toggle>
                ))}
              </ToggleGroup>
              <figcaption className="font-sans text-[14px] text-white/75">Illustrative scorecard</figcaption>
            </div>
            <ul className="m-0 grid list-none grid-cols-5 gap-2 p-0 sm:gap-6">
              {content.skills.map((skill, index) => (
                <li key={skill.name} className="flex flex-col items-center gap-4">
                  <div aria-hidden="true" className="relative h-[240px] w-full max-w-[68px] overflow-hidden rounded-full bg-white/10 sm:h-[300px]">
                    <div
                      className="absolute inset-0 rounded-full bg-[#cdcfdf] transition-transform duration-(--duration-very-slow) ease-(--ease-smooth-out)"
                      style={{ transform: `translateY(${100 - skill[moment]}%)`, transitionDelay: `calc(${index} * var(--duration-stagger))` }}
                    />
                  </div>
                  <span className="text-center font-sans text-[11px] font-medium sm:text-[15px]">{skill.name}</span>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </div>
    </section>
  );
}
