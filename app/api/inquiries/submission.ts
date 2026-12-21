import { contactTypes, maxFileSize, partnershipTypes, products } from "@/app/inquiries";

const limits = {
  form: 16,
  category: 100,
  product: 100,
  name: 160,
  company: 200,
  email: 254,
  phone: 50,
  country: 100,
  region: 120,
  consent: 3,
  message: 8000,
};

export async function parseSubmission(data: FormData) {
  for (const [key, limit] of Object.entries(limits)) {
    const values = data.getAll(key);
    const value = values[0] ?? "";
    if (
      values.length > 1 ||
      typeof value !== "string" ||
      value.length > limit ||
      value.includes("\0") ||
      (key !== "message" && /[\r\n]/.test(value))
    ) {
      return { error: `Check the ${key} field and use at most ${limit} characters.` };
    }
    data.set(key, value.trim());
  }

  const field = (key: keyof typeof limits) => String(data.get(key));
  const form = field("form");
  const full = form === "contact";
  const category = field("category");
  const email = field("email");
  if (
    (!full && form !== "partner") ||
    !field("name") ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
    !(full ? contactTypes : partnershipTypes).includes(category) ||
    (full &&
      (!field("company") ||
        !field("country") ||
        !field("message") ||
        field("consent") !== "yes" ||
        !products.includes(field("product"))))
  ) {
    return { error: "Please check your contact details and all required fields." };
  }

  const files = data.getAll("attachment");
  const file = files[0];
  if (files.length > 1 || (file && !(file instanceof File))) {
    return { error: "Please upload only one PDF or DOCX file." };
  }
  let attachment;
  if (file instanceof File && file.size) {
    if (!full || file.size > maxFileSize) {
      return { error: "Use the contact form for attachments up to 3 MB." };
    }
    const content = Buffer.from(await file.arrayBuffer());
    const pdf = /\.pdf$/i.test(file.name) && content.toString("ascii", 0, 5) === "%PDF-";
    const docx =
      /\.docx$/i.test(file.name) &&
      content.subarray(0, 4).equals(Buffer.from([80, 75, 3, 4])) &&
      content.includes("word/document.xml");
    if (!pdf && !docx) return { error: "Please choose a PDF or DOCX file." };
    attachment = {
      filename: pdf ? "inquiry.pdf" : "inquiry.docx",
      content,
      contentType: pdf
        ? "application/pdf"
        : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    };
  }

  const inquiry = {
    id: crypto.randomUUID(),
    form,
    category,
    name: field("name"),
    email,
    message: field("message") || null,
    company: full ? field("company") : null,
    country: full ? field("country") : null,
    phone: (full && field("phone")) || null,
    region: (full && field("region")) || null,
    product: full ? field("product") : null,
    consent: full ? true : null,
  };
  return { inquiry, attachment };
}

export type Submission = Extract<Awaited<ReturnType<typeof parseSubmission>>, { inquiry: object }>;
