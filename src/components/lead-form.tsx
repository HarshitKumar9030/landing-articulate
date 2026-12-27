"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { APP_CONTENT, LEAD_ROLES } from "@/constants";
import { COUNTRY_CODES, DEFAULT_COUNTRY } from "@/lib/country-codes";
import { trackEvent } from "@/lib/analytics";

const labelClass = "mb-2 block font-sans text-[14px] font-medium text-[var(--ink)]";
const fieldClass =
  "h-12 w-full rounded-xl border border-[color:color-mix(in_srgb,var(--ink)_22%,transparent)] bg-[var(--bg)] px-4 font-sans text-[16px] text-[var(--ink)] outline-none transition-colors placeholder:text-[color:color-mix(in_srgb,var(--ink)_45%,transparent)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[color:color-mix(in_srgb,var(--primary)_30%,transparent)]";

/** Joins the dial code and the typed number, tolerating spaces, trunk zeros and a pasted full number. */
function toInternationalNumber(dial: string, typed: string) {
  const digits = typed.replace(/\D/g, "");
  if (typed.trim().startsWith("+")) return `+${digits}`;
  if (typed.trim().startsWith("00")) return `+${digits.slice(2)}`;
  // Italian numbers keep their leading zero.
  return dial + (dial === "+39" ? digits : digits.replace(/^0+/, ""));
}

export function LeadForm({ placement }: { placement: "top" | "bottom" | "dialog" }) {
  const id = useId();
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const confirmationRef = useRef<HTMLDivElement>(null);

  // The confirmation is much shorter than the form, so on phones it would otherwise end up off screen.
  useEffect(() => {
    if (status !== "sent") return;
    confirmationRef.current?.scrollIntoView({ block: "center" });
    confirmationRef.current?.focus({ preventScroll: true });
  }, [status]);

  const dial = COUNTRY_CODES.find((item) => item.iso === country)?.dial ?? "+91";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const phone = toInternationalNumber(dial, String(form.get("phone")));
    if (!/^\+[1-9]\d{6,14}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone,
          role: form.get("role"),
          preparingFor: form.get("preparingFor"),
          consent: form.get("consent") === "on",
        }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error);
      }
      trackEvent("generate_lead", { placement });
      setStatus("sent");
    } catch (submissionError) {
      setError((submissionError instanceof Error && submissionError.message) || "We could not send your request. Please try again.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div ref={confirmationRef} role="status" tabIndex={-1} className="flex min-h-[320px] flex-col justify-center outline-none">
        <h3 className="font-sans text-[32px] font-semibold tracking-tight text-[var(--ink)]">Your request is in.</h3>
        <p className="mt-3 max-w-sm font-sans text-[16px] leading-relaxed text-[var(--muted)]">
          We’ll contact you on the number or email you gave us to fix a time for your free demo.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5 text-left sm:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className={labelClass}>Name</label>
        <input id={`${id}-name`} name="name" required minLength={2} maxLength={120} autoComplete="name" className={fieldClass} />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={labelClass}>Email</label>
        <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-phone`} className={labelClass}>Phone / WhatsApp number</label>
        <div className="flex gap-2">
          <div className={`${fieldClass} relative flex !w-auto shrink-0 items-center gap-2 focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[color:color-mix(in_srgb,var(--primary)_30%,transparent)]`}>
            <span aria-hidden="true">{country} {dial}</span>
            <ChevronDown aria-hidden="true" className="size-4 opacity-60" />
            <select
              aria-label="Country code"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-[var(--bg)] text-[16px] text-[var(--ink)] opacity-0"
            >
              {COUNTRY_CODES.map((item) => <option key={item.iso} value={item.iso}>{item.name} ({item.dial})</option>)}
            </select>
          </div>
          <input id={`${id}-phone`} name="phone" type="tel" required maxLength={24} autoComplete="tel-national" className={`${fieldClass} min-w-0 flex-1`} />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-role`} className={labelClass}>I am a…</label>
        <div className="relative">
          <select id={`${id}-role`} name="role" required defaultValue="" className={`${fieldClass} cursor-pointer appearance-none pr-11`}>
            <option value="" disabled>Choose one</option>
            {LEAD_ROLES.map((role) => <option key={role}>{role}</option>)}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-4 size-4 text-[var(--ink)] opacity-60" />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-preparing`} className={labelClass}>
          What are you preparing for? <span className="font-normal text-[var(--muted)]">(optional)</span>
        </label>
        <textarea id={`${id}-preparing`} name="preparingFor" rows={3} maxLength={5000} className={`${fieldClass} !h-auto resize-y py-3`} />
      </div>
      <label className="flex cursor-pointer items-start gap-3 font-sans text-[15px] leading-snug text-[var(--ink)] sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-0.5 size-[18px] shrink-0 accent-[var(--primary)]" />
        OK to contact me on call, WhatsApp or email.
      </label>
      {error && <p role="alert" className="m-0 font-sans text-[14px] font-medium text-red-600 dark:text-red-400 sm:col-span-2">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="group flex h-13 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-8 font-sans text-[15px] font-medium text-[var(--bg)] transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 sm:col-span-2"
      >
        {status === "sending" ? "Sending…" : APP_CONTENT.leadForm.submit}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
