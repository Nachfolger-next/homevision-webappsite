import { Resend } from 'resend';

const PLACEHOLDER_KEYS = new Set(['missing_key_during_build']);

/** Returns a client only when a real API key is configured. Never falls back to a fake key. */
export function createResend(): Resend | null {
    const key = process.env.RESEND_API_KEY?.trim();
    if (!key || PLACEHOLDER_KEYS.has(key)) return null;
    return new Resend(key);
}
