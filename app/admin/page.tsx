import admin from "@/util/admin-data.json";
import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import { connectDB } from '@/lib/mongodb';
import ContactMessage from '@/models/ContactMessage';
import Link from "next/link";
import styles from './admin.module.css';
import AdminDashboard from './dashboard';

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    redirect('/admin/login');
  }

  let serializedMessages;
  try {
    await connectDB();
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean<{
      _id: unknown;
      name: string;
      email: string;
      subject: string;
      message: string;
      createdAt: Date;
    }[]>();
    serializedMessages = messages.map(({ _id, createdAt, name, email, subject, message }) => ({
      _id: String(_id), createdAt: createdAt?.toISOString() ?? '', name, email, subject, message,
    }));
  } catch (error) {
    console.error('Failed to fetch messages:', error);
  }

  return (
    <div className={styles.container}>
      {serializedMessages ? (
        <div className={styles.content}>
          <AdminDashboard messages={serializedMessages} />
        </div>
      ) : (
        <div className={styles.error}>
          <h1>{admin.error.title}</h1>
          <p>{admin.error.load}</p>
          <Link prefetch={false} href="/admin" className="button">{admin.dashboard.retry}</Link>
        </div>
      )}
    </div>
  );
}
