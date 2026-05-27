import type { SectionContent } from "@/lib/types";

interface Props {
  content: SectionContent;
}

export default function HeroMinimal({ content }: Props) {
  const title = (content.title as string) || "";
  const subtitle = (content.subtitle as string) || "";
  const ctaText = (content.ctaText as string) || "";
  const ctaLink = (content.ctaLink as string) || "#";

  return (
    <section className="w-full bg-white py-28 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Eyebrow line */}
        <div className="w-12 h-0.5 bg-indigo-600 mb-8" />

        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-6 text-xl text-slate-500 leading-relaxed max-w-xl">
            {subtitle}
          </p>
        )}

        {ctaText && (
          <div className="mt-10 flex items-center gap-4">
            <a
              href={ctaLink}
              className="inline-flex items-center gap-2 px-7 py-3 bg-slate-900 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors text-sm"
            >
              {ctaText}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
