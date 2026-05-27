import PageEditor from "@/components/dashboard/PageEditor";

const PAGE_LABELS: Record<string, string> = {
  home: "Home",
  about: "About",
  services: "Services",
  contact: "Contact",
};

interface Props {
  params: { pageId: string };
}

export default function PageEditorPage({ params }: Props) {
  const label = PAGE_LABELS[params.pageId] ?? params.pageId;
  return <PageEditor pageId={params.pageId} pageLabel={label} />;
}
