'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import contact from '@/util/contact-data.json';
import Icon from './crm/Icon';
import styles from './dashboard.module.css';

type Inquiry = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
};

const dashboard = '/admin';
const subjects = new Map(contact.pageData.form.subjects.map(item => [item.id, item.label]));
const topic = (item: Inquiry) => subjects.get(item.subject) || item.subject;
const date = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium', timeZone: 'Asia/Colombo',
});

export default function Dashboard({ initialMessages, overview }: {
  initialMessages: Inquiry[] | null;
  overview: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string>();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const messages = initialMessages ?? [];
  const filter = query.trim().toLowerCase();
  const results = messages.filter(item =>
    [item.name, item.email, topic(item), item.message].some(value => value.toLowerCase().includes(filter))
  );
  const current = results.find(item => item.id === selected) ?? results[0];
  const counts = new Map<string, number>();
  for (const item of messages) counts.set(topic(item), (counts.get(topic(item)) ?? 0) + 1);

  async function logout() {
    try {
      const response = await fetch('/api/admin/auth', { cache: 'no-store' });
      if (!response.ok) throw new Error();
      window.location.replace('/admin/login');
    } catch {
      setError('Could not sign out. Please try again.');
    }
  }

  async function remove(item: Inquiry) {
    if (!confirm(`Delete the message from ${item.name}? This cannot be undone.`)) return;
    setDeleting(true);
    setError('');
    try {
      const response = await fetch(`/api/admin/messages/${item.id}`, { method: 'DELETE' });
      if (response.status === 401) return router.replace('/admin/login');
      if (!response.ok && response.status !== 404) throw new Error();
      setSelected(undefined);
      router.refresh();
    } catch {
      setError('Could not delete this message. Please try again.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className={styles.dashboard}>
      <header>
        <h1>Dashboard</h1>
        <button onClick={logout}>Sign out</button>
      </header>
      <nav aria-label="Dashboard">
        <Link href={dashboard + '?tab=overview'} aria-current={overview ? 'page' : undefined}>Overview</Link>
        <Link href={dashboard + '?tab=messages'} aria-current={!overview ? 'page' : undefined}>
          Messages {initialMessages && <span>{messages.length}</span>}
        </Link>
      </nav>
      {error && <p role="alert">{error}</p>}
      {!initialMessages ? (
        <div className={styles.empty}>Could not load messages. <button onClick={() => router.refresh()}>Retry</button></div>
      ) : overview ? (
        <section className={styles.overview}>
          <h2>Contact inquiries</h2>
          <p>{messages.length} total{messages.length > 0 && ' · Latest on ' + date.format(new Date(messages[0].createdAt))}</p>
          {Array.from(counts).sort((a, b) => b[1] - a[1]).map(([label, count]) => (
            <div key={label}>
              <span>{label}</span>
              <meter min={0} max={messages.length} value={count} aria-label={label} />
              <strong>{count}</strong>
            </div>
          ))}
        </section>
      ) : (
        <div className={styles.inbox} data-reading={Boolean(selected && current)}>
          <section aria-label="Contact messages" className={styles.list}>
            <label>
              <Icon name="search" size={16} />
              <input type="search" aria-label="Search messages" placeholder="Search messages"
                value={query} onChange={event => { setQuery(event.target.value); setSelected(undefined); }} />
            </label>
            {filter && <div className={styles.matches}>
              <span role="status">{results.length} of {messages.length} messages</span>
              <button onClick={() => setQuery('')}>Clear</button>
            </div>}
            {results.map(item => (
              <button key={item.id} className={styles.row} aria-current={current.id === item.id ? 'true' : undefined}
                onClick={() => setSelected(item.id)}>
                <span><strong>{item.name}</strong><time dateTime={item.createdAt}>{date.format(new Date(item.createdAt))}</time></span>
                <span>{topic(item)}</span>
                <span>{item.message}</span>
              </button>
            ))}
            {!current && <p className={styles.empty}>{filter ? 'No matching messages' : 'No messages yet'}</p>}
          </section>
          {current && (
            <article key={current.id} className={styles.reader} aria-label="Message">
              <button className={styles.back} onClick={() => setSelected(undefined)}>← All messages</button>
              <h2>{topic(current)}</h2>
              <div className={styles.sender}>
                <strong>{current.name}</strong>
                <time dateTime={current.createdAt}>{new Date(current.createdAt).toLocaleString('en', {
                  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Colombo',
                })} (Sri Lanka)</time>
              </div>
              <a href={`mailto:${current.email}`}>{current.email}</a>
              <p>{current.message}</p>
              <footer>
                <a href={`mailto:${current.email}?subject=${encodeURIComponent('Re: ' + topic(current))}`}>Reply by email</a>
                <button disabled={deleting} onClick={() => remove(current)}>{deleting ? 'Deleting…' : 'Delete'}</button>
              </footer>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
