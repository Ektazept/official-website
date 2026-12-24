'use client';

import { crm } from "@/util/admin-data.json";
import { brand as siteBrand } from "@/util/site-data.json";
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MODULES, NAV_SECTIONS } from './modules';
import { Figtree } from 'next/font/google';
import Icon from './Icon';
import brand from './brand.png';
import styles from './workspace.module.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

export default function Workspace({ children, hidden, editing = false }: {
    children: React.ReactNode; hidden: string[]; editing?: boolean;
}) {
    const router = useRouter();
    const snapshot = JSON.stringify(hidden);
    useEffect(() => {
        if (editing) return;
        const controller = new AbortController();
        async function sync() {
            if (document.hidden) return;
            try {
                const response = await fetch('/api/admin/navigation', {
                    cache: 'no-store', signal: controller.signal,
                });
                if (response.ok && JSON.stringify(await response.json()) !== snapshot) router.refresh();
            } catch {
                // Keep the current menu while offline.
            }
        }
        const timer = window.setInterval(sync, 15000);
        window.addEventListener('focus', sync);
        return () => {
            controller.abort();
            window.clearInterval(timer);
            window.removeEventListener('focus', sync);
        };
    }, [editing, router, snapshot]);
    const { module: activeModule = 'dashboard' } = useParams();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const filter = query.trim().toLowerCase();
    const visible = new Set(NAV_SECTIONS.flatMap(({ items }) =>
        items.filter(id => !hidden.includes(id) && MODULES[id].toLowerCase().includes(filter))
    ));

    function close() {
        setOpen(false);
        setQuery('');
    }

    return (
        <div className={`${styles.shell} ${figtree.variable}`} onKeyDown={event => {
            if (event.key === 'Escape') close();
        }}>
            <button className={styles.toggle} aria-expanded={open} aria-controls="modules"
                onClick={() => setOpen(!open)}>
                <Icon name="sidebar" /> {open ? crm.close : crm.modules}
            </button>
            <aside id="modules" className={open ? styles.open : undefined}>
                <Link className={styles.brand} href="/admin" onClick={close}>
                    <Image src={brand} width={30} height={30} alt="" /> {siteBrand.name}
                </Link>
                <label>
                    <Icon name="search" size={16} />
                    <input type="search" placeholder={crm.search} aria-label={crm.search}
                        value={query} onChange={event => setQuery(event.target.value)} />
                </label>
                <nav aria-label={crm.modules}>
                    {!visible.size && <p>{crm.noResults}</p>}
                    {NAV_SECTIONS.map(({ title, items }) => (
                        <section key={title}>
                            <div className={styles.row} inert={!items.some(id => visible.has(id))}>
                                <div><h2>{title}</h2></div>
                            </div>
                            {items.map(id => (
                              <div key={id} className={styles.row} inert={!visible.has(id)}>
                               <div>
                                <Link href={id === 'dashboard' ? '/admin' : `/admin/crm/${id}`} onClick={close}
                                    aria-current={activeModule === id ? 'page' : undefined}>
                                    <Icon name={id} />
                                    {MODULES[id]}
                                </Link>
                               </div>
                              </div>
                            ))}
                        </section>
                    ))}
                </nav>
            </aside>
            <main>{children}</main>
        </div>
    );
}
