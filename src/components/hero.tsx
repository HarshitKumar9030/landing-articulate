"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import { APP_CONTENT, TAGLINE } from "@/constants";
import { UnmissibleIllustration } from "./unmissible-illustration";
import { CloudShader } from "./cloud-shader";
import { DURATION, EASE_SMOOTH_OUT } from "@/lib/motion";
import { buttonIconStyles, buttonStyles } from "./ui/button";

type HeroProps = {
  dark?: boolean;
};

export function Hero({ dark = false }: HeroProps) {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-[clamp(20px,5vw,80px)] pb-14 pt-28 sm:pb-16 sm:pt-32"
    >
      <CloudShader
        speed={0.8}
        count={4}
        cloudColor={dark ? "#546681" : "#fff7e8"}
        skyTopColor={dark ? "#0b1020" : "#b7d3f2"}
        skyBottomColor={dark ? "#18243a" : "#f4c3a4"}
        className="pointer-events-none absolute inset-0 z-0 opacity-85"
      />

      {dark && <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_45%,rgba(11,16,32,.08),rgba(11,16,32,.5))]" />}

      {/* Background glow - Immersive breathing/pulsing animation */}
      <motion.div
        animate={{
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--ink)_4%,transparent)_0%,transparent_70%)] blur-3xl md:w-[60vw]"
      />

      <div className="relative z-10 grid w-full max-w-[1240px] items-center gap-10 text-center lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:text-left">
        <div className="flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.verySlow, ease: EASE_SMOOTH_OUT }}
            className="mb-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-[14px] font-medium text-[var(--ink)] lg:justify-start"
          >
            <TextGenerateEffect words={TAGLINE} duration={0.45} />
            <span className="opacity-70">{APP_CONTENT.hero.location}</span>
          </motion.div>

          <motion.h1
            className="m-0 text-balance font-[family-name:var(--font-sans)] text-[clamp(40px,5vw,72px)] font-medium leading-[1.04] tracking-[-.05em] text-[var(--ink)]"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: DURATION.verySlow, ease: EASE_SMOOTH_OUT, delay: DURATION.stagger }}
          >
            {APP_CONTENT.hero.headlineLead}{" "}
            <span className="text-[var(--primary)] lg:block">{APP_CONTENT.hero.headlineAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.verySlow, ease: EASE_SMOOTH_OUT, delay: 2 * DURATION.stagger }}
            className="mb-0 mt-6 max-w-[520px] font-sans text-[16px] leading-[1.65] text-[color:color-mix(in_srgb,var(--ink)_78%,transparent)] sm:text-[17px]"
          >
            {APP_CONTENT.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.verySlow, ease: EASE_SMOOTH_OUT, delay: 3 * DURATION.stagger }}
            className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:gap-7"
          >
            <a
              href="#contact"
              className={buttonStyles({ size: "lg" })}
            >
              {APP_CONTENT.hero.primaryCta}
              <ArrowRight aria-hidden="true" className={buttonIconStyles} />
            </a>
            <a href="#courses" className="font-sans text-[15px] font-medium text-[var(--ink)] underline decoration-1 underline-offset-[5px]">
              {APP_CONTENT.hero.coursesCta}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.verySlow, ease: EASE_SMOOTH_OUT, delay: 4 * DURATION.stagger }}
        >
          <UnmissibleIllustration className="mx-auto h-auto w-full max-w-[440px] lg:max-w-none" />
        </motion.div>
      </div>

    </section>
  );
}