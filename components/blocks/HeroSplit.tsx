import type { SectionContent } from "@/lib/types";

interface Props {
  content: SectionContent;
}

export default function HeroSplit({ content }: Props) {
  const title = (content.title as string) || "";
  const subtitle = (content.subtitle as string) || "";
  const ctaText = (content.ctaText as string) || "";
  const ctaLink = (content.ctaLink as string) || "#";
  const image = (content.image as string) || "";

  return (
    <section className="w-full min-h-[600px] flex flex-col lg:flex-row">
      {/* Text side */}
      <div className="flex-1 flex items-center bg-slate-900 px-10 py-20 lg:px-16">
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              {subtitle}
            </p>
          )}
          {ctaText && (
            <a
              href={ctaLink}
              className="inline-block mt-8 px-7 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors text-sm"
            >
              {ctaText}
            </a>
          )}
        </div>
      </div>

      {/* Image side */}
      <div className="flex-1 min-h-[300px] lg:min-h-0 bg-slate-800">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-600 to-slate-800" />
        )}
      </div>
    </section>
  );
}
