"use client";

import type { ReactNode } from "react";
import { Checkbox } from "@base-ui/react/checkbox";
import { Combobox } from "@base-ui/react/combobox";
import { Field } from "@base-ui/react/field";
import { Select } from "@base-ui/react/select";
import { Check, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { COUNTRY_CODES, type CountryCode } from "@/lib/country-codes";

export const fieldSurface =
  "h-12 rounded-xl border-0 bg-[color:color-mix(in_srgb,var(--ink)_7%,transparent)] px-4 font-sans text-[16px] font-normal text-[var(--ink)] outline-none transition-[background-color] duration-(--duration-quick) hover:bg-[color:color-mix(in_srgb,var(--ink)_10%,transparent)] focus-visible:bg-[color:color-mix(in_srgb,var(--primary)_12%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--primary)] data-invalid:bg-red-600/12 dark:data-invalid:bg-red-400/15";

export const labelStyles = "mb-2 block cursor-default font-sans text-[14px] font-medium text-[var(--ink)]";

// Menus use the inverted surface, so they stand out without an outline or shadow.
const popupStyles =
  "origin-(--transform-origin) overflow-hidden rounded-2xl bg-[var(--ink)] text-[var(--bg)] outline-none transition-[scale,opacity] duration-(--duration-fast) ease-(--ease-smooth-out) data-starting-style:scale-(--scale-medium) data-starting-style:opacity-0 data-ending-style:scale-(--scale-tiny) data-ending-style:opacity-0 data-ending-style:duration-(--duration-quick)";

const itemStyles =
  "flex min-h-11 cursor-default select-none items-center gap-3 rounded-xl px-3 font-sans text-[15px] outline-none data-highlighted:bg-[color:color-mix(in_srgb,var(--bg)_14%,transparent)]";

const chevronStyles = "size-4 shrink-0 opacity-60 transition-transform duration-(--duration-fast) ease-(--ease-smooth-out) group-data-popup-open:rotate-180";

type ErrorMatch = "valueMissing" | "typeMismatch" | "tooShort" | "customError";

export function FieldErrors({ messages }: { messages: Partial<Record<ErrorMatch, ReactNode>> }) {
  return (Object.keys(messages) as ErrorMatch[]).map((match) => (
    <Field.Error key={match} match={match} className="mt-1.5 block font-sans text-[14px] text-red-700 dark:text-red-300">
      {messages[match]}
    </Field.Error>
  ));
}

export function CountryCodePicker({ value, onChange }: { value: CountryCode; onChange: (country: CountryCode) => void }) {
  return (
    <Combobox.Root
      items={COUNTRY_CODES}
      value={value}
      onValueChange={(country) => country && onChange(country)}
      itemToStringLabel={(country: CountryCode) => `${country.name} ${country.dial}`}
      isItemEqualToValue={(a: CountryCode, b: CountryCode) => a.iso === b.iso}
    >
      <Combobox.Trigger aria-label={`Country code: ${value.name} ${value.dial}`} className={cn(fieldSurface, "group flex shrink-0 cursor-pointer items-center gap-2 tabular-nums")}>
        {value.iso} {value.dial}
        <ChevronDown aria-hidden="true" className={chevronStyles} />
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner align="start" sideOffset={6} className="z-[200] outline-none">
          <Combobox.Popup aria-label="Choose a country code" className={cn(popupStyles, "w-[min(320px,var(--available-width))]")}>
            <div className="flex h-13 items-center gap-3 bg-[color:color-mix(in_srgb,var(--bg)_10%,transparent)] px-4">
              <Search aria-hidden="true" className="size-4 shrink-0 opacity-60" />
              <Combobox.Input
                aria-label="Search countries"
                placeholder="Search country or code"
                className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 font-sans text-[16px] text-[var(--bg)] outline-none placeholder:text-[color:color-mix(in_srgb,var(--bg)_65%,transparent)]"
              />
            </div>
            <Combobox.Empty>
              <p className="m-0 px-4 py-5 font-sans text-[15px]">No match. Try the country name.</p>
            </Combobox.Empty>
            <Combobox.List data-lenis-prevent="true" className="max-h-[min(280px,calc(var(--available-height)-60px))] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 data-empty:p-0">
              {(country: CountryCode) => (
                <Combobox.Item key={country.iso} value={country} className={itemStyles}>
                  <span className="flex-1">{country.name}</span>
                  <span className="tabular-nums opacity-70">{country.dial}</span>
                  <Combobox.ItemIndicator><Check aria-hidden="true" className="size-4" /></Combobox.ItemIndicator>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

export function SelectField({ label, placeholder, options }: { label: string; placeholder: string; options: readonly string[] }) {
  return (
    <Select.Root required>
      <Select.Label className={labelStyles}>{label}</Select.Label>
      <Select.Trigger className={cn(fieldSurface, "group flex w-full cursor-pointer items-center justify-between gap-3")}>
        <Select.Value placeholder={placeholder} className="data-placeholder:text-[var(--muted)]" />
        <ChevronDown aria-hidden="true" className={chevronStyles} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} sideOffset={6} className="z-[200] outline-none">
          <Select.Popup className={cn(popupStyles, "w-(--anchor-width)")}>
            <Select.List className="p-1.5">
              {options.map((option) => (
                <Select.Item key={option} value={option} className={itemStyles}>
                  <Select.ItemText className="flex-1">{option}</Select.ItemText>
                  <Select.ItemIndicator><Check aria-hidden="true" className="size-4" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

export function CheckboxField({ children }: { children: ReactNode }) {
  return (
    <Field.Label className="flex w-fit cursor-pointer items-start gap-3 font-sans text-[15px] leading-6 text-[var(--ink)]">
      <Checkbox.Root
        required
        className="group grid size-6 shrink-0 cursor-pointer place-items-center rounded-lg border-0 bg-[color:color-mix(in_srgb,var(--ink)_14%,transparent)] p-0 text-[var(--bg)] outline-none transition-[background-color] duration-(--duration-quick) hover:bg-[color:color-mix(in_srgb,var(--ink)_20%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] data-checked:bg-[var(--ink)] data-invalid:bg-red-600/25 dark:data-invalid:bg-red-400/30"
      >
        <Checkbox.Indicator keepMounted render={<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />} className="size-4">
          <path
            d="m3 8.5 3.2 3.2L13 4.8"
            pathLength={1}
            strokeDasharray={1}
            className="opacity-0 transition-[stroke-dashoffset] duration-(--duration-fast) ease-(--ease-smooth-out) [stroke-dashoffset:1] group-data-checked:opacity-100 group-data-checked:[stroke-dashoffset:0]"
          />
        </Checkbox.Indicator>
      </Checkbox.Root>
      {children}
    </Field.Label>
  );
}
