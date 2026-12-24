'use client';

import site from "@/util/site-data.json";
import admin from "@/util/admin-data.json";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { isModule } from '../crm/modules';
import Image from 'next/image';
import Link from 'next/link';
import { DM_Sans } from 'next/font/google';
import styles from './login.module.css';

const dmSans = DM_Sans({ subsets: ['latin'] });

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || admin.login.failed);
        setLoading(false);
        return;
      }

      const crmModule = new URLSearchParams(window.location.search).get('crm');
      router.replace(crmModule && isModule(crmModule) ? `/admin/crm/${crmModule}` : '/admin');
    } catch {
      setError(admin.login.error);
      setLoading(false);
    }
  };

  return (
    <main className={`${styles.loginContainer} ${dmSans.className}`}>
      <Link href="/" className={styles.brand} aria-label={site.ui.home}>
        <Image loading="eager" src={site.brand.logoLight} alt={site.brand.name} width={160} height={31} />
      </Link>
      <div className={styles.wordmark} aria-hidden="true">
        <Image loading="eager" src={site.brand.logoLight} alt="" width={350} height={68} />
      </div>
      <div className={styles.loginBox}>
        <h1>{admin.login.title}</h1>
        
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="username">{admin.login.username}</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={admin.login.usernamePlaceholder}
              disabled={loading}
              autoComplete="username"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">{admin.login.password}</label>
            <div className={styles.password}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={admin.login.passwordPlaceholder}
                disabled={loading}
                autoComplete="current-password"
              />
              <button type="button" aria-label={showPassword ? admin.login.hide : admin.login.show}
                onClick={() => setShowPassword(value => !value)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                  {!showPassword && <path d="M3 3l18 18" />}
                </svg>
              </button>
            </div>
          </div>

          {error && <div role="alert" className={styles.error}>{error}</div>}

          <button type="submit" disabled={loading} className={styles.submitButton}>
            {loading ? admin.login.loading : admin.login.submit}
          </button>
        </form>
        <Link className={styles.back} href="/">{admin.login.back}</Link>
      </div>
    </main>
  );
}
