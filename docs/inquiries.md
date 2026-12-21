# Website inquiries

The homepage partnership dialog and full contact form both post to `/api/inquiries`.
Next.js validates the fields and any upload, then calls the `inquiries` function in the
[orient-tech-usa project](https://supabase.com/dashboard/project/lfjfwovtxdnzrjzcrogo)
in the otgrip organization. This project is independent of otgrip-production.

## Review inquiries

1. Open the [Table Editor](https://supabase.com/dashboard/project/lfjfwovtxdnzrjzcrogo/editor)
   and select `public.inquiries`. Sort by `created_at` descending.
2. Check `form` for the source and `category` for the requested partnership or service.
   For uploaded files, look up `attachment_path` in the private
   [inquiry-documents bucket](https://supabase.com/dashboard/project/lfjfwovtxdnzrjzcrogo/storage/buckets/inquiry-documents).
   The form accepts one PDF or DOCX up to 3 MB. Treat uploads as untrusted documents.
3. Reply from **info@orienttech.us**. The notification uses the visitor's email as Reply-To.
   The conversation stays in your email provider. Update `status` manually from `new` to
   `in_progress`, `responded` or `closed`. Use `response_notes` for a summary.
4. Check `notification_status` for mail issues. **Sent** means the SMTP provider accepted
   the message. **Unconfigured** means no mail credentials were available.
   **Failed** means an attempt failed. **Pending** means the attempt has no recorded outcome.
   Check these records manually. The site does not automatically resend past submissions.

## Connect Resend on the Free plan

1. In [Resend Domains](https://resend.com/domains), add `forms.orienttech.us` for sending.
   Publish the exact DNS records that Resend displays for that subdomain and verify it.
   Keep existing inbound MX records for `orienttech.us` intact. Inbound routing through
   Resend is unnecessary. See [verified domains](https://resend.com/docs/dashboard/domains/introduction).
2. Create a [sending-only API key](https://resend.com/api-keys) restricted to the verified
   domain. Set it as `SMTP_PASSWORD` in the existing ignored `.env.local` file and in the
   hosting provider's server environment. Keep the key out of chat, logs and Git.
3. The [SMTP settings](https://resend.com/docs/send-with-smtp) are in `.env.example`.
   The sender is `website@forms.orienttech.us`. Both forms send to `info@orienttech.us`
   and include any accepted document as an attachment. No customer autoresponder runs.
4. Restart the local server or redeploy after changing the environment. Verify a new
   submission in the Table Editor, Resend delivery logs and the company inbox.

## Deploy and maintain

- Copy the values from the existing `.env.local` into the hosting environment. Use
  `.env.example` as a checklist only. The three Supabase settings are `SUPABASE_URL`,
  `SUPABASE_PUBLISHABLE_KEY` and `INQUIRY_SERVER_TOKEN`. None need a `NEXT_PUBLIC_` prefix.
- The SQL migration and Edge Function are already applied to the linked project. The
  function uses Supabase's managed secret key internally. Database access is denied to
  browser roles. The function verifies a private server token instead of a visitor JWT.
  To rotate it, generate a new 32-byte random token encoded as hex, replace the SHA-256
  digest of that exact hex string in `supabase/functions/inquiries/index.ts`, redeploy
  the function and update the server token in each environment together.
- If Supabase cannot save a submission, the server attempts an email-only delivery
  and flags it for manual filing. If neither service accepts the inquiry, the visitor
  sees an error and can open an email draft. They must attach any files and send it.
- Monitor [Supabase Free usage](https://supabase.com/pricing) and
  [Resend quotas](https://resend.com/docs/knowledge-base/account-quotas-and-limits).
  Supabase Free can pause after a week of inactivity. Until email is configured, a
  paused project leaves the manual email draft as the only fallback.
  When removing an inquiry, remove its private document separately in Storage.
