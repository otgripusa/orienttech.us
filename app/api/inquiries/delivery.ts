import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createTransport } from "nodemailer";
import { inbox, inquiryText } from "@/app/inquiries";
import type { Submission } from "./submission";

async function invoke(method: "POST" | "PATCH", body: FormData | { id: string; status: string }) {
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, INQUIRY_SERVER_TOKEN } = process.env;
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY || !INQUIRY_SERVER_TOKEN) return false;
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data, error } = await supabase.functions.invoke("inquiries", {
      method,
      body,
      headers: { "x-inquiry-token": INQUIRY_SERVER_TOKEN },
      timeout: method === "POST" ? 12000 : 5000,
    });
    return !error && data?.ok === true;
  } catch {
    return false;
  }
}

function getMailer() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, SMTP_PORT } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !SMTP_FROM) return null;
  const port = Number(SMTP_PORT || 587);
  return createTransport(
    {
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 15000,
      disableFileAccess: true,
      disableUrlAccess: true,
    },
    { from: SMTP_FROM },
  );
}

export async function deliver({ inquiry, attachment }: Submission) {
  const mailer = getMailer();
  const body = new FormData();
  body.set(
    "inquiry",
    JSON.stringify({
      ...inquiry,
      notification_status: mailer ? "pending" : "unconfigured",
    }),
  );
  if (attachment) {
    const blob = new Blob([attachment.content], { type: attachment.contentType });
    body.set("attachment", blob, attachment.filename);
  }

  // Keep inquiries even if the SMTP provider is down or out of quota.
  const saved = await invoke("POST", body);
  if (!saved) console.error("Inquiry storage unavailable", inquiry.id);
  if (!mailer) return saved;

  // An accepted email also provides a fallback if the free project is paused.
  let sent = false;
  try {
    const result = await mailer.sendMail({
      to: inbox,
      replyTo: { name: "", address: inquiry.email },
      subject: `Orient Tech USA — ${inquiry.category}`,
      text: [
        saved ? "Saved in Supabase" : "Email only. Please record this inquiry manually.",
        `Reference: ${inquiry.id}`,
        "",
        inquiryText(inquiry),
      ].join("\n"),
      attachments: attachment ? [attachment] : [],
      headers: { "Resend-Idempotency-Key": inquiry.id },
    });
    sent = result.accepted.length > 0;
  } catch {
    console.error("Inquiry notification failed", inquiry.id);
  }

  if (saved && !(await invoke("PATCH", { id: inquiry.id, status: sent ? "sent" : "failed" }))) {
    console.error("Could not update inquiry notification status", inquiry.id);
  }
  return saved || sent;
}
