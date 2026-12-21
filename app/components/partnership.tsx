"use client";

import Link from "next/link";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { contactTypes, partnershipTypes } from "../inquiries";
import { Icon } from "./material-symbol";
import { InquiryForm } from "./inquiry-form";

const OpenInquiry = createContext<(category: string) => void>(() => {});
const initialDraft = { version: 0, category: contactTypes[0], name: "", email: "", message: "" };
export const ContactDraft = createContext(initialDraft);

export function PartnerButton({
  category = partnershipTypes[0],
  className,
  children,
}: {
  category?: string;
  className: string;
  children: ReactNode;
}) {
  const open = useContext(OpenInquiry);
  return (
    <button type="button" className={className} onClick={() => open(category)} aria-haspopup="dialog">
      {children}
    </button>
  );
}

export function PartnershipProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [category, setCategory] = useState("");
  const [draft, setDraft] = useState(initialDraft);

  function open(initial: string) {
    setCategory(initial);
    dialog.current?.showModal();
  }

  // Transfer only on explicit navigation. Keep personal details out of the URL.
  function continueInquiry() {
    const form = dialog.current?.querySelector("form");
    if (!form) return;
    const data = new FormData(form);
    setDraft({
      version: draft.version + 1,
      category: contactTypes.includes(category) ? category : contactTypes[0],
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    dialog.current?.close();
  }

  return (
    <OpenInquiry.Provider value={open}>
      <ContactDraft.Provider value={draft}>{children}</ContactDraft.Provider>
      <dialog
        ref={dialog}
        id="partner-modal"
        aria-labelledby="partner-modal-title"
        className="panel m-auto max-w-lg w-[calc(100%-3rem)] max-h-[calc(100dvh-3rem)] p-5 sm:p-8 text-light-on-surface backdrop:bg-deep-navy/80"
        onClose={() => setCategory("")}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          ) {
            dialog.current?.close();
          }
        }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4 mb-6">
          <div>
            <span className="font-mono text-mono-sm text-light-primary">ORIENT TECH USA, INC.</span>
            <h2 id="partner-modal-title" className="font-headline text-headline-md">
              Partnership Inquiry
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close partnership modal"
            className="icon-button size-9"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        {category && (
          <InquiryForm
            form="partner"
            secondary={
              <Link
                href="/contact#contact-form"
                className="text-label-md text-light-primary hover:underline"
                onNavigate={continueInquiry}
              >
                Open Full Contact Form
              </Link>
            }
          >
            <label className="field">
              Partnership Category
              <select
                name="category"
                className="control"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {partnershipTypes.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="field">
              Full Name *
              <input
                name="name"
                autoComplete="name"
                required
                pattern=".*\S.*"
                placeholder="Your full name"
                className="control"
              />
            </label>
            <label className="field">
              Company &amp; Business Email *
              <input
                name="email"
                autoComplete="email"
                type="email"
                required
                placeholder="name@company.com"
                className="control"
              />
            </label>
            <label className="field">
              Message
              <textarea
                name="message"
                rows={3}
                placeholder="Briefly describe your business or partnership interest"
                className="control"
              />
            </label>
          </InquiryForm>
        )}
      </dialog>
    </OpenInquiry.Provider>
  );
}
