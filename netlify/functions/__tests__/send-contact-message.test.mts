import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createMockRequest, parseResponseJson } from './test-utils';

const send = vi.hoisted(() => vi.fn());
vi.mock('resend', () => ({
  Resend: class {
    emails = { send };
  },
}));

import handler from '../send-contact-message.mts';

const valid = {
  firstName: 'Robin',
  lastName: 'Lee',
  email: 'robin@example.com',
  service: 'teams',
  message: 'Hello there',
};

const post = (body: unknown) => handler(createMockRequest({ method: 'POST', body }));

describe('send-contact-message', () => {
  beforeEach(() => {
    process.env.RESEND_API_KEY = 're_test';
    process.env.EMAIL_FROM = 'site@example.com';
    send.mockReset();
    send.mockResolvedValue({ data: { id: '1' }, error: null });
  });

  afterEach(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.EMAIL_FROM;
  });

  it('emails the inbox with the sender as reply-to', async () => {
    const res = await post(valid);
    expect(res.status).toBe(200);
    const mail = send.mock.calls[0][0];
    expect(mail.to).toEqual(['contact@tagmeconnections.com']);
    expect(mail.from).toBe('site@example.com');
    expect(mail.replyTo).toBe('robin@example.com');
    expect(mail.subject).toBe('Website message from Robin Lee');
    expect(mail.text).toContain('Service: Teams');
    expect(mail.text).toContain('Hello there');
  });

  it('rejects other methods', async () => {
    const res = await handler(createMockRequest({ method: 'GET' }));
    expect(res.status).toBe(405);
  });

  it('rejects missing, invalid and oversized fields without sending', async () => {
    const bad = [
      null,
      { ...valid, message: '   ' },
      { ...valid, email: 'not-an-email' },
      { ...valid, email: 'a@example.com, b@example.com' },
      { ...valid, service: 'other' },
      { ...valid, message: 'x'.repeat(5001) },
    ];
    for (const body of bad) {
      expect((await post(body)).status).toBe(400);
    }
    expect(send.mock.calls.length).toBe(0);
  });

  it('keeps line breaks out of the subject', async () => {
    await post({ ...valid, firstName: 'Robin\r\nBcc: x@example.com' });
    expect(send.mock.calls[0][0].subject).toBe('Website message from Robin Bcc: x@example.com Lee');
  });

  it('quietly drops bot submissions', async () => {
    const res = await post({ ...valid, fax: '555' });
    expect(res.status).toBe(200);
    expect(send.mock.calls.length).toBe(0);
  });

  it('reports a failure when Resend returns an error, throws, or is not set up', async () => {
    send.mockResolvedValue({ data: null, error: { name: 'validation_error', message: 'no' } });
    const res = await post(valid);
    expect(res.status).toBe(502);
    expect((await parseResponseJson(res)).error).toBe('Failed to send message');

    send.mockRejectedValue(new Error('offline'));
    expect((await post(valid)).status).toBe(502);

    delete process.env.RESEND_API_KEY;
    expect((await post(valid)).status).toBe(500);
  });
});