import type { Metadata } from "next";
import { servicePages } from "@/data/services";
import { ServicePageLayout } from "@/components/ServicePageLayout";

const service = servicePages["deck-repair-railings"];

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: service.href },
  openGraph: {
    title: service.metaTitle,
    description: service.metaDescription,
    url: service.href,
  },
};

export default function DeckRepairRailingsPage() {
  return <ServicePageLayout service={service} />;
}
