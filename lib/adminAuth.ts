import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const sessionSeconds = 24 * 60 * 60;

function signature(expires: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error('Missing ADMIN_SESSION_SECRET');
  return createHmac('sha256', secret)
    .update(JSON.stringify([process.env.ADMIN_USERNAME, process.env.ADMIN_PASSWORD, expires]))
    .digest();
}

export function createAdminSession() {
  const expires = String(Date.now() + sessionSeconds * 1000);
  return `${expires}.${signature(expires).toString('base64url')}`;
}

export async function getAdminSession() {
  const token = (await cookies()).get('adminSession')?.value;
  if (!token || !process.env.ADMIN_SESSION_SECRET) return null;

  const [expires, encoded, extra] = token.split('.');
  if (extra !== undefined || !encoded || !/^\d+$/.test(expires) || Number(expires) <= Date.now()) {
    return null;
  }

  const expected = signature(expires);
  const actual = Buffer.from(encoded, 'base64url');
  return actual.length === expected.length && timingSafeEqual(actual, expected)
    ? process.env.ADMIN_USERNAME
    : null;
}
