"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { inbox, inquiryText, maxFileSize } from "../inquiries";

type InquiryFormProps = {
  form: "contact" | "partner";
  children: ReactNode;
  secondary?: ReactNode;
};

export function InquiryForm({ form, children, secondary }: InquiryFormProps) {
  const compact = form === "partner";
  const [status, setStatus] = useState<"ready" | "sending" | "sent">("ready");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    const file = data.get("attachment");
    setDraft("");
    setError("");
    if (file instanceof File && file.size > maxFileSize) {
      setError("Please choose a PDF or DOCX file no larger than 3 MB.");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiries", { method: "POST", body: data });
      const result = await response.json();
      if (response.ok && result.accepted) {
        setStatus("sent");
        return;
      }
      if (response.status < 500) {
        setError(result.error);
        setStatus("ready");
        return;
      }
      throw new Error(result.error);
    } catch {
      setError("Your inquiry could not be sent online. Please try again or send it by email.");
      setDraft(
        `mailto:${inbox}?subject=${encodeURIComponent(String(data.get("category")))}&body=${encodeURIComponent(inquiryText(data))}`,
      );
      setStatus("ready");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        tabIndex={-1}
        ref={(el) => el?.focus()}
        className={`enter rounded-sm bg-light-primary-container text-light-on-primary-container text-body-md ${compact ? "p-4" : "p-8"}`}
      >
        {compact ? (
          "Thank you for submitting your partnership inquiry to our commercial team in Atlanta."
        ) : (
          <>
            <h3 className="font-headline text-headline-md mb-2">Inquiry Submitted</h3>
            <p>
              Thank you for contacting Orient Tech USA, Inc. Our Atlanta commercial team will review your
              inquiry.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <form
      id={compact ? "modal-partner-form" : "corporate-contact-form"}
      method="post"
      onSubmit={submit}
      onChange={() => {
        setError("");
        setDraft("");
      }}
      aria-busy={status === "sending"}
    >
      <input type="hidden" name="form" value={form} />
      <input type="text" name="website_url" hidden tabIndex={-1} autoComplete="off" />
      <fieldset
        disabled={status === "sending"}
        className={compact ? "flex flex-col gap-4" : "grid grid-cols-1 md:grid-cols-2 gap-6"}
      >
        {children}
        {error && (
          <div
            role="alert"
            className="col-span-full rounded-sm bg-light-tertiary-container text-light-on-tertiary-container p-4 text-body-sm"
          >
            {error}
            {draft && (
              <p className="mt-1">
                <a className="font-semibold underline" href={draft}>
                  Open email draft to {inbox}
                </a>
                {!compact && " and attach any files manually."}
              </p>
            )}
          </div>
        )}
        <div className="col-span-full flex flex-wrap items-center justify-center md:justify-between gap-4 pt-2 max-md:text-center">
          {secondary}
          <button
            type="submit"
            className={`button primary disabled:opacity-60 ${compact ? "py-2.5" : "px-8 py-3.5"}`}
          >
            {status === "sending" ? "Sending…" : compact ? "Submit Inquiry" : "Submit Corporate Inquiry"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
