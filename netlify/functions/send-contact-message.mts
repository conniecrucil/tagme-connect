import { Resend } from 'resend';
import type { Config } from '@netlify/functions';

const CONTACT_INBOX = 'contact@tagmeconnections.com';

const SERVICES: Record<string, string> = {
  individual: 'Individual',
  teams: 'Teams',
};

const LIMITS = { firstName: 100, lastName: 100, email: 254, message: 5000 };

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Keeps names on one line, since they are used in the email subject. */
function singleLine(value: unknown): string {
  return clean(value).replace(/\s+/g, ' ');
}

/**
 * Emails a contact form message to the TagMe inbox.
 * Replying to that email replies to the person who filled in the form.
 */
export default async (req: Request) => {
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== 'object') throw new Error('Not an object');
    body = parsed;
  } catch {
    return json({ error: 'Invalid request format' }, 400);
  }

  // Hidden field that people never see. Bots fill it in, so pretend it worked.
  if (clean(body.fax)) {
    return json({ success: true });
  }

  const firstName = singleLine(body.firstName);
  const lastName = singleLine(body.lastName);
  const email = clean(body.email);
  const service = SERVICES[clean(body.service)];
  const message = clean(body.message);

  if (!firstName || !lastName || !email || !service || !message) {
    return json({ error: 'Please fill in every field.' }, 400);
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || email.length > LIMITS.email) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }
  if (firstName.length > LIMITS.firstName || lastName.length > LIMITS.lastName) {
    return json({ error: 'Please shorten your name.' }, 400);
  }
  if (message.length > LIMITS.message) {
    return json({ error: `Please keep your message under ${LIMITS.message} characters.` }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    console.error('Contact form: RESEND_API_KEY or EMAIL_FROM is not set');
    return json({ error: 'Failed to send message' }, 500);
  }

  try {
    // Resend reports most failures in `error` instead of throwing
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: [CONTACT_INBOX],
      replyTo: email,
      subject: `Website message from ${firstName} ${lastName}`,
      text: [
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        `Service: ${service}`,
        '',
        message,
      ].join('\n'),
    });

    if (error) {
      console.error('Contact form: Resend rejected the email:', error.name, error.message);
      return json({ error: 'Failed to send message' }, 502);
    }
    return json({ success: true });
  } catch (err) {
    console.error('Contact form: could not reach Resend:', err);
    return json({ error: 'Failed to send message' }, 502);
  }
};

export const config: Config = {
  path: '/api/contact',
  rateLimit: {
    windowLimit: 5,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};