"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { useTheme } from "next-themes";
import { usePalette } from "./theme-provider";
import { Hero } from "./hero";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ContactDialog } from "./contact-dialog";
import { WhatsAppDock } from "./contact-details";
import { EntryLoader } from "./entry-loader";
import { PaletteStudio } from "./palette-studio";
import { CoursesOffered } from "./courses-offered";
import { FoundersNote } from "./sections/founders-note";
import { LeadSection } from "./sections/lead-section";
import { LearnerStories } from "./sections/learner-stories";
import { LostRooms } from "./sections/lost-rooms";
import { Mentors } from "./sections/mentors";
import { Numbers } from "./sections/numbers";
import { Organisations } from "./sections/organisations";
import { ProgressScore } from "./sections/progress-score";
import { SessionSteps } from "./sections/session-steps";
import { trackEvent } from "@/lib/analytics";

export function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  
  const { palette, setPalette, updatePaletteToken, randomizePalette, activeTokens } = usePalette();
  const { resolvedTheme, setTheme } = useTheme();
  
  const dark = mounted ? resolvedTheme === "dark" : false;

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleThemeToggle = () => {
    setTheme(dark ? "light" : "dark");
  };

  const openContact = () => {
    trackEvent("contact_opened");
    setContactOpen(true);
  };

  const applyPalette = (nextPalette: any) => {
    trackEvent("palette_selected", { palette: nextPalette.id });
    setPalette(nextPalette);
  };

  const handleRandomize = () => {
    trackEvent("palette_randomized");
    randomizePalette();
  };

  return (
    <MotionConfig reducedMotion="user">
    <main 
      // Changed overflow-hidden to overflow-x-hidden to prevent vertical clipping
      className="relative min-h-screen overflow-x-hidden"
    >
      <EntryLoader />
      <div className="noise pointer-events-none fixed inset-0 z-10 opacity-[.025]" />
      
      <SiteHeader 
        dark={dark} 
        menuOpen={menuOpen} 
        onThemeToggle={handleThemeToggle} 
        onMenuToggle={() => setMenuOpen((value) => !value)} 
        onNavigate={() => setMenuOpen(false)} 
        onContactOpen={openContact}
      />
      
      <Hero dark={dark} />
      <LeadSection placement="top" />
      <Numbers />
      <LostRooms />
      <SessionSteps />
      <CoursesOffered onContactOpen={openContact} />
      <Mentors />
      <ProgressScore />
      <LearnerStories />
      <Organisations onContactOpen={openContact} />
      <FoundersNote />
      <LeadSection placement="bottom" />
      <SiteFooter onContactOpen={openContact} />
      <WhatsAppDock />
      <PaletteStudio activePalette={palette} tokens={activeTokens} onPaletteChange={applyPalette} onTokenChange={updatePaletteToken} onRandomize={handleRandomize} />
      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
    </MotionConfig>
  );
}
