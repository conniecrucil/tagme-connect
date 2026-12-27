import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createMockRequest, parseResponseJson } from './test-utils';

const send = vi.hoisted(() => vi.fn());
vi.mock('resend', () => ({
  Resend: class {
    emails = { send };
  },
}));

import handler from '../send-card-request.mts';

const designUrl = 'https://files.example.com/bucket/user-logos/0b0f7a52-6a53-4a3c-9d0f-0c4b1a8e2f11.zip';
const valid = {
  name: 'Robin Lee',
  email: 'robin@example.com',
  phone: '250-555-0100',
  cardType: 'core',
  quantity: 2,
  message: 'Blue please',
  designUrl,
};

const post = (body: unknown) => handler(createMockRequest({ method: 'POST', body }));

describe('send-card-request', () => {
  beforeEach(() => {
    vi.stubEnv('RESEND_API_KEY', 're_test');
    vi.stubEnv('EMAIL_FROM', 'site@example.com');
    vi.stubEnv('VITE_AWS_S3_BUCKET_URL', 'https://files.example.com/bucket');
    send.mockReset();
    send.mockResolvedValue({ data: { id: '1' }, error: null });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('emails the inbox with every detail and the customer as reply-to', async () => {
    const res = await post(valid);
    expect(res.status).toBe(200);
    const mail = send.mock.calls[0][0];
    expect(mail.to).toEqual(['contact@tagmeconnections.com']);
    expect(mail.replyTo).toBe('robin@example.com');
    expect(mail.subject).toBe('New card request: Robin Lee - TAG Core Card');
    for (const text of ['250-555-0100', 'Quantity: 2', '$114.00 CAD', 'Blue please', designUrl]) {
      expect(mail.text).toContain(text);
    }
  });

  it('makes the design link clickable when the storage address has no protocol', async () => {
    vi.stubEnv('VITE_AWS_S3_BUCKET_URL', 'files.example.com/bucket');
    const res = await post({ ...valid, designUrl: designUrl.replace('https://', '') });
    expect(res.status).toBe(200);
    expect(send.mock.calls[0][0].text).toContain(`: ${designUrl}`);
  });

  it('accepts a request with only the required fields', async () => {
    const res = await post({ name: 'Robin', email: 'robin@example.com', cardType: 'basic', quantity: 1 });
    expect(res.status).toBe(200);
    expect(send.mock.calls[0][0].text).toContain('Phone: Not provided');
  });

  it('rejects other methods', async () => {
    expect((await handler(createMockRequest({ method: 'GET' }))).status).toBe(405);
  });

  it('rejects invalid fields without sending', async () => {
    const bad = [
      null,
      { ...valid, name: ' ' },
      { ...valid, email: 'not-an-email' },
      { ...valid, email: 'a@example.com, b@example.com' },
      { ...valid, cardType: 'other' },
      { ...valid, cardType: 'constructor' },
      { ...valid, quantity: 0 },
      { ...valid, quantity: 1.5 },
      { ...valid, quantity: 'lots' },
      { ...valid, message: 'x'.repeat(5001) },
      { ...valid, designUrl: 'https://elsewhere.example.com/file.zip' },
      { ...valid, designUrl: 'https://files.example.com/bucket/user-logos/../other.zip' },
    ];
    for (const body of bad) {
      expect((await post(body)).status).toBe(400);
    }
    expect(send).not.toHaveBeenCalled();
  });

  it('keeps line breaks out of the subject', async () => {
    await post({ ...valid, name: 'Robin\r\nBcc: x@example.com' });
    expect(send.mock.calls[0][0].subject).toBe('New card request: Robin Bcc: x@example.com - TAG Core Card');
  });

  it('quietly drops bot submissions', async () => {
    expect((await post({ ...valid, fax: '555' })).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  it('reports a failure when Resend returns an error, throws, or is not set up', async () => {
    send.mockResolvedValue({ data: null, error: { name: 'validation_error', message: 'no' } });
    const res = await post(valid);
    expect(res.status).toBe(502);
    expect((await parseResponseJson(res)).error).toBe('Failed to send request');

    send.mockRejectedValue(new Error('offline'));
    expect((await post(valid)).status).toBe(502);

    vi.stubEnv('RESEND_API_KEY', '');
    expect((await post(valid)).status).toBe(500);
  });
});
