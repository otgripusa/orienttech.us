import Link from "next/link";
import { pageMetadata, StructuredData } from "../seo";
import { contactTrail } from "../site";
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
            <nav aria-label="Breadcrumb" className="text-label-md text-dark-tertiary">
              <ol className="flex gap-2 max-md:justify-center">
                <li>
                  <Link href="/" className="underline underline-offset-4 hover:text-white">
                    {contactTrail[0].name}
                  </Link>
                </li>
                <li aria-current="page">
                  <span aria-hidden="true" className="mr-2">/</span>
                  {contactTrail[1].name}
                </li>
              </ol>
            </nav>
            <h1 className="display text-white text-balance">Contact Orient Tech USA in Atlanta</h1>
            <p className="md:text-body-lg text-dark-on-surface-variant text-pretty">
              Contact our Atlanta, Georgia team about{" "}
              <Link href="/#verticals" className="underline underline-offset-4 hover:text-white">
                wholesale tires, batteries and lubricants
              </Link>{" "}
              or ask about dealer, fleet and supplier partnerships in our planned{" "}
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
