"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { APP_CONTENT } from "@/constants";
import { ContactDetails, WhatsAppButton } from "./contact-details";
import { LeadForm } from "./lead-form";

export function ContactDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[150] bg-[#0b0f1b]/60 transition-opacity duration-(--duration-fast) ease-(--ease-smooth-out) data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-(--duration-quick)" />
        <Dialog.Popup
          data-lenis-prevent="true"
          className="fixed inset-x-0 bottom-0 z-[151] mx-auto max-h-[94dvh] w-full max-w-[1080px] overflow-y-auto overscroll-contain rounded-t-[2rem] bg-[var(--surface)] outline-none transition-[scale,opacity] duration-(--duration-fast) ease-(--ease-smooth-out) data-starting-style:scale-(--scale-large) data-starting-style:opacity-0 data-ending-style:scale-(--scale-large) data-ending-style:opacity-0 data-ending-style:duration-(--duration-quick) sm:bottom-auto sm:top-1/2 sm:w-[calc(100%-3rem)] sm:-translate-y-1/2 sm:rounded-[2rem]"
        >
          <Dialog.Close aria-label="Close" className="absolute right-5 top-5 z-10 grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-[color:color-mix(in_srgb,var(--ink)_8%,transparent)] text-[var(--ink)] outline-none transition-[background-color] duration-(--duration-quick) hover:bg-[color:color-mix(in_srgb,var(--ink)_14%,transparent)] focus-visible:outline-2 focus-visible:outline-[var(--primary)]">
            <X aria-hidden="true" className="size-5" />
          </Dialog.Close>
          <div className="grid grid-cols-1 gap-9 p-6 pt-8 sm:p-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14 md:p-12">
            <div className="flex flex-col">
              <Dialog.Title className="m-0 pr-12 font-sans text-[clamp(36px,4.4vw,56px)] font-semibold leading-[1] tracking-[-.04em] text-[var(--ink)] md:pr-0">
                Let’s make <span className="text-[color:color-mix(in_srgb,var(--ink)_55%,transparent)]">it land.</span>
              </Dialog.Title>
              <Dialog.Description className="mb-0 mt-5 max-w-xs font-sans text-[16px] leading-relaxed text-[var(--muted)]">
                Book a free demo class. Leave your details and we’ll fix a time with you.
              </Dialog.Description>
              <div className="mt-auto hidden pt-10 md:block">
                <ContactDetails />
                <WhatsAppButton placement="dialog" className="mt-6" />
                <p className="mb-0 mt-6 font-sans text-[14px] text-[var(--muted)]">{APP_CONTENT.contact.location}</p>
              </div>
            </div>
            <div className="md:pt-10"><LeadForm placement="dialog" /></div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
