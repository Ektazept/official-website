import 'server-only';
import { isModule } from '@/app/admin/crm/modules';

async function navigationRequest(hidden?: string[]) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error('Missing Supabase configuration');
  const saving = hidden !== undefined;
  const query = saving ? 'on_conflict=singleton' : 'select=hidden&singleton=eq.true';
  const response = await fetch(new URL('/rest/v1/crm_navigation?' + query, url), {
    method: saving ? 'POST' : 'GET',
    cache: 'no-store',
    redirect: 'error',
    headers: {
      apikey: key,
      'Content-Type': 'application/json',
      ...(saving ? { Prefer: 'resolution=merge-duplicates,return=minimal' } : {}),
    },
    body: saving ? JSON.stringify({ singleton: true, hidden }) : undefined,
  });
  if (!response.ok) throw new Error('Navigation request failed: ' + response.status);
  return response;
}

export async function loadNavigation(): Promise<string[] | null> {
  try {
    const [row] = await (await navigationRequest()).json();
    return (row?.hidden ?? []).filter((id: string) => isModule(id) && id !== 'settings');
  } catch {
    return null;
  }
}

export async function saveNavigation(hidden: string[]) {
  await navigationRequest(hidden);
}
