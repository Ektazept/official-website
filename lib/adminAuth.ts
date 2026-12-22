import { cookies } from 'next/headers';

export async function getAdminSession() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('adminSession')?.value;

  if (!sessionToken) {
    return null;
  }

  try {
    // Verify token format (simple validation)
    const decoded = Buffer.from(sessionToken, 'base64').toString('utf-8');
    if (decoded.startsWith('admin:')) {
      return decoded;
    }
  } catch (error) {
    return null;
  }

  return null;
}

export function isAdminAuthenticated(session: string | null): boolean {
  return session !== null;
}
