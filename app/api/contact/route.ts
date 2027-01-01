import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

/**
 * Public contact form → email to the team.
 *
 * Hardened 2026-12: the old handler pasted visitor input straight into the
 * email HTML (anyone could inject links/markup into a mail from our own
 * domain), accepted any size, had no bot check and no rate limit.
 */

const RECIPIENTS = ['michael@blktaxservices.com', 'devin@blktaxservices.com', 'odolbiniyam@gmail.com'];

const LIMITS = { fullName: 120, email: 254, subject: 200, phone: 40, message: 5000 };
const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;

// Per-IP sliding window. In-memory is enough for the single landing
// process; it resets on restart, which is acceptable for spam control.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: NextRequest): string {
  return (req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown').trim();
}

function esc(v: string): string {
  return v
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clean(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

async function verifyRecaptcha(token: string, ip: string): Promise<{ ok: boolean; reason?: string }> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return { ok: true, reason: 'not-configured' };
  if (!token) return { ok: false, reason: 'missing-token' };
  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const r = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(5000),
    });
    const d = await r.json();
    if (!d.success) return { ok: false, reason: (d['error-codes'] || []).join(',') || 'failed' };
    if (d.action && d.action !== 'contact') return { ok: false, reason: 'action-mismatch' };
    if (typeof d.score === 'number' && d.score < 0.5) return { ok: false, reason: `low-score ${d.score}` };
    return { ok: true };
  } catch {
    // Google unreachable: don't lose a real customer's message over it.
    return { ok: true, reason: 'verify-unavailable' };
  }
}

export async function POST(request: NextRequest) {
  const ip = clientIp(request);
  try {
    if (rateLimited(ip)) {
      return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }

    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    // Honeypot: a hidden field real visitors never fill. Pretend success.
    if (clean(body.website, 200)) {
      return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    }

    const fullName = clean(body.fullName, LIMITS.fullName);
    const email = clean(body.email, LIMITS.email);
    const subject = clean(body.subject, LIMITS.subject).replace(/[\r\n]+/g, ' ');
    const phone = clean(body.phone, LIMITS.phone);
    const message = clean(body.message, LIMITS.message);

    if (!fullName || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    const captcha = await verifyRecaptcha(clean(body.recaptchaToken, 4000), ip);
    if (!captcha.ok) {
      console.warn(`[contact] reCAPTCHA rejected from ${ip}: ${captcha.reason}`);
      return NextResponse.json(
        { error: 'We could not verify your request. Please try again, or email support@blktaxservices.com.' },
        { status: 400 },
      );
    }

    const row = (label: string, value: string) =>
      `<tr><td style="padding:6px 12px 6px 0;color:#64748b;font-size:14px;vertical-align:top;">${label}</td><td style="padding:6px 0;color:#0f172a;font-size:14px;">${value}</td></tr>`;

    const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:560px;">
  <h2 style="margin:0 0 12px;font-size:18px;color:#0f172a;">New message from the website</h2>
  <table style="border-collapse:collapse;margin:0 0 16px;">
    ${row('Name', esc(fullName))}
    ${row('Email', `<a href="mailto:${esc(email)}" style="color:#1d4ed8;">${esc(email)}</a>`)}
    ${row('Phone', esc(phone) || 'Not provided')}
    ${row('Subject', esc(subject) || 'Not provided')}
  </table>
  <div style="border-left:3px solid #1d4ed8;background:#f8fafc;padding:12px 14px;font-size:14px;line-height:1.6;color:#334155;white-space:pre-wrap;">${esc(message)}</div>
  <p style="margin:16px 0 0;font-size:12px;color:#94a3b8;">Reply to this email to answer ${esc(fullName)} directly.</p>
</div>`;

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: 'BLK Tax Services <noreply@blktaxservices.com>',
      to: RECIPIENTS,
      replyTo: email,
      subject: `Website message: ${subject || fullName}`.slice(0, 200),
      html,
      text: `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nSubject: ${subject || 'Not provided'}\n\n${message}`,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }
    return NextResponse.json({ message: 'Email sent successfully', id: data?.id }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
