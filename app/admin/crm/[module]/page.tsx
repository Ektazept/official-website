import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/adminAuth';
import { isModule, MODULES } from '../modules';
import Workspace from '../Workspace';

type Props = { searchParams: Promise<{ tab?: string }>; params: Promise<{ module: string }> };

export async function generateMetadata({ params }: Props) {
    const { module: id } = await params;
    if (!isModule(id)) notFound();
    return { title: `${MODULES[id]} · Ektazept ERP` };
}

export default async function ModulePage({ params, searchParams }: Props) {
    const { module: id } = await params;
    if (!isModule(id)) notFound();
    if (id === 'dashboard') {
        const { tab } = await searchParams;
        redirect(tab === 'overview' ? '/admin?tab=overview' : '/admin');
    }
    if (!(await getAdminSession())) redirect(`/admin/login?crm=${id}`);

    return <Workspace><h1>{MODULES[id]}</h1></Workspace>;
}
