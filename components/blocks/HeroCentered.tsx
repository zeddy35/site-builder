import type { SectionContent } from "@/lib/types";

interface Props {
  content: SectionContent;
}

export default function HeroCentered({ content }: Props) {
  const title = (content.title as string) || "";
  const subtitle = (content.subtitle as string) || "";
  const ctaText = (content.ctaText as string) || "";
  const ctaLink = (content.ctaLink as string) || "#";
  const backgroundImage = (content.backgroundImage as string) || "";
  const overlayColor = (content.overlayColor as string) || "rgba(0,0,0,0.45)";

  return (
    <section
      className="relative flex items-center justify-center min-h-[600px] w-full overflow-hidden"
      style={
        backgroundImage
          ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
          : { backgroundColor: "#0f172a" }
      }
    >
      {/* Overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: overlayColor }} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto py-24">
        <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        {ctaText && (
          <a
            href={ctaLink}
            className="inline-block mt-10 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors text-sm"
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
