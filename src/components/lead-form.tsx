"use client";

import { useEffect, useRef, useState } from "react";
import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { ArrowRight } from "lucide-react";
import { APP_CONTENT, LEAD_ROLES } from "@/constants";
import { COUNTRY_CODES, DEFAULT_COUNTRY, type CountryCode } from "@/lib/country-codes";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { buttonIconStyles, buttonStyles } from "./ui/button";
import { CheckboxField, CountryCodePicker, FieldErrors, fieldSurface, labelStyles, SelectField } from "./ui/field";

type LeadValues = { name: string; email: string; phone: string; role: string; preparingFor: string; consent: boolean };

/** Joins the dial code and the typed number, tolerating spaces, trunk zeros and a pasted full number. */
function toInternationalNumber(dial: string, typed: string) {
  const digits = typed.replace(/\D/g, "");
  if (typed.trim().startsWith("+")) return `+${digits}`;
  if (typed.trim().startsWith("00")) return `+${digits.slice(2)}`;
  // Italian numbers keep their leading zero.
  return dial + (dial === "+39" ? digits : digits.replace(/^0+/, ""));
}

const isPhoneNumber = (phone: string) => /^\+[1-9]\d{6,14}$/.test(phone);

export function LeadForm({ placement }: { placement: "top" | "bottom" | "dialog" }) {
  const [country, setCountry] = useState<CountryCode>(() => COUNTRY_CODES.find((item) => item.iso === DEFAULT_COUNTRY)!);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const confirmationRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const formActions = useRef<Form.Actions>(null);

  // Changing the country can fix a rejected number, so check it again.
  useEffect(() => {
    if (phoneRef.current?.hasAttribute("data-invalid")) formActions.current?.validate("phone");
  }, [country]);

  // The confirmation is much shorter than the form, so on phones it would otherwise end up off screen.
  useEffect(() => {
    if (status !== "sent") return;
    confirmationRef.current?.scrollIntoView({ block: "center" });
    confirmationRef.current?.focus({ preventScroll: true });
  }, [status]);

  const submit = async (values: LeadValues) => {
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, phone: toInternationalNumber(country.dial, values.phone) }),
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
      <div ref={confirmationRef} role="status" tabIndex={-1} className="success-reveal flex min-h-[320px] flex-col justify-center outline-none">
        <svg aria-hidden="true" viewBox="0 0 56 56" className="mb-6 size-14 text-[var(--bg)]">
          <circle cx="28" cy="28" r="28" fill="var(--ink)" />
          <path d="m17 29 8 8 15-17" pathLength={1} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="success-check" />
        </svg>
        <h3 className="m-0 font-sans text-[32px] font-semibold tracking-tight text-[var(--ink)]">Your request is in.</h3>
        <p className="mb-0 mt-3 max-w-sm font-sans text-[16px] leading-relaxed text-[var(--muted)]">
          We’ll contact you on the number or email you gave us to fix a time for your free demo.
        </p>
      </div>
    );
  }

  return (
    <Form<LeadValues> actionsRef={formActions} onFormSubmit={submit} className="grid grid-cols-1 gap-5 text-left sm:grid-cols-2">
      <Field.Root name="name">
        <Field.Label className={labelStyles}>Name</Field.Label>
        <Field.Control required minLength={2} maxLength={120} autoComplete="name" className={cn(fieldSurface, "w-full")} />
        <FieldErrors messages={{ valueMissing: "Enter your name.", tooShort: "Enter your full name." }} />
      </Field.Root>
      <Field.Root name="email">
        <Field.Label className={labelStyles}>Email</Field.Label>
        <Field.Control type="email" required maxLength={254} autoComplete="email" className={cn(fieldSurface, "w-full")} />
        <FieldErrors messages={{ valueMissing: "Enter your email.", typeMismatch: "Check the email address." }} />
      </Field.Root>
      <Field.Root
        name="phone"
        className="sm:col-span-2"
        validate={(value) => (!value || isPhoneNumber(toInternationalNumber(country.dial, String(value))) ? null : "invalid")}
      >
        <Field.Label className={labelStyles}>Phone / WhatsApp number</Field.Label>
        <div className="flex gap-2">
          {/* Its own field, so the picker's value and errors stay out of the phone number's. */}
          <Field.Root className="shrink-0"><CountryCodePicker value={country} onChange={setCountry} /></Field.Root>
          <Field.Control ref={phoneRef} type="tel" required maxLength={24} autoComplete="tel-national" className={cn(fieldSurface, "min-w-0 flex-1")} />
        </div>
        <FieldErrors messages={{ valueMissing: "Enter your phone number.", customError: "Check the number and its country code." }} />
      </Field.Root>
      <Field.Root name="role" className="sm:col-span-2">
        <SelectField label="I am a…" placeholder="Choose one" options={LEAD_ROLES} />
        <FieldErrors messages={{ valueMissing: "Choose what describes you best." }} />
      </Field.Root>
      <Field.Root name="preparingFor" className="sm:col-span-2">
        <Field.Label className={labelStyles}>
          What are you preparing for? <span className="font-normal text-[var(--muted)]">(optional)</span>
        </Field.Label>
        <Field.Control render={<textarea rows={3} />} maxLength={5000} className={cn(fieldSurface, "block h-auto min-h-24 w-full resize-none py-3 [field-sizing:content]")} />
      </Field.Root>
      <Field.Root name="consent" className="sm:col-span-2">
        <CheckboxField>OK to contact me on call, WhatsApp or email.</CheckboxField>
        <FieldErrors messages={{ valueMissing: "Tick the box so we can contact you about your demo." }} />
      </Field.Root>
      {error && <p role="alert" className="m-0 font-sans text-[15px] text-red-700 dark:text-red-300 sm:col-span-2">{error}</p>}
      <button type="submit" disabled={status === "sending"} className={buttonStyles({ size: "lg", className: "sm:col-span-2" })}>
        {status === "sending" ? "Sending…" : APP_CONTENT.leadForm.submit}
        <ArrowRight aria-hidden="true" className={buttonIconStyles} />
      </button>
    </Form>
  );
}
