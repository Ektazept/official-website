'use client';

import siteData from "@/util/site-data.json";
import admin from "@/util/admin-data.json";
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { MODULES, NAV_SECTIONS } from './modules';
import { Figtree } from 'next/font/google';
import Icon from './Icon';
import brand from './brand.png';
import styles from './workspace.module.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

export default function CrmLayout({ children }: { children: React.ReactNode }) {
    const { module: activeModule } = useParams();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const filter = query.trim().toLowerCase();
    const sections = NAV_SECTIONS.map(({ title, items }) => ({
        title,
        items: items.filter(id => MODULES[id].toLowerCase().includes(filter)),
    })).filter(section => section.items.length);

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
                <Icon name="sidebar" /> {open ? admin.crm.close : admin.crm.modules}
            </button>
            <aside id="modules" className={open ? styles.open : undefined}>
                <Link className={styles.brand} href="/admin/crm/dashboard" onClick={close}>
                    <Image src={brand} width={30} height={30} alt="" /> {siteData.brand.name}
                </Link>
                <label>
                    <Icon name="search" size={16} />
                    <input type="search" placeholder={admin.crm.search} aria-label={admin.crm.search}
                        value={query} onChange={event => setQuery(event.target.value)} />
                </label>
                <nav aria-label={admin.crm.modules}>
                    {!sections.length && <p>{admin.crm.noResults}</p>}
                    {sections.map(({ title, items }) => (
                        <section key={title}>
                            <h2>{title}</h2>
                            {items.map(id => (
                                <Link key={id} href={`/admin/crm/${id}`} onClick={close}
                                    aria-current={activeModule === id ? 'page' : undefined}>
                                    <Icon name={id} />
                                    {MODULES[id]}
                                </Link>
                            ))}
                        </section>
                    ))}
                </nav>
            </aside>
            <main>{children}</main>
        </div>
    );
}
