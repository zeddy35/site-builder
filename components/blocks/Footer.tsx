import {
  Github,
  Twitter,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  Globe,
  type LucideIcon,
} from "lucide-react";
import type { SectionContent } from "@/lib/types";

const SOCIAL_ICON_MAP: Record<string, LucideIcon> = {
  github: Github,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  youtube: Youtube,
  website: Globe,
};

interface FooterLink {
  label: string;
  href: string;
}

interface SocialLink {
  platform: string;
  url: string;
}

interface Props {
  content: SectionContent;
}

export default function Footer({ content }: Props) {
  const logo = (content.logo as string) || "";
  const companyName = (content.companyName as string) || "";
  const copyright = (content.copyright as string) || "";
  const rawLinks = (content.links as SectionContent[]) || [];
  const rawSocial = (content.socialLinks as SectionContent[]) || [];

  const links: FooterLink[] = rawLinks.map((l) => ({
    label: (l.label as string) || "",
    href: (l.href as string) || "#",
  }));

  const socialLinks: SocialLink[] = rawSocial.map((s) => ({
    platform: (s.platform as string) || "",
    url: (s.url as string) || "#",
  }));

  return (
    <footer className="w-full bg-slate-900 text-slate-400">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          {/* Brand */}
          <div className="shrink-0">
            {logo ? (
              <img src={logo} alt={companyName} className="h-8 w-auto mb-3 brightness-0 invert" />
            ) : (
              <p className="text-white font-bold text-lg mb-3">{companyName}</p>
            )}
          </div>

          {/* Nav links */}
          {links.length > 0 && (
            <nav className="flex flex-wrap gap-x-8 gap-y-3">
              {links.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="text-sm hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}

          {/* Social */}
          {socialLinks.length > 0 && (
            <div className="flex items-center gap-4">
              {socialLinks.map((s, i) => {
                const Icon = SOCIAL_ICON_MAP[s.platform.toLowerCase()];
                return (
                  <a
                    key={i}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.platform}
                    className="text-slate-500 hover:text-white transition-colors"
                  >
                    {Icon ? <Icon size={18} /> : <Globe size={18} />}
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Divider + copyright */}
        <div className="mt-10 pt-8 border-t border-slate-800">
          <p className="text-xs text-slate-600">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
