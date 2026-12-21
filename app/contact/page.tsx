import Link from "next/link";
import { pageMetadata, StructuredData } from "../seo";
import { Branches } from "../components/branches";
import { SectionMotion } from "../components/section-motion";
import { ContactForm } from "./contact-form";

export const metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <main className="flex-1">
      <StructuredData page="contact" />
      <section className="bg-deep-navy text-dark-on-surface py-section-md border-b border-dark-outline-variant">
        <div className="wrap">
          <div className="hero-copy max-w-3xl flex flex-col gap-4">
            <span className="eyebrow text-dark-tertiary">Corporate Inquiries &amp; Business Development</span>
            <h1 className="display text-white text-balance">Contact Orient Tech USA in Atlanta</h1>
            <p className="md:text-body-lg text-dark-on-surface-variant text-pretty">
              Talk to our Atlanta, Georgia team about wholesale tires, batteries and lubricants, fleet
              purchasing, or becoming a partner in our{" "}
              <Link href="/#us-expansion" className="underline underline-offset-4 hover:text-white">
                US distribution network
              </Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ContactForm />
        </div>
      </section>

      <section className="bg-light-surface-container-low py-section-md">
        <div className="wrap reveal">
          <div className="mb-8">
            <span className="eyebrow">Middle East Operations</span>
            <h2 className="font-headline text-headline-lg mt-1">Orient Tech W.L.L. — Qatar</h2>
            <p className="text-body-md text-light-on-surface-variant mt-1">
              Zone 56, Building 299, Street 340, Salwa Road, Doha, Qatar (P.O. Box 201813) •{" "}
              <a href="mailto:info@orienttech.com.qa">info@orienttech.com.qa</a> •{" "}
              <a href="tel:+97444512900">+974 4451 2900</a>
            </p>
          </div>
          <Branches />
        </div>
      </section>
      <SectionMotion />
    </main>
  );
}
