'use client';

import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { dashboard as copy } from '@/util/admin-data.json';
import { pageData } from '@/util/contact-data.json';
import styles from './dashboard.module.css';

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

function subjectLabel(id: string) {
  return pageData.form.subjects.find(item => item.id === id)?.label || id || copy.other;
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC',
});

function received(date: string) {
  return date ? dateFormat.format(new Date(date)) + ' UTC' : copy.unknownDate;
}

export default function AdminDashboard({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const refresh = () => {
      if (!document.hidden) startTransition(() => router.refresh());
    };
    const interval = window.setInterval(refresh, 30000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [router]);

  const term = query.trim().toLowerCase();
  const results = messages.filter(item =>
    (!subject || item.subject === subject) &&
    [item.name, item.email, subjectLabel(item.subject), item.message]
      .some(value => value.toLowerCase().includes(term))
  );
  const selected = results.find(item => item._id === selectedId);
  const current = selected ?? results[0];
  const subjects = Array.from(new Set(messages.map(item => item.subject)));
  if (subject && !subjects.includes(subject)) subjects.push(subject);

  async function logout() {
    try {
      const response = await fetch('/api/admin/auth', { method: 'DELETE' });
      if (!response.ok) throw new Error();
      window.location.replace('/admin/login');
    } catch {
      setError(copy.logoutFailed);
    }
  }

  async function deleteMessage(id: string) {
    if (!window.confirm(copy.confirmDelete)) return;
    setDeleting(true);
    setError('');
    try {
      const response = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
      if (response.status === 401) return window.location.replace('/admin/login');
      if (!response.ok && response.status !== 404) throw new Error();
      setSelectedId(value => value === id ? '' : value);
      startTransition(() => router.refresh());
    } catch {
      setError(copy.deleteFailed);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <div className="eyebrow">{copy.subtitle}</div>
          <h1>{copy.title} <span>{messages.length}</span></h1>
        </div>
        <button disabled={pending} onClick={() => startTransition(() => router.refresh())}>
          {pending ? copy.refreshing : copy.refresh}
        </button>
        <button onClick={logout}>{copy.signOut}</button>
      </header>
      {error && <div role="alert" className={styles.error}>{error}</div>}
      <div className={styles.workspace} data-reading={!!selected}>
        <aside className={styles.inbox}>
          <div className={styles.filters}>
            <input type="search" placeholder={copy.search} aria-label={copy.search}
              value={query} onChange={e => { setQuery(e.target.value); setSelectedId(''); }} />
            <select aria-label={copy.subject} value={subject}
              onChange={e => { setSubject(e.target.value); setSelectedId(''); }}>
              <option value="">{copy.all}</option>
              {subjects.map(id => (
                <option key={id} value={id}>{subjectLabel(id)} ({messages.filter(m => m.subject === id).length})</option>
              ))}
            </select>
          </div>
          <div className={styles.list}>
            {results.map(item => (
              <button key={item._id} data-message aria-current={item === current}
                onClick={() => setSelectedId(item._id)}>
                <strong>{item.name}</strong>
                <span>{subjectLabel(item.subject)}</span>
                <span>{item.message}</span>
                <time dateTime={item.createdAt}>{received(item.createdAt)}</time>
              </button>
            ))}
            {!results.length && (
              <div className={styles.empty}>
                {messages.length ? copy.empty : copy.noMessages}
                {(query || subject) && (
                  <button onClick={() => { setQuery(''); setSubject(''); }}>{copy.clear}</button>
                )}
              </div>
            )}
          </div>
        </aside>
        {current ? (
          <article key={current._id} className={styles.reader}>
            <button className={styles.back} onClick={() => setSelectedId('')}>← {copy.back}</button>
            <div className={styles.sender}>
              <span aria-hidden="true">{current.name.charAt(0).toUpperCase()}</span>
              <div>
                <strong>{current.name}</strong>
                <a href={`mailto:${current.email}`}>{current.email}</a>
              </div>
            </div>
            <h2>{subjectLabel(current.subject)}</h2>
            <time dateTime={current.createdAt}>{copy.received} {received(current.createdAt)}</time>
            <p>{current.message}</p>
            <div className={styles.actions}>
              <a className="button" href={`mailto:${current.email}?subject=${encodeURIComponent(subjectLabel(current.subject))}`}>
                {copy.reply} ↗
              </a>
              <button disabled={deleting || pending} onClick={() => deleteMessage(current._id)}>
                {deleting ? copy.deleting : copy.delete}
              </button>
            </div>
          </article>
        ) : <div className={styles.empty}>{messages.length ? copy.empty : copy.noMessages}</div>}
      </div>
    </main>
  );
}
