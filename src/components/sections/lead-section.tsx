import Image from "next/image";
import { APP_CONTENT } from "@/constants";
import { ContactDetails, WhatsAppButton } from "../contact-details";
import { LeadForm } from "../lead-form";

export function LeadSection({ placement }: { placement: "top" | "bottom" }) {
  const content = APP_CONTENT.leadForm[placement];

  return (
    <section id={placement === "top" ? "demo" : "contact"} className="relative scroll-mt-16 bg-[var(--bg)] px-[clamp(24px,5vw,80px)] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col">
          <h2 className="m-0 text-balance font-sans text-[clamp(36px,4.4vw,60px)] font-semibold leading-[1.02] tracking-[-.04em] text-[var(--ink)]">
            {content.headlineLead} <span className="text-[color:color-mix(in_srgb,var(--ink)_52%,transparent)]">{content.headlineAccent}</span>
          </h2>
          <p className="mb-0 mt-6 max-w-md font-sans text-[17px] leading-relaxed text-[var(--muted)]">{content.copy}</p>
          <ContactDetails className="mt-8" />
          <WhatsAppButton placement={placement} className="mt-6 w-fit" />
          {placement === "bottom" && (
            <Image src="/images/brochure/your-turn.webp" alt="" width={360} height={510} className="mt-10 hidden h-[220px] w-[220px] self-start rounded-full bg-[#aeb3cd] object-contain p-4 lg:block" />
          )}
        </div>
        <div className="self-start rounded-[2rem] bg-[var(--surface)] p-6 ring-1 ring-[color:color-mix(in_srgb,var(--ink)_9%,transparent)] sm:p-9">
          <LeadForm placement={placement} />
        </div>
      </div>
    </section>
  );
}
