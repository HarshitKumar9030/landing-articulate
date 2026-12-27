"use client";

import { IconBrandWhatsapp } from "@tabler/icons-react";
import { APP_CONTENT, CONTACT } from "@/constants";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppButton({ placement, className = "" }: { placement: string; className?: string }) {
  return (
    <a
      href={CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { placement })}
      className={`inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#0b7a4b] px-6 font-sans text-[14px] font-medium text-white no-underline transition-transform hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      <IconBrandWhatsapp aria-hidden="true" className="size-5" stroke={1.75} />
      {APP_CONTENT.leadForm.whatsapp}
    </a>
  );
}

export function ContactDetails({ className = "" }: { className?: string }) {
  const linkClass = "w-fit text-[var(--ink)] no-underline underline-offset-4 hover:underline";
  return (
    <address className={`flex flex-col gap-2 font-sans text-[16px] font-medium not-italic ${className}`}>
      {CONTACT.phones.map((phone) => <a key={phone.href} href={phone.href} className={linkClass}>{phone.label}</a>)}
      <a href={`mailto:${CONTACT.email}`} className={linkClass}>{CONTACT.email}</a>
    </address>
  );
}

/** Stays in the corner while visitors scroll. Shows only the icon on small screens. */
export function WhatsAppDock() {
  return (
    <a
      href={CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={APP_CONTENT.leadForm.whatsapp}
      onClick={() => trackEvent("whatsapp_click", { placement: "dock" })}
      className="fixed bottom-6 right-6 z-40 flex h-14 items-center gap-2.5 rounded-full bg-[#0b7a4b] px-4 font-sans text-[14px] font-medium text-white no-underline shadow-lg shadow-black/15 transition-transform hover:scale-[1.03] active:scale-[0.97] sm:bottom-8 sm:right-8 lg:px-5"
    >
      <IconBrandWhatsapp aria-hidden="true" className="size-6" stroke={1.75} />
      <span className="hidden lg:inline">{APP_CONTENT.leadForm.whatsapp}</span>
    </a>
  );
}
