import { notFound } from "next/navigation";
import Link from "next/link";
import Detail, { Checklist } from "@/components/listing/detail";
import ServiceIcon from "@/components/service-icon/service-icon";
import { services } from "@/util/services-data.json";

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <Detail
      section="Services"
      label="Our services"
      title={service.title}
      description={service.fullDescription}
      icon={<ServiceIcon name={service.icon} size={56} />}
      action={<Link href="/contact" className="button">Discuss your project →</Link>}
      question="Have a question about this service?"
    >
      <Checklist title="What’s included" items={service.features} />
      <Checklist title="How it helps" items={service.benefits} />
    </Detail>
  );
}
