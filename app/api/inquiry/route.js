import { checkInquiry } from "@/data/admissions";
import { schools } from "@/data/programs";

const programs = schools.flatMap((s) => s.programs);
const fields = ["firstName", "lastName", "email", "phone", "studentType", "program", "message"];

/**
 * Receives the homepage request form and passes it to the address in INQUIRY_WEBHOOK_URL.
 * Until that is set it answers 503, and the form tells the visitor to use the other form or email instead.
 */
export async function POST(request) {
  let form;
  try { form = await request.formData(); } catch { return Response.json({ error: "bad-request" }, { status: 400 }); }

  // A hidden field that only bots fill in. They get a normal answer and nothing is passed on.
  if (form.get("website")) return Response.json({ ok: true });

  const values = Object.fromEntries(fields.map((f) => [f, String(form.get(f) ?? "").trim()]));
  const errors = checkInquiry(values, programs.map((p) => p.code));
  if (Object.keys(errors).length) return Response.json({ error: "invalid", errors }, { status: 422 });

  const target = process.env.INQUIRY_WEBHOOK_URL;
  if (!target) {
    console.error("Request form: INQUIRY_WEBHOOK_URL is not set, so nothing was sent.");
    return Response.json({ error: "not-connected" }, { status: 503 });
  }

  try {
    const res = await fetch(target, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, programName: programs.find((p) => p.code === values.program).name, sentAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`answered ${res.status}`);
  } catch (e) {
    console.error("Request form: could not pass on a request,", e.message);
    return Response.json({ error: "not-sent" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
