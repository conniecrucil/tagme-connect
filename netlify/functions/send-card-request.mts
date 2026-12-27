import { Resend } from 'resend';
import type { Config } from '@netlify/functions';
import { CARD_PRICES } from '../../app/lib/pricing';

const CONTACT_INBOX = 'contact@tagmeconnections.com';

const CARD_TYPES: Record<string, { name: string; price: number }> = {
  basic: { name: 'TAG Basic Card', price: CARD_PRICES.basic },
  core: { name: 'TAG Core Card', price: CARD_PRICES.core },
};

const LIMITS = { name: 200, email: 254, phone: 50, quantity: 1000, message: 5000 };

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Keeps short fields on one line, since the name is used in the email subject. */
function singleLine(value: unknown): string {
  return clean(value).replace(/\s+/g, ' ');
}

/** Only accepts files stored by upload-logo-zip, so nobody can put another link in the email. */
function isUploadedDesign(url: string): boolean {
  const prefix = `${process.env.VITE_AWS_S3_BUCKET_URL}/user-logos/`;
  return url.startsWith(prefix) && /^[0-9a-f-]{36}\.zip$/.test(url.slice(prefix.length));
}

/** The storage address may be set without https://, which would leave the link unclickable. */
function withProtocol(url: string): string {
  return /^https?:\/\//.test(url) ? url : `https://${url}`;
}

/**
 * Emails a card request to the TagMe inbox.
 * Replying to that email replies to the customer, so the payment link can be sent from there.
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

  const name = singleLine(body.name);
  const email = clean(body.email);
  const phone = singleLine(body.phone);
  const cardTypeKey = clean(body.cardType);
  const card = Object.hasOwn(CARD_TYPES, cardTypeKey) ? CARD_TYPES[cardTypeKey] : undefined;
  const quantity = Number(body.quantity);
  const message = clean(body.message);
  const designUrl = clean(body.designUrl);

  if (!name || !email) {
    return json({ error: 'Please fill in your name and email.' }, 400);
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || email.length > LIMITS.email) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }
  if (name.length > LIMITS.name) {
    return json({ error: 'Please shorten your name.' }, 400);
  }
  if (phone.length > LIMITS.phone) {
    return json({ error: 'Please enter a valid phone number.' }, 400);
  }
  if (!card) {
    return json({ error: 'Please choose a card type.' }, 400);
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > LIMITS.quantity) {
    return json({ error: `Please enter a quantity between 1 and ${LIMITS.quantity}.` }, 400);
  }
  if (message.length > LIMITS.message) {
    return json({ error: `Please keep your message under ${LIMITS.message} characters.` }, 400);
  }
  if (designUrl && !isUploadedDesign(designUrl)) {
    return json({ error: 'Please upload your card design again.' }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    console.error('Card request: RESEND_API_KEY or EMAIL_FROM is not set');
    return json({ error: 'Failed to send request' }, 500);
  }

  try {
    // Resend reports most failures in `error` instead of throwing
    const { data, error } = await new Resend(apiKey).emails.send({
      from,
      to: [CONTACT_INBOX],
      replyTo: email,
      subject: `New card request: ${name} - ${card.name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Card type: ${card.name}`,
        `Quantity: ${quantity}`,
        `Total at listed price: $${(card.price * quantity).toFixed(2)} CAD`,
        `Card design (zip download): ${designUrl ? withProtocol(designUrl) : 'Not provided'}`,
        '',
        'Message:',
        message || 'None',
        '',
        'Reply to this email to send the customer their payment link.',
      ].join('\n'),
    });

    if (error) {
      console.error('Card request: Resend rejected the email:', error.name, error.message);
      return json({ error: 'Failed to send request' }, 502);
    }
    console.log('Card request: email sent', data?.id);
    return json({ success: true });
  } catch (err) {
    console.error('Card request: could not reach Resend:', err);
    return json({ error: 'Failed to send request' }, 502);
  }
};

export const config: Config = {
  path: '/api/card-request',
  rateLimit: {
    windowLimit: 5,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
