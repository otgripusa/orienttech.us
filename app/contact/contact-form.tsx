"use client";

import { useContext, useRef, useState } from "react";
import { ContactDraft } from "../components/partnership";
import { Icon } from "../components/material-symbol";
import { InquiryForm } from "../components/inquiry-form";
import { contactTypes, products } from "../inquiries";
import { company } from "../company";

const fields = [
  {
    name: "name",
    label: "Full Name",
    required: true,
    placeholder: "Enter your full name",
    autoComplete: "name",
  },
  {
    name: "company",
    label: "Company Name",
    required: true,
    placeholder: "Organization or legal entity",
    autoComplete: "organization",
  },
  {
    name: "email",
    label: "Business Email",
    type: "email",
    required: true,
    placeholder: "name@company.com",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "+1 (404) 000-0000",
    autoComplete: "tel",
  },
  {
    name: "country",
    label: "Country",
    required: true,
    defaultValue: "United States",
    autoComplete: "country-name",
  },
  { name: "region", label: "State / Region", placeholder: "e.g., Georgia", autoComplete: "address-level1" },
];

export function ContactForm() {
  const draft = useContext(ContactDraft);
  return <ContactFields key={draft.version} />;
}

function ContactFields() {
  const draft = useContext(ContactDraft);
  const [category, setCategory] = useState(draft.category);
  const card = useRef<HTMLDivElement>(null);

  return (
    <>
      <div className="lg:col-span-4 flex flex-col gap-6 max-md:text-center max-md:text-balance">
        <div className="panel p-5 sm:p-8 bg-light-surface-container-low flex flex-col gap-4">
          <div className="eyebrow tracking-wider">US Corporate Headquarters</div>
          <h2 className="font-headline text-headline-md uppercase">{company.legalName}</h2>
          <address className="not-italic text-body-md text-light-on-surface-variant">
            {company.city}, {company.state}
            <br />
            United States
          </address>
          <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-1 font-mono text-mono-sm">
            <a className="hover:underline" href={`mailto:${company.email}`}>
              Email: {company.email}
            </a>
            <a className="hover:underline" href={`tel:${company.phone}`}>
              Phone: {company.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="panel p-5 sm:p-8 flex flex-col gap-4">
          <h2 className="text-title-md">Inquiry Categories</h2>
          <p className="text-body-sm text-light-on-surface-variant">
            Select a pathway to route your inquiry directly to the relevant commercial team:
          </p>
          <div className="flex flex-col gap-1">
            {contactTypes.slice(1, 6).map((option) => (
              <button
                type="button"
                key={option}
                aria-pressed={category === option}
                onClick={() => {
                  setCategory(option);
                  card.current?.scrollIntoView({ block: "start" });
                }}
                className="md:text-left px-3 py-2 rounded-xs text-body-sm hover:bg-light-surface-container-low border border-light-outline-variant aria-pressed:border-light-primary aria-pressed:text-light-primary aria-pressed:bg-light-surface-container-low"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        id="contact-form"
        ref={card}
        className="panel lg:col-span-8 p-5 sm:p-8 scroll-mt-5 lg:scroll-mt-24"
      >
        <div className="border-b border-light-outline-variant pb-4 mb-6 max-md:text-center max-md:text-balance">
          <h2 className="font-headline text-headline-md">Commercial &amp; Partnership Inquiry Form</h2>
          <p className="text-body-sm text-light-on-surface-variant mt-1">
            For wholesale and fleet inquiries, include the products, quantities and delivery area you
            have in mind. Fields marked with * are required.
          </p>
        </div>
        <InquiryForm
          form="contact"
          secondary={
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              DIRECT ROUTING: {company.email.toUpperCase()}
            </span>
          }
        >
          {fields.map(({ label, ...input }) => (
            <label className="field" key={input.name}>
              <span>
                {label}
                {input.required && " *"}
              </span>
              {input.type === "email" ? (
                <span className="relative flex items-center">
                  <Icon
                    name="mail"
                    className="text-title-md text-light-on-surface-variant absolute left-3 pointer-events-none"
                  />
                  <input {...input} defaultValue={draft.email} className="control pl-10" />
                </span>
              ) : (
                <input
                  {...input}
                  defaultValue={input.name === "name" ? draft.name : input.defaultValue}
                  className="control"
                />
              )}
            </label>
          ))}
          <label className="field">
            Partnership Interest *
            <select
              className="control"
              name="category"
              required
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {contactTypes.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Product / Business Category
            <select name="product" className="control">
              {products.map((product) => (
                <option key={product}>{product}</option>
              ))}
            </select>
          </label>
          <label className="field md:col-span-2">
            Message *
            <textarea
              name="message"
              defaultValue={draft.message}
              rows={4}
              required
              className="control"
              placeholder="Provide details about your organization, target region, and partnership objectives"
            />
          </label>
          <label className="field md:col-span-2">
            Optional Corporate Deck or Catalog (PDF, DOCX)
            <input
              name="attachment"
              type="file"
              accept=".pdf,.docx"
              title="PDF or DOCX, up to 3 MB"
              className="control py-2.5 bg-light-surface-container-low text-body-sm text-light-on-surface-variant file:mr-2 file:rounded-xs file:border file:border-light-outline-variant file:bg-white file:px-2 file:py-0.5 file:cursor-pointer"
            />
          </label>
          <label className="md:col-span-2 flex items-center gap-2 cursor-pointer text-body-sm text-light-on-surface-variant">
            <input
              name="consent"
              type="checkbox"
              value="yes"
              required
              className="size-4 rounded-xs accent-light-primary shrink-0"
            />
            I consent to Orient Tech USA, Inc. processing this business inquiry for commercial evaluation and
            response.
          </label>
        </InquiryForm>
      </div>
    </>
  );
}
