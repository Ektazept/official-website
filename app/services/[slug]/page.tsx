import siteData from "@/util/site-data.json";
import { notFound } from "next/navigation";
import Link from "next/link";
import Detail, { Checklist } from "@/components/listing/detail";
import ServiceIcon from "@/components/service-icon/service-icon";
import { detail, services } from "@/util/services-data.json";

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <Detail
      section={siteData.navigation.servicesDropdown}
      label={detail.label}
      title={service.title}
      description={service.fullDescription}
      icon={<ServiceIcon name={service.icon} size={56} />}
      action={<Link href={siteData.ui.contactHref} className="button">{detail.action} →</Link>}
      question={detail.question}
    >
      <Checklist title={detail.features} items={service.features} />
      <Checklist title={detail.benefits} items={service.benefits} />
    </Detail>
  );
}
