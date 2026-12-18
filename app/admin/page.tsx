import { getAdminSession } from '@/lib/adminAuth';
import { redirect } from 'next/navigation';
import { connectDB } from '@/lib/mongodb';
import ContactMessage from '@/models/ContactMessage';
import NetworkBackground from '@/components/network-background/network-background';
import styles from './admin.module.css';
import AdminDashboard from './dashboard';

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    redirect('/admin/login');
  }

  try {
    await connectDB();
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    
    const serializedMessages = messages.map((msg: any) => ({
      ...msg,
      _id: msg._id.toString(),
      createdAt: msg.createdAt.toISOString(),
    }));

    return (
      <div className={styles.container}>
        <NetworkBackground
          id="admin-bg"
          color={0x1688ff}
          backgroundColor={0xf8fafc}
          points={9}
          maxDistance={21}
          spacing={18}
        />
        <div className={styles.content}>
          <AdminDashboard initialMessages={serializedMessages} />
        </div>
      </div>
    );
  } catch (error) {
    console.error('Failed to fetch messages:', error);
    return (
      <div className={styles.container}>
        <NetworkBackground
          id="admin-error-bg"
          color={0x1688ff}
          backgroundColor={0xf8fafc}
          points={9}
          maxDistance={21}
          spacing={18}
        />
        <div className={styles.error}>
          <h1>Error</h1>
          <p>Failed to load messages. Please try again.</p>
        </div>
      </div>
    );
  }
}
