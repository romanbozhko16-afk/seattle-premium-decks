import { servicePages } from "@/data/services";
import { buildPageMetadata } from "@/lib/metadata";
import { ServicePageLayout } from "@/components/ServicePageLayout";

const service = servicePages["deck-repair-railings"];

export const metadata = buildPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.href,
  imageFilename: service.imageFilename,
  imageAlt: service.imageAlt,
});

export default function DeckRepairRailingsPage() {
  return <ServicePageLayout service={service} />;
}
