import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/adminAuth';
import { connectDB } from '@/lib/mongodb';
import ContactMessage from '@/models/ContactMessage';
import Workspace from './crm/Workspace';
import admin from "@/util/admin-data.json";
import Dashboard from './dashboard';
import { loadNavigation } from '@/lib/navigation';

export const metadata = { title: `${admin.crm.labels.dashboard} · ${admin.crm.title}` };

export default async function AdminPage({ searchParams }: {
  searchParams: Promise<{ tab?: string }>;
}) {
  if (!(await getAdminSession())) redirect('/admin/login');

  const hidden = await loadNavigation() ?? [];
  const overview = (await searchParams).tab === 'overview';
  const messages = await loadMessages().catch((error: unknown) => {
    console.error('Inbox unavailable', error instanceof Error ? error.name : 'Unknown error');
    return null;
  });

  return (
    <Workspace hidden={hidden}>
      <Dashboard overview={overview} initialMessages={messages} />
    </Workspace>
  );
}

async function loadMessages() {
    await connectDB();
    const rows = await ContactMessage.find()
        .select('name email subject message createdAt')
        .sort({ createdAt: -1 })
        .lean();
    return rows.map(({ _id, name, email, subject, message, createdAt }) => ({
        _id: String(_id), name, email, subject, message, createdAt: createdAt?.toISOString() ?? '',
    }));
}
