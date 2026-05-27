import { Layers } from "lucide-react";
import { BLOCK_REGISTRY } from "@/components/blocks";
import { getPageData } from "@/lib/page-data";
import type { Section } from "@/lib/types";

interface Props {
  pageId: string;
}

export default async function PageRenderer({ pageId }: Props) {
  const page = await getPageData(pageId);
  const sections: Section[] = page?.sections ?? [];

  if (!sections.length) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-white">
        <div className="text-center px-6">
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <Layers size={22} className="text-slate-400" />
          </div>
          <p className="text-slate-700 font-medium">No content yet</p>
          <p className="mt-1.5 text-sm text-slate-400">
            Add sections to this page in the{" "}
            <a href="/dashboard" className="text-indigo-600 hover:underline">
              dashboard
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  const sorted = [...sections].sort((a, b) => a.order - b.order);

  return (
    <>
      {sorted.map((section) => {
        const Block = BLOCK_REGISTRY[section.type];
        if (!Block) return null;
        return <Block key={section.id} content={section.content} />;
      })}
    </>
  );
}
