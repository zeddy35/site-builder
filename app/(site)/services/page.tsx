import type { Metadata } from "next";
import PageRenderer from "@/components/PageRenderer";
import PageErrorBoundary from "@/components/PageErrorBoundary";
import { getPageData } from "@/lib/page-data";

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageData("services");
  const sorted = [...(page?.sections ?? [])].sort((a, b) => a.order - b.order);
  const firstHero = sorted.find((s) => s.type.toLowerCase().includes("hero"));
  const description = (firstHero?.content?.subtitle as string) || undefined;

  return {
    title: page?.title ?? "Services",
    ...(description && { description }),
    openGraph: {
      title: page?.title ?? "Services",
      ...(description && { description }),
      images: ["/og-image.png"],
    },
  };
}

export default function ServicesPage() {
  return (
    <PageErrorBoundary>
      <PageRenderer pageId="services" />
    </PageErrorBoundary>
  );
}
