import { NextResponse } from "next/server";
import { Resend } from "resend";

// Lazy so `next build` (no env) can collect page data without a key
let resend: Resend | null = null;
function getResend() {
  return (resend ??= new Resend(process.env.RESEND_API_KEY));
}
// Sends through the verified rxventures.in Resend domain; replies land at the client's inbox
const FROM = "Hagers <hagers@rxventures.in>";
const HAGERS_INBOX = "hagers.shop@gmail.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Strips control characters so user input can't inject extra headers via the subject line.
function sanitizeLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function customerEmailHtml(name: string) {
  const safeName = escapeHtml(name);
  return `<!doctype html>
<html>
<body style="margin:0; padding:32px 16px; background:#F5F5F7; font-family:Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width:520px;" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding-bottom:28px;">
              <span style="font-size:15px; font-weight:700; letter-spacing:0.3em; color:#141414;">HAGERS</span>
            </td>
          </tr>
          <tr>
            <td style="background:#FFFFFF; border:1px solid #E3E3E1; padding:36px 32px;">
              <div style="font-size:11px; font-weight:600; letter-spacing:0.2em; text-transform:uppercase; color:#6B6E4F; margin-bottom:18px;">
                Message received
              </div>
              <div style="font-size:26px; line-height:1.15; color:#141414; margin-bottom:16px;">
                Got it, ${safeName}.
              </div>
              <p style="font-size:15px; line-height:1.6; color:#6F6F6A; margin:0;">
                Thanks for writing to Hagers. We&rsquo;ll reply to this address soon. For a
                faster answer, DM us on Instagram &mdash; @Hagers_shop.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding-top:24px; font-size:12px; color:#6F6F6A;">
              No logos. Just quality. &nbsp;&middot;&nbsp; &copy; 2026 Hagers
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  const cleanName = sanitizeLine(String(name));

  try {
    await Promise.all([
      getResend().emails.send({
        from: FROM,
        to: email,
        replyTo: HAGERS_INBOX,
        subject: `We got your message, ${cleanName} — Hagers`,
        html: customerEmailHtml(cleanName),
        text: `Hi ${cleanName},\n\nThanks for writing to Hagers. We'll reply to this address soon. For a faster answer, DM us on Instagram — @Hagers_shop.\n\n— Hagers\nNo logos. Just quality.`,
      }),
      getResend().emails.send({
        from: FROM,
        to: HAGERS_INBOX,
        replyTo: String(email),
        subject: `New website message — ${cleanName}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form email send failed:", error);
    return NextResponse.json({ ok: false, error: "Failed to send email." }, { status: 500 });
  }
}
