import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const sessionLifetime = 24 * 60 * 60;

export function adminCredentials() {
  const { ADMIN_USERNAME: username, ADMIN_PASSWORD: password, ADMIN_SESSION_SECRET: secret } = process.env;
  return username && password && secret ? { username, password, secret } : null;
}

export function signSession(credentials: NonNullable<ReturnType<typeof adminCredentials>>, expires: number) {
  const signature = createHmac('sha256', credentials.secret)
    .update(JSON.stringify([credentials.username, credentials.password, expires]))
    .digest('base64url');
  return expires + '.' + signature;
}

export async function getAdminSession() {
  const token = (await cookies()).get('adminSession')?.value;
  const credentials = adminCredentials();
  if (!token || !credentials) return null;

  const expires = Number(token.split('.')[0]);
  if (!Number.isSafeInteger(expires) || expires <= Date.now()) return null;

  const expected = Buffer.from(signSession(credentials, expires));
  const actual = Buffer.from(token);
  return actual.length === expected.length && timingSafeEqual(actual, expected)
    ? credentials.username : null;
}
