import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva(
  "group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border-0 font-sans font-medium no-underline outline-none transition-[background-color,color,scale,opacity] duration-(--duration-quick) ease-(--ease-smooth-out) active:scale-(--scale-medium) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--primary)] disabled:cursor-wait disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-[var(--ink)] text-[var(--bg)] hover:bg-[color:color-mix(in_srgb,var(--ink)_86%,var(--bg))]",
        soft: "bg-[color:color-mix(in_srgb,var(--ink)_8%,transparent)] text-[var(--ink)] hover:bg-[color:color-mix(in_srgb,var(--ink)_14%,transparent)]",
        whatsapp: "bg-[#0b7a4b] text-white hover:bg-[#096a41]",
      },
      size: {
        md: "h-12 px-6 text-[14px]",
        lg: "h-13 px-8 text-[15px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/** Shared look for buttons and links that act as buttons. Filled surfaces only: no borders or shadows. */
export function buttonStyles({ className, ...options }: VariantProps<typeof variants> & { className?: string } = {}) {
  return cn(variants(options), className);
}

export const buttonIconStyles = "size-4 transition-transform duration-(--duration-fast) ease-(--ease-smooth-out) group-hover:translate-x-1";
