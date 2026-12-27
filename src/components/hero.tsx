"use client";

import { useEffect, useState } from "react";
import type { Transition } from "framer-motion";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import { APP_CONTENT, TAGLINE } from "@/constants";
import { UnmissibleIllustration } from "./unmissible-illustration";
import { CloudShader } from "./cloud-shader";
import { PlaneGame } from "./plane-game";

type HeroProps = {
  dark?: boolean;
};

function flightTransition(duration: number, delay: number, times: number[]): Transition {
  return { duration, delay, repeat: Infinity, ease: "easeInOut", times };
}

// Flight paths for 4 distinct planes to create a dynamic, living airspace.
// The new plane SVG points perfectly to the Right (0 degrees). 
// Math: Moving Right = 0 to +/- 45deg. Moving Left = 135 to 225deg.
const FLIGHT_PATHS = [
  {
    id: "flight-1",
    // Primary mid-altitude pass (Left to Right)
    animate: {
      x: ["-20vw", "30vw", "75vw", "120vw"],
      y: ["20vh", "13vh", "12vh", "18vh"],
      // Banking up, leveling out, then banking down
      rotate: [-20, -15, 0, 25],
      scale: [0.5, 1.2, 0.8, 0.4],
      opacity: [0, 1, 0.8, 0],
    },
    transition: flightTransition(28, 0, [0, 0.35, 0.65, 1]),
    className: "w-14 sm:w-16 lg:w-[80px] z-20",
  },
  {
    id: "flight-2",
    // High-altitude background pass (Right to Left)
    animate: {
      x: ["120vw", "70vw", "20vw", "-20vw"],
      y: ["-10vh", "-20vh", "-5vh", "15vh"],
      // Pointing left (180deg), banking up slightly then down
      rotate: [195, 185, 165, 150], 
      scale: [0.3, 0.5, 0.4, 0.2],
      opacity: [0, 0.5, 0.4, 0],
    },
    transition: flightTransition(42, 5, [0, 0.3, 0.7, 1]),
    className: "w-10 sm:w-12 lg:w-[50px] z-10",
  },
  {
    id: "flight-3",
    // Fast, low-altitude pass (Left to Right)
    animate: {
      x: ["-20vw", "40vw", "80vw", "120vw"],
      y: ["88vh", "83vh", "87vh", "80vh"],
      // Consistently banking upward
      rotate: [-10, -15, -20, -25],
      scale: [0.8, 1.5, 1.2, 0.7],
      opacity: [0, 0.8, 0.8, 0],
    },
    transition: flightTransition(22, 12, [0, 0.4, 0.6, 1]),
    className: "w-16 sm:w-20 lg:w-[100px] z-30",
  },
  {
    id: "flight-4",
    // Steep descent (Right to Left)
    animate: {
      x: ["120vw", "60vw", "10vw", "-20vw"],
      y: ["12vh", "17vh", "24vh", "18vh"],
      // Pointing left (180deg) and angled heavily downward
      rotate: [160, 155, 150, 145],
      scale: [0.4, 0.8, 1.1, 0.6],
      opacity: [0, 0.7, 0.9, 0],
    },
    transition: flightTransition(32, 2, [0, 0.35, 0.65, 1]),
    className: "w-12 sm:w-14 lg:w-[70px] z-20",
  }
];

export function Hero({ dark = false }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const [isGameOpen, setIsGameOpen] = useState(false);

  // Lock the main body scroll while the game is open
  useEffect(() => {
    if (isGameOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isGameOpen]);

  return (
    <>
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

        {/* 4 distinct aircraft passing through the scene */}
        {FLIGHT_PATHS.map((flight) => (
          <motion.div
            key={flight.id}
            animate={reducedMotion ? { opacity: 0 } : flight.animate}
            transition={flight.transition}
            className={`pointer-events-none absolute left-0 top-0 text-[color:color-mix(in_srgb,var(--ink)_40%,transparent)] ${flight.className}`}
          >
            {/* Inner div handles the hover scaling without breaking the flight path physics */}
            <motion.div
              whileHover={{ 
                scale: 1.25,
                cursor: "pointer", 
                filter: "drop-shadow(0px 10px 20px color-mix(in_srgb, var(--ink) 25%, transparent))" 
              }}
              onClick={() => setIsGameOpen(true)}
              role="button"
              tabIndex={0}
              aria-label="Open Fly the message game"
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setIsGameOpen(true); } }}
              className="pointer-events-auto relative h-full w-full"
            >
              {(flight.id === "flight-1" || flight.id === "flight-3") && (
                <svg aria-hidden="true" viewBox="0 0 230 52" className="absolute right-[85%] top-1/2 h-auto w-[240%] -translate-y-1/2 overflow-visible text-[var(--ink)]">
                  <path d="M190 26 Q207 18 230 26" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity=".4" />
                  <g className="hero-plane-banner">
                    <path d="M0 8 Q48 0 95 8 T190 8 V44 Q142 36 95 44 T0 44 L10 26 Z" fill="var(--bg)" fillOpacity=".9" stroke="currentColor" strokeOpacity=".12" />
                    <text x="99" y="29" textAnchor="middle" fill="currentColor" className="font-sans" fontSize="11" fontWeight="600" letterSpacing=".4">{flight.id === "flight-1" ? "Find your voice." : "Ideas deserve to be heard."}</text>
                  </g>
                </svg>
              )}
              {/* Perfect top-down silhouette. Natively points Right (0deg). */}
              <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="pointer-events-auto relative h-full w-full">
                <path d="M 21.9 11.1 L 16.5 11.1 L 11 2 L 8 2 L 12 11.1 L 5 11.1 L 2.5 8 L 1.5 8 L 3 12 L 1.5 16 L 2.5 16 L 5 12.9 L 12 12.9 L 8 22 L 11 22 L 16.5 12.9 L 21.9 12.9 C 23.1 12.9 24 12.5 24 12 C 24 11.5 23.1 11.1 21.9 11.1 Z" />
              </svg>
            </motion.div>
          </motion.div>
        ))}

        {/* Text stays above the planes; clicks still reach a plane through the empty areas. */}
        <div className="pointer-events-none relative z-40 grid w-full max-w-[1240px] items-center gap-10 text-center lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:text-left">
          <div className="flex flex-col items-center lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-[14px] font-medium text-[var(--ink)] lg:justify-start"
            >
              <TextGenerateEffect words={TAGLINE} duration={0.45} />
              <span className="opacity-70">{APP_CONTENT.hero.location}</span>
            </motion.div>

            <motion.h1
              className="m-0 text-balance font-[family-name:var(--font-sans)] text-[clamp(40px,5vw,72px)] font-medium leading-[1.04] tracking-[-.05em] text-[var(--ink)]"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              {APP_CONTENT.hero.headlineLead}{" "}
              <span className="text-[var(--primary)] lg:block">{APP_CONTENT.hero.headlineAccent}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mb-0 mt-6 max-w-[520px] font-sans text-[16px] leading-[1.65] text-[color:color-mix(in_srgb,var(--ink)_78%,transparent)] sm:text-[17px]"
            >
              {APP_CONTENT.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="pointer-events-auto mt-8 flex flex-col items-center gap-5 sm:flex-row sm:gap-7"
            >
              <a
                href="#demo"
                className="group flex h-13 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-8 font-sans text-[15px] font-medium text-[var(--bg)] no-underline transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {APP_CONTENT.hero.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#courses" className="font-sans text-[15px] font-medium text-[var(--ink)] underline decoration-1 underline-offset-[5px]">
                {APP_CONTENT.hero.coursesCta}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <UnmissibleIllustration className="mx-auto h-auto w-full max-w-[440px] lg:max-w-none" />
          </motion.div>
        </div>

      </section>

      <PlaneGame open={isGameOpen} onClose={() => setIsGameOpen(false)} />

    </>
  );
}