import { redirect } from 'next/navigation';

export default async function CrmIndexPage({ searchParams }: {
    searchParams: Promise<{ tab?: string }>;
}) {
    const { tab } = await searchParams;
    redirect(tab === 'overview' ? '/admin?tab=overview' : '/admin');
}
