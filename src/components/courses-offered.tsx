"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { APP_CONTENT } from "@/constants";
import { BrochureDownload } from "./brochure-download";
import { DURATION, EASE_SMOOTH_OUT } from "@/lib/motion";
import { Reveal } from "./reveal";
import { buttonIconStyles, buttonStyles } from "./ui/button";
import { CoursePace } from "./sections/course-pace";

// Bento Box Grid Sizing
const bentoLayout = [
  "md:col-span-7 md:row-span-2", 
  "md:col-span-5",               
  "md:col-span-5",               
  "md:col-span-4",               
  "md:col-span-8",               
];

// Flat brochure tones. Each card is told apart by its fill, not by an outline.
const cardTone: Record<string, { bg: string; text: string; muted: string }> = {
  signal: { bg: "bg-[#4a5182]", text: "text-white", muted: "text-white/80" },
  violet: { bg: "bg-[#a9aecb]", text: "text-[#161b2e]", muted: "text-[#161b2e]/80" },
  ink: { bg: "bg-[#161b2e] dark:bg-white", text: "text-white dark:text-[#161b2e]", muted: "text-white/75 dark:text-[#161b2e]/75" },
  tint: { bg: "bg-[#e3e6f1] dark:bg-[#262c4b]", text: "text-[var(--ink)]", muted: "text-[var(--ink)]/75" },
  line: { bg: "bg-[#cdcfdf]", text: "text-[#161b2e]", muted: "text-[#161b2e]/80" },
};

export function CoursesOffered({ onContactOpen }: { onContactOpen: () => void }) {
  const [activeCourse, setActiveCourse] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (activeCourse !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    if (activeCourse === null) return;
    const trigger = document.activeElement as HTMLElement | null;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setActiveCourse(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
      trigger?.focus({ preventScroll: true });
    };
  }, [activeCourse]);

  return (
    <section id="courses" className="relative scroll-mt-16 overflow-hidden bg-[var(--bg)] px-[clamp(24px,5vw,80px)] py-24 md:py-36">
      
      <div className="relative z-10 mx-auto max-w-[1400px]">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.78fr] lg:items-end">
            <div>
              {/* Editorial Eyebrow */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[color:color-mix(in_srgb,var(--ink)_4%,transparent)] px-4 py-1.5 font-sans text-[13px] font-medium tracking-tight text-[var(--ink)]">
                {APP_CONTENT.courses.eyebrow}
              </div>
              
              <h2 className="mt-5 max-w-4xl font-sans text-[clamp(42px,6vw,96px)] font-semibold leading-[0.9] tracking-tighter text-[var(--ink)]">
                {APP_CONTENT.courses.headlineLead}<br />
                <span className="text-[color:color-mix(in_srgb,var(--ink)_40%,transparent)]">
                  {APP_CONTENT.courses.headlineAccent}
                </span>
              </h2>
            </div>
            
            <p className="max-w-md text-balance font-sans text-[16px] leading-relaxed text-[color:color-mix(in_srgb,var(--ink)_60%,transparent)] lg:mb-3 lg:justify-self-end">
              {APP_CONTENT.courses.copy}
            </p>
          </div>
        </Reveal>

        {/* Bento Grid */}
        <div className="mt-16 grid auto-rows-[minmax(280px,auto)] gap-4 md:mt-24 md:grid-cols-12 md:gap-6">
          {APP_CONTENT.courses.items.map((course, index) => {
            const theme = cardTone[course.accent as keyof typeof cardTone] || cardTone.ink;

            return (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: DURATION.verySlow, delay: index * DURATION.stagger, ease: EASE_SMOOTH_OUT }}
                className={bentoLayout[index]}
              >
                <motion.div
                  layoutId={`course-card-${index}`}
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  onClick={() => setActiveCourse(index)}
                  onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveCourse(index); } }}
                  whileHover="hover"
                  whileTap="tap"
                  variants={{ tap: { scale: 0.98 } }}
                  transition={{ duration: DURATION.fast, ease: EASE_SMOOTH_OUT }}
                  className={`group relative flex h-full outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] p-8 md:rounded-[2.5rem] md:p-10 ${theme.bg} ${theme.text}`}
                >
                  <motion.div 
                    variants={{
                      rest: { x: "15%", y: "20%", scale: 1, opacity: 0.08 },
                      hover: { x: "10%", y: "15%", scale: 1.02, opacity: 0.12 }
                    }}
                    transition={{ duration: DURATION.slow, ease: EASE_SMOOTH_OUT }}
                    className="pointer-events-none absolute bottom-0 right-0 select-none font-sans text-[clamp(160px,18vw,280px)] font-bold leading-none tracking-tighter opacity-[.08]"
                  >
                    {course.code}
                  </motion.div>
                  
                  {/* Top Row: Code */}
                  <motion.div layoutId={`course-code-${index}`} className="relative z-10 flex items-center justify-between">
                    <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.2em] ${theme.muted}`}>
                      {course.code}
                    </span>
                  </motion.div>
                  
                  {/* Center/Bottom Content */}
                  <motion.div 
                    variants={{ rest: { y: 0 }, hover: { y: -8 } }}
                    transition={{ duration: DURATION.fast, ease: EASE_SMOOTH_OUT }}
                    className="relative z-10 mt-16 flex flex-1 flex-col justify-end"
                  >
                    <motion.h3 layoutId={`course-title-${index}`} className="max-w-xl font-sans text-[clamp(32px,3.5vw,56px)] font-bold leading-[0.95] tracking-tighter">
                      {course.title}
                    </motion.h3>
                    <motion.p layoutId={`course-desc-${index}`} className={`mt-5 max-w-md font-sans text-[15px] font-medium leading-relaxed ${theme.muted}`}>
                      {course.description}
                    </motion.p>
                    
                    {/* Footer Row: Format & Elegant Arrow */}
                    <div className="mt-10 flex items-center justify-between gap-3">
                      <span className={`inline-flex items-center gap-2.5 font-sans text-[13px] font-semibold tracking-tight ${theme.muted}`}>
                        {course.audience}
                      </span>
                      
                      <ArrowRight aria-hidden="true" className={buttonIconStyles} />
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <CoursePace />

        {/* Global CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "-50px" }} 
          transition={{ duration: DURATION.verySlow, ease: EASE_SMOOTH_OUT }} 
          className="mt-12 flex flex-wrap items-center justify-between gap-5"
        >
          <BrochureDownload placement="courses" />
          <button 
            type="button" 
            onClick={onContactOpen} 
            className={buttonStyles({ size: "lg" })}
          >
            {APP_CONTENT.courses.cta}
            <ArrowRight aria-hidden="true" className={buttonIconStyles} />
          </button>
        </motion.div>
      </div>

      {/* Expanded Popup Modal */}
      <AnimatePresence>
        {activeCourse !== null && (
          <motion.div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
            initial={{ backgroundColor: "rgba(0,0,0,0)" }}
            animate={{ backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)" }}
            exit={{ backgroundColor: "rgba(0,0,0,0)", backdropFilter: "blur(0px)", transition: { duration: DURATION.quick } }}
            transition={{ duration: DURATION.fast }}
            onClick={() => setActiveCourse(null)}
            data-lenis-prevent="true"
          >
            {(() => {
              const course = APP_CONTENT.courses.items[activeCourse];
              const theme = cardTone[course.accent as keyof typeof cardTone] || cardTone.ink;

              return (
                <motion.div
                  layoutId={`course-card-${activeCourse}`}
                  role="dialog"
                  aria-modal="true"
                  aria-label={course.title}
                  transition={{ duration: DURATION.slow, ease: EASE_SMOOTH_OUT }}
                  onClick={(e) => e.stopPropagation()}
                  className={`relative flex max-h-full w-full max-w-[1000px] flex-col overflow-hidden rounded-[2rem] sm:rounded-[3rem] ${theme.bg} ${theme.text}`}
                >
                  {/* Decorative number inside Modal */}
                  <div className="pointer-events-none absolute -bottom-[10%] -right-[5%] select-none font-sans text-[clamp(200px,25vw,400px)] font-bold leading-none tracking-tighter opacity-[.08]">
                    {course.code}
                  </div>

                  {/* Modal Header */}
                  <div className="flex items-center justify-between p-8 sm:px-12 sm:py-10">
                    <motion.span layoutId={`course-code-${activeCourse}`} className={`relative z-10 font-mono text-[13px] font-bold uppercase tracking-[0.2em] ${theme.muted}`}>
                      {course.code}
                    </motion.span>
                    <button 
                      autoFocus
                      aria-label="Close course details"
                      onClick={() => setActiveCourse(null)}
                      className={`relative z-10 grid size-12 place-items-center rounded-full bg-[color:color-mix(in_srgb,currentColor_10%,transparent)] transition-colors hover:bg-[color:color-mix(in_srgb,currentColor_20%,transparent)]`}
                    >
                      <X size={20} strokeWidth={2} />
                    </button>
                  </div>

                  {/* Modal Scrollable Content */}
                  <div className="relative z-10 flex-1 overflow-y-auto px-8 pb-12 sm:px-12 sm:pb-16" data-lenis-prevent="true">
                    <motion.h3 layoutId={`course-title-${activeCourse}`} className="max-w-2xl font-sans text-[clamp(48px,6vw,80px)] font-bold leading-[0.9] tracking-tighter">
                      {course.title}
                    </motion.h3>
                    
                    <motion.p layoutId={`course-desc-${activeCourse}`} className={`mt-8 max-w-xl font-sans text-[clamp(18px,2vw,24px)] font-medium leading-relaxed ${theme.muted}`}>
                      {course.description}
                    </motion.p>

                    {/* Extended Syllabus / Details Fade-in */}
                    <motion.div 
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: DURATION.quick, duration: DURATION.medium, ease: EASE_SMOOTH_OUT }}
                      className="mt-12 max-w-2xl"
                    >
                      <dl className="m-0 grid gap-6 font-sans sm:grid-cols-2">
                        <div><dt className="text-[14px] opacity-75">Best for</dt><dd className="m-0 mt-1 text-[18px] font-semibold">{course.audience}</dd></div>
                        <div><dt className="text-[14px] opacity-75">Focus</dt><dd className="m-0 mt-1 text-[18px] font-semibold">{course.format}</dd></div>
                      </dl>

                      <div className="mt-12 flex flex-wrap gap-4">
                        <button 
                          onClick={() => { setActiveCourse(null); router.push('/onboarding'); }}
                          className={buttonStyles({ variant: "soft", size: "lg", className: "bg-current/12 text-current hover:bg-current/20" })}
                        >
                          Enrol in this course
                          <ArrowRight aria-hidden="true" className={buttonIconStyles} />
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}