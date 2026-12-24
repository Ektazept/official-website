'use client';

import admin from "@/util/admin-data.json";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { isModule } from '../crm/modules';
import NetworkBackground from '@/components/network-background/network-background';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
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
    <div className={styles.loginContainer}>
      <NetworkBackground
        id="login-bg"
        color={0x1688ff}
        backgroundColor={0xf8fafc}
        points={9}
        maxDistance={21}
        spacing={18}
      />
      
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
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={admin.login.passwordPlaceholder}
              disabled={loading}
              autoComplete="current-password"
            />
          </div>

          {error && <div role="alert" className={styles.error}>{error}</div>}

          <button type="submit" disabled={loading} className={styles.submitButton}>
            {loading ? admin.login.loading : admin.login.submit}
          </button>
        </form>
      </div>
    </div>
  );
}
