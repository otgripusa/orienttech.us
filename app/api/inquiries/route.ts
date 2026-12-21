import { maxFileSize } from "@/app/inquiries";
import { deliver } from "./delivery";
import { parseSubmission } from "./submission";

function error(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return error("Please submit the form from the Orient Tech website.", 403);
  }
  const size = Number(request.headers.get("content-length"));
  if (!size || size > maxFileSize + 64 * 1024) {
    return error("Please use a PDF or DOCX file no larger than 3 MB.", 413);
  }
  const data = await request.formData().catch(() => null);
  if (!data || data.get("website_url")) return error("Please check your form and try again.");
  const submission = await parseSubmission(data);
  if (submission.error !== undefined) return error(submission.error);

  if (!(await deliver(submission))) {
    return error("Online submission is currently unavailable.", 503);
  }
  return Response.json({ accepted: true });
}
