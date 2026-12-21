import { createClient } from "npm:@supabase/supabase-js@2.121.0";
import { createHash, timingSafeEqual } from "node:crypto";
import { Buffer } from "node:buffer";

// Only the digest is deployed. Next.js keeps the random 256-bit token.
const tokenDigest = Buffer.from("2491c5dc78198ea9c03b8dbb7b21aa1eda8e1da1ba90f531a26fe28bf5de263c", "hex");
const bucket = "inquiry-documents";
const maxBytes = 3 * 1024 * 1024;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const types: Record<string, string> = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

function reject(status: number) {
  return Response.json({ ok: false }, { status });
}

Deno.serve(async (request) => {
  const token = request.headers.get("x-inquiry-token") ?? "";
  if (!timingSafeEqual(createHash("sha256").update(token).digest(), tokenDigest)) {
    return reject(401);
  }
  if (request.method !== "POST" && request.method !== "PATCH") return reject(405);

  const keys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
  const db = createClient(Deno.env.get("SUPABASE_URL")!, keys.default, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  if (request.method === "PATCH") {
    const body = await request.json().catch(() => null);
    if (!uuid.test(body?.id) || !["sent", "failed"].includes(body?.status)) return reject(400);
    const { error } = await db.from("inquiries")
      .update({ notification_status: body.status })
      .eq("id", body.id)
      .select("id")
      .single();
    return error ? reject(500) : Response.json({ ok: true });
  }

  if (Number(request.headers.get("content-length")) > maxBytes + 65536) return reject(413);
  const form = await request.formData().catch(() => null);
  if (!form) return reject(400);
  const row = JSON.parse(String(form.get("inquiry")));
  if (!uuid.test(row?.id) || !["partner", "contact"].includes(row?.form)) return reject(400);

  const attachment = form.get("attachment");
  const documents = db.storage.from(bucket);
  let path = null;
  if (attachment) {
    if (!(attachment instanceof File) || row.form !== "contact" ||
        attachment.size > maxBytes || !Object.hasOwn(types, attachment.type)) return reject(400);
    path = `${row.id}/inquiry.${types[attachment.type]}`;
    const { error } = await documents.upload(path, attachment, {
      contentType: attachment.type,
      upsert: false,
    });
    if (error) return reject(502);
  }

  const { error, status } = await db.from("inquiries").insert({ ...row, attachment_path: path });
  if (error) {
    // Only remove the upload if Postgres definitively rejected this write.
    if (path && status >= 400 && status < 500) await documents.remove([path]);
    return reject(502);
  }
  return Response.json({ ok: true }, { status: 201 });
});
