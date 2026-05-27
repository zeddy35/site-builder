import * as LucideIcons from "lucide-react";
import type { SectionContent } from "@/lib/types";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface Props {
  content: SectionContent;
}

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = LucideIcons[name as keyof typeof LucideIcons] as
    | React.ComponentType<{ size?: number; className?: string }>
    | undefined;
  if (!Icon) return null;
  return <Icon size={22} className={className} />;
}

export default function FeaturesGrid({ content }: Props) {
  const heading = (content.heading as string) || "";
  const subheading = (content.subheading as string) || "";
  const raw = (content.features as SectionContent[]) || [];
  const features: Feature[] = raw.map((f) => ({
    icon: (f.icon as string) || "Star",
    title: (f.title as string) || "",
    description: (f.description as string) || "",
  }));

  return (
    <section className="w-full py-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">{heading}</h2>
          {subheading && (
            <p className="mt-4 text-base md:text-lg text-slate-500 leading-relaxed">{subheading}</p>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 p-7 shadow-sm hover:shadow-md transition-shadow"
            >
              {feature.icon && (
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 mb-5">
                  <DynamicIcon name={feature.icon} />
                </div>
              )}
              <h3 className="text-base font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
