'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MODULES, NAV_SECTIONS } from './modules';
import styles from './visibility.module.css';
import Workspace from './Workspace';

export default function Visibility({ initial }: { initial: string[] | null }) {
  const router = useRouter();
  const [hidden, setHidden] = useState(new Set(initial));
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const dirty = initial && (initial.length !== hidden.size || initial.some(id => !hidden.has(id)));

  function change(ids: readonly string[], visible: boolean) {
    const next = new Set(hidden);
    for (const id of ids) {
      if (visible) next.delete(id);
      else next.add(id);
    }
    setHidden(next);
    setNotice('');
  }

  async function save() {
    setSaving(true);
    try {
      const response = await fetch('/api/admin/navigation', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([...hidden]),
      });
      if (response.status === 401) return router.replace('/admin/login');
      if (!response.ok) throw new Error();
      setNotice('Saved for everyone.');
      router.refresh();
    } catch {
      setNotice('Could not save. Try again.');
    } finally {
      setSaving(false);
    }
  }

  return <Workspace hidden={[...hidden]} editing={Boolean(dirty) || saving}>
    <h1>Settings</h1>
    <div className={styles.panel}>
    <h2>Navigation visibility</h2>
    <p>Choose which sidebar modules everyone sees. Each module includes all its tabs. Empty sidebar groups disappear automatically.</p>
    {!initial && <p role="alert">Shared settings are unavailable. Check the Supabase connection and migration. <button onClick={() => router.refresh()}>Retry</button></p>}
    <fieldset disabled={saving}>
      {NAV_SECTIONS.map(({ title, items }) => {
        const editable = items.filter(id => id !== 'settings');
        const count = editable.filter(id => !hidden.has(id)).length;
        return <section key={title}>
          <label>
            <input type="checkbox" checked={count === editable.length}
              ref={node => { if (node) node.indeterminate = count > 0 && count < editable.length; }}
              onChange={event => change(editable, event.target.checked)} />
            {title} <small>{count} / {editable.length}</small>
          </label>
          <div>
            {items.map(id => <label key={id}>
              <input type="checkbox" disabled={id === 'settings'} checked={!hidden.has(id)}
                onChange={event => change([id], event.target.checked)} />
              {MODULES[id]} {id === 'settings' && <small>Always visible</small>}
            </label>)}
          </div>
        </section>;
      })}
    </fieldset>
    <footer>
      <span role="status">{notice || (dirty && 'Unsaved preview')}</span>
      <button disabled={!dirty || saving} onClick={save}>{saving ? 'Saving…' : 'Save changes'}</button>
    </footer>
    </div>
  </Workspace>;
}
