"use client";

import { useId, useState, type FormEvent } from "react";
import { Download } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function BrochureDownload({ placement }: { placement: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/brochure", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.url) throw new Error(data?.error);
      trackEvent("brochure_download", { placement });
      setUrl(data.url);
      const link = document.createElement("a");
      link.href = data.url;
      link.download = "ArticulateX-Brochure.pdf";
      link.click();
    } catch (requestError) {
      setError((requestError instanceof Error && requestError.message) || "We could not prepare the brochure. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const buttonClass = "inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[color:color-mix(in_srgb,var(--ink)_25%,transparent)] bg-transparent px-6 font-sans text-[14px] font-medium text-[var(--ink)] transition-colors hover:bg-[color:color-mix(in_srgb,var(--ink)_6%,transparent)]";

  if (url) {
    return (
      <p role="status" className="m-0 font-sans text-[15px] text-[var(--ink)]">
        Your download has started. <a href={url} download="ArticulateX-Brochure.pdf" className="text-[var(--ink)] underline underline-offset-4">Download again</a>
      </p>
    );
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={buttonClass}>
        <Download className="size-4" /> Download our brochure
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-md">
      <label htmlFor={`${id}-email`} className="mb-2 block font-sans text-[14px] font-medium text-[var(--ink)]">Your email, to get the brochure</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={`${id}-email`} name="email" type="email" required autoFocus maxLength={254} autoComplete="email"
          className="h-12 min-w-0 flex-1 rounded-full border border-[color:color-mix(in_srgb,var(--ink)_25%,transparent)] bg-[var(--bg)] px-5 font-sans text-[16px] text-[var(--ink)] outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[color:color-mix(in_srgb,var(--primary)_30%,transparent)]"
        />
        <button type="submit" disabled={sending} className={`${buttonClass} disabled:cursor-wait disabled:opacity-60`}>{sending ? "Preparing…" : "Download"}</button>
      </div>
      <p className="mb-0 mt-2 font-sans text-[13px] text-[var(--muted)]">We may email you about coaching.</p>
      {error && <p role="alert" className="mb-0 mt-2 font-sans text-[14px] font-medium text-red-600 dark:text-red-400">{error}</p>}
    </form>
  );
}
