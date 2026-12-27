"use client";

import { useEffect, useState, useRef, type ReactNode, type MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, type Variants } from "framer-motion";
import { X } from "lucide-react";
import { APP_CONTENT } from "@/constants";
import { ContactDetails, WhatsAppButton } from "./contact-details";
import { LeadForm } from "./lead-form";

// ----------------------------------------------------------------------
// Micro-interaction: Magnetic Physics Wrapper
// ----------------------------------------------------------------------
function Magnetic({ children, strength = 20 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * (strength / 100));
    y.set((e.clientY - centerY) * (strength / 100));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="flex w-full items-center justify-center sm:w-auto"
    >
      {children}
    </motion.div>
  );
}

type ContactDialogProps = { open: boolean; onClose: () => void };

export function ContactDialog({ open, onClose }: ContactDialogProps) {
  // Lock body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Handle escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  const backdropVariants: Variants = {
    hidden: { opacity: 0, backdropFilter: "blur(0px)" },
    show: { opacity: 1, backdropFilter: "blur(24px)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, backdropFilter: "blur(0px)", transition: { duration: 0.5 } }
  };

  const modalVariants: Variants = {
    hidden: { opacity: 0, y: 100, scale: 0.95, rotateX: 10 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      rotateX: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1, delayChildren: 0.2 } 
    },
    exit: { opacity: 0, y: 40, scale: 0.95, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  const lineVariants: Variants = {
    hidden: { opacity: 0, y: "100%" },
    show: { opacity: 1, y: "0%", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div 
          className="fixed inset-0 z-[150] flex items-end justify-center bg-[color:color-mix(in_srgb,var(--ink)_20%,transparent)] p-0 sm:items-center sm:p-6 md:p-12" 
          variants={backdropVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          onMouseDown={onClose}
          style={{ perspective: "1000px" }}
        >
          <motion.section 
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="contact-title" 
            className="relative flex h-full max-h-[95vh] w-full max-w-[1400px] flex-col overflow-hidden bg-[var(--bg)] shadow-[0_40px_100px_color-mix(in_srgb,var(--ink)_40%,transparent)] sm:rounded-[3rem] md:flex-row" 
            variants={modalVariants}
            onMouseDown={(event) => event.stopPropagation()}
            style={{ transformOrigin: "bottom center" }}
          >
            <button 
              aria-label="Close contact form" 
              onClick={onClose} 
              className="absolute right-6 top-6 z-20 grid size-10 cursor-pointer place-items-center rounded-full bg-[color:color-mix(in_srgb,var(--ink)_4%,transparent)] text-[var(--ink)] md:hidden"
            >
              <X size={18} strokeWidth={2} />
            </button>

            <aside className="relative z-10 flex flex-col justify-between p-8 pb-0 md:w-5/12 md:p-12 lg:p-16">
              <div>
                <h2 id="contact-title" className="font-sans text-[clamp(40px,5vw,72px)] font-bold leading-[0.9] tracking-tighter text-[var(--ink)]">
                  <div className="overflow-hidden pb-2 pt-1">
                    <motion.div variants={lineVariants}>Let’s make</motion.div>
                  </div>
                  <div className="overflow-hidden pb-2 pt-1">
                    <motion.div variants={lineVariants} className="text-[color:color-mix(in_srgb,var(--ink)_35%,transparent)]">
                      it land.
                    </motion.div>
                  </div>
                </h2>
                
                <motion.p 
                  variants={lineVariants}
                  className="mt-5 max-w-[320px] text-balance font-sans text-[18px] font-medium leading-relaxed text-[color:color-mix(in_srgb,var(--ink)_60%,transparent)]"
                >
                  Book a free demo class. Leave your details and we’ll fix a time with you.
                </motion.p>
              </div>

              <motion.div 
                variants={lineVariants}
                className="mt-12 hidden md:block"
              >
                <ContactDetails />
                <WhatsAppButton placement="dialog" className="mt-6" />
                <p className="mb-0 mt-6 font-sans text-[14px] text-[var(--muted)]">{APP_CONTENT.contact.location}</p>
              </motion.div>
            </aside>

            <div 
              data-lenis-prevent="true"
              className="relative z-10 flex flex-col overflow-y-auto p-8 md:w-7/12 md:p-12 lg:p-16"
            >
              <div className="absolute right-8 top-8 z-20 hidden md:block">
                <Magnetic strength={15}>
                  <button 
                    aria-label="Close contact form" 
                    onClick={onClose} 
                    className="grid size-14 cursor-pointer place-items-center rounded-full bg-[color:color-mix(in_srgb,var(--ink)_4%,transparent)] text-[var(--ink)] backdrop-blur-md transition-colors hover:bg-[color:color-mix(in_srgb,var(--ink)_8%,transparent)] active:scale-95"
                  >
                    <X size={20} strokeWidth={2} />
                  </button>
                </Magnetic>
              </div>
              

              <div className="pb-10 pt-12 md:pb-0 md:pt-16">
                <LeadForm placement="dialog" />
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
