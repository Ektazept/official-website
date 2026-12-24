import { getAdminSession } from '@/lib/adminAuth';
import { loadNavigation, saveNavigation } from '@/lib/navigation';
import { isModule } from '@/app/admin/crm/modules';

export async function GET() {
  if (!(await getAdminSession())) return new Response(null, { status: 401 });
  const hidden = await loadNavigation();
  if (!hidden) return new Response(null, { status: 503 });
  return Response.json(hidden, { headers: { 'Cache-Control': 'private, no-store' } });
}

export async function PUT(request: Request) {
  if (!(await getAdminSession())) return new Response(null, { status: 401 });
  const hidden = await request.json().catch(() => null);
  if (!Array.isArray(hidden) || !hidden.every(id =>
    typeof id === 'string' && id !== 'settings' && isModule(id)
  )) return new Response(null, { status: 400 });

  try {
    await saveNavigation([...new Set<string>(hidden)]);
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
