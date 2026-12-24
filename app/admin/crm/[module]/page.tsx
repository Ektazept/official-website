import admin from "@/util/admin-data.json";
import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/adminAuth';
import { isModule, MODULES } from '../modules';
import Workspace from '../Workspace';
import Visibility from '../Visibility';
import { loadNavigation } from '@/lib/navigation';

type Props = { searchParams: Promise<{ tab?: string }>; params: Promise<{ module: string }> };

export async function generateMetadata({ params }: Props) {
    const { module: id } = await params;
    if (!isModule(id)) notFound();
    return { title: `${MODULES[id]} · ${admin.crm.title}` };
}

export default async function ModulePage({ params, searchParams }: Props) {
    const { module: id } = await params;
    if (!isModule(id)) notFound();
    if (id === 'dashboard') {
        const { tab } = await searchParams;
        redirect(tab === 'overview' ? '/admin?tab=overview' : '/admin');
    }
    if (!(await getAdminSession())) redirect(`/admin/login?crm=${id}`);

    const hidden = await loadNavigation();
    if (id === 'settings') return <Visibility key={JSON.stringify(hidden)} initial={hidden} />;
    return <Workspace hidden={hidden ?? []}>
        <h1>{MODULES[id]}</h1>
    </Workspace>;
}
