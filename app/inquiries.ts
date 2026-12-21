import { company } from "./company";

export const pathways = [
  ["Manufacturers & Suppliers", "Manufacturer Partnership"],
  ["Dealers & Distributors", "Dealer Registration"],
  ["Fleet Operators", "Fleet Procurement"],
  ["Marketplace Sellers", "Marketplace Seller Registration"],
  ["Logistics Partners", "Logistics Partnership"],
  ["Retail & Installation Partners", "Retail & Installation Partner"],
  ["Strategic Business Alliances", "Strategic Business Alliance"],
];

export const partnershipTypes = [
  "General Corporate Partnership",
  ...pathways.map(([, category]) => category),
  "Wholesale Purchasing",
  "US Expansion & Strategic Alliance",
];

export const contactTypes = [
  "General Corporate Inquiry",
  "Wholesale Purchasing",
  ...pathways.map(([, category]) => category),
  "Media Inquiry",
  "Careers",
  "US Expansion & Strategic Alliance",
];

export const products = [
  "Passenger & Commercial Tires",
  "Automotive Batteries",
  "Lubricants & Fluids",
  "Automotive Spare Parts",
  "Warehousing & Industrial Storage",
  "Digital Commerce / OTGRIP",
  "Other / Multi-Category",
];

export const maxFileSize = 3 * 1024 * 1024;
export const inbox = company.email;

export function inquiryText(data: FormData | Record<string, string | boolean | null>) {
  const labels = {
    category: "Partnership interest",
    product: "Business category",
    name: "Full name",
    company: "Company",
    email: "Email",
    phone: "Phone",
    country: "Country",
    region: "State / region",
    consent: "Consent to process inquiry",
    message: "Message",
  };

  const lines = [];
  for (const [field, label] of Object.entries(labels)) {
    const value = data instanceof FormData ? data.get(field) : data[field];
    if (value) lines.push(`${label}: ${value === true ? "yes" : value}`);
  }
  return lines.join("\n");
}
