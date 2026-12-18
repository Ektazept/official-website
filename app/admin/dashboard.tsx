'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import styles from './dashboard.module.css';

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface DashboardProps {
  initialMessages: ContactMessage[];
}

export default function AdminDashboard({ initialMessages }: DashboardProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogout = async () => {
    try {
      // Call logout endpoint to clear session cookie server-side
      await fetch('/api/admin/auth', {
        method: 'GET',
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Redirect to login after logout
      router.push('/admin/login');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/admin/messages/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete message');
      }

      setMessages(messages.filter(msg => msg._id !== id));
      setSelectedMessage(null);
    } catch (error) {
      console.error('Delete failed:', error);
      alert('Failed to delete message');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSubjectLabel = (subjectId: string) => {
    const subjectMap: { [key: string]: string } = {
      'project': 'Project Enquiry',
      'web-design': 'Web Design & Development',
      'software': 'Custom Software',
      'it-support': 'IT Support & Security',
      'partnership': 'Partnership',
    };
    return subjectMap[subjectId] || 'Other';
  };

  const getSubjectColor = (subjectId: string) => {
    const colorMap: { [key: string]: string } = {
      'project': '#3b82f6',
      'web-design': '#8b5cf6',
      'software': '#ec4899',
      'it-support': '#14b8a6',
      'partnership': '#f59e0b',
    };
    return colorMap[subjectId] || '#6366f1';
  };

  const filteredMessages = messages.filter(msg =>
    msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate statistics
  const stats = useMemo(() => {
    const subjectCounts: { [key: string]: number } = {};
    messages.forEach(msg => {
      subjectCounts[msg.subject] = (subjectCounts[msg.subject] || 0) + 1;
    });

    const totalMessages = messages.length;
    const unreadMessages = filteredMessages.length;
    
    const latestMessage = messages[0];
    const latestDate = latestMessage ? new Date(latestMessage.createdAt) : null;

    return { subjectCounts, totalMessages, unreadMessages, latestDate };
  }, [messages, filteredMessages]);

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <h1>Message Hub</h1>
            <p className={styles.subtitle}>Manage contact inquiries</p>
          </div>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Sidebar - Message List */}
        <aside className={styles.sidebar}>
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Search messages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          {filteredMessages.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No messages found</p>
            </div>
          ) : (
            <div className={styles.messageList}>
              {filteredMessages.map((msg) => (
                <div
                  key={msg._id}
                  className={`${styles.messageItem} ${
                    selectedMessage?._id === msg._id ? styles.selected : ''
                  }`}
                  onClick={() => setSelectedMessage(msg)}
                >
                  <div className={styles.messageItemHeader}>
                    <h3>{msg.name}</h3>
                    <span
                      className={styles.subjectBadge}
                      style={{ backgroundColor: getSubjectColor(msg.subject) }}
                    >
                      {(getSubjectLabel(msg.subject) || 'Other').split(' ')[0]}
                    </span>
                  </div>
                  <p className={styles.email}>{msg.email}</p>
                  <p className={styles.preview}>{msg.message.substring(0, 50)}...</p>
                  <p className={styles.date}>{formatDate(msg.createdAt)}</p>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Main Area - Message Detail */}
        <main className={styles.mainArea}>
          {selectedMessage ? (
            <div className={styles.messageDetail}>
              <div className={styles.detailHeader}>
                <div className={styles.detailTitleSection}>
                  <h2>{selectedMessage.name}</h2>
                  <span
                    className={styles.subjectBadgeLarge}
                    style={{ backgroundColor: getSubjectColor(selectedMessage.subject) }}
                  >
                    {getSubjectLabel(selectedMessage.subject)}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(selectedMessage._id)}
                  disabled={loading}
                  className={styles.deleteButton}
                >
                  {loading ? 'Deleting...' : 'Delete'}
                </button>
              </div>

              <div className={styles.metadata}>
                <div className={styles.metaItem}>
                  <label>From</label>
                  <p>{selectedMessage.name}</p>
                </div>
                <div className={styles.metaItem}>
                  <label>Email</label>
                  <p>
                    <a href={`mailto:${selectedMessage.email}`}>
                      {selectedMessage.email}
                    </a>
                  </p>
                </div>
                <div className={styles.metaItem}>
                  <label>Subject</label>
                  <p>{getSubjectLabel(selectedMessage.subject)}</p>
                </div>
                <div className={styles.metaItem}>
                  <label>Received</label>
                  <p>{formatDate(selectedMessage.createdAt)}</p>
                </div>
              </div>

              <div className={styles.messageContent}>
                <label>Message</label>
                <div className={styles.messageText}>
                  {selectedMessage.message}
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.emptyDetail}>
              <div className={styles.emptyIcon}>📬</div>
              <h3>No message selected</h3>
              <p>Select a message from the list to view details</p>
            </div>
          )}
        </main>

        {/* Right Panel - Statistics & Insights */}
        <aside className={styles.rightPanel}>
          <div className={styles.statsContainer}>
            {/* Stats Cards */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statIcon}>📊</div>
                <div className={styles.statContent}>
                  <p className={styles.statLabel}>Total Messages</p>
                  <p className={styles.statValue}>{stats.totalMessages}</p>
                </div>
              </div>

              <div className={styles.statCard}>
                <div className={styles.statIcon}>🔍</div>
                <div className={styles.statContent}>
                  <p className={styles.statLabel}>Filtered</p>
                  <p className={styles.statValue}>{stats.unreadMessages}</p>
                </div>
              </div>

              <div className={styles.statCard}>
                <div className={styles.statIcon}>⏰</div>
                <div className={styles.statContent}>
                  <p className={styles.statLabel}>Latest</p>
                  <p className={styles.statValue}>{stats.latestDate ? stats.latestDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—'}</p>
                </div>
              </div>
            </div>

            {/* Subject Breakdown */}
            <div className={styles.section}>
              <h3>Subject Breakdown</h3>
              <div className={styles.subjectBreakdown}>
                {Object.entries(stats.subjectCounts).map(([subject, count]) => (
                  <div key={subject} className={styles.breakdownItem}>
                    <div className={styles.breakdownLabel}>
                      <span
                        className={styles.colorDot}
                        style={{ backgroundColor: getSubjectColor(subject) }}
                      ></span>
                      <span>{getSubjectLabel(subject)}</span>
                    </div>
                    <div className={styles.breakdownBar}>
                      <div
                        className={styles.breakdownFill}
                        style={{
                          width: `${(count / stats.totalMessages) * 100}%`,
                          backgroundColor: getSubjectColor(subject),
                        }}
                      ></div>
                    </div>
                    <span className={styles.breakdownCount}>{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className={styles.section}>
              <h3>Quick Actions</h3>
              <div className={styles.quickActions}>
                <button className={styles.actionButton} onClick={() => setSearchTerm('')}>
                  <span>🔄</span> Clear Filter
                </button>
                <button className={styles.actionButton} onClick={() => alert('Export feature coming soon!')}>
                  <span>📥</span> Export Data
                </button>
              </div>
            </div>

            {/* Info Box */}
            <div className={styles.infoBox}>
              <p className={styles.infoTitle}>💡 Tip</p>
              <p className={styles.infoText}>Use search to filter messages by name or email. Click on any message to view full details.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
