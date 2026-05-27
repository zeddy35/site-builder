import type { SectionContent } from "@/lib/types";

interface Props {
  content: SectionContent;
}

export default function TextImage({ content }: Props) {
  const title = (content.title as string) || "";
  const body = (content.body as string) || "";
  const image = (content.image as string) || "";
  const imagePosition = ((content.imagePosition as string) || "right") as "left" | "right";
  const ctaText = (content.ctaText as string) || "";
  const ctaLink = (content.ctaLink as string) || "#";

  const imageEl = (
    <div className="flex-1 min-h-[340px] rounded-2xl overflow-hidden bg-slate-200">
      {image ? (
        <img src={image} alt={title} className="w-full h-full object-cover min-h-[340px]" />
      ) : (
        <div className="w-full min-h-[340px] bg-gradient-to-br from-slate-200 to-slate-300" />
      )}
    </div>
  );

  const textEl = (
    <div className="flex-1 flex flex-col justify-center py-4">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
        {title}
      </h2>
      {body && (
        <p className="mt-5 text-base md:text-lg text-slate-500 leading-relaxed whitespace-pre-line">
          {body}
        </p>
      )}
      {ctaText && (
        <a
          href={ctaLink}
          className="mt-8 self-start inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors text-sm"
        >
          {ctaText}
        </a>
      )}
    </div>
  );

  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {imagePosition === "left" ? (
          <>
            {imageEl}
            {textEl}
          </>
        ) : (
          <>
            {textEl}
            {imageEl}
          </>
        )}
      </div>
    </section>
  );
}
