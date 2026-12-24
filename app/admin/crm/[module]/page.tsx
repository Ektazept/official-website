import admin from "@/util/admin-data.json";
import { notFound, redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/adminAuth';
import { isModule, MODULES } from '../modules';

type Props = { params: Promise<{ module: string }> };

export async function generateMetadata({ params }: Props) {
    const { module: id } = await params;
    if (!isModule(id)) notFound();
    return { title: `${MODULES[id]} · ${admin.crm.title}` };
}

export default async function ModulePage({ params }: Props) {
    const { module: id } = await params;
    if (!isModule(id)) notFound();
    if (!(await getAdminSession())) redirect(`/admin/login?crm=${id}`);

    return <h1>{MODULES[id]}</h1>;
}
