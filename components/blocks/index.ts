import type { SectionContent } from "@/lib/types";
import HeroCentered from "./HeroCentered";
import HeroSplit from "./HeroSplit";
import HeroVideo from "./HeroVideo";
import HeroMinimal from "./HeroMinimal";
import Carousel from "./Carousel";
import TextImage from "./TextImage";
import FeaturesGrid from "./FeaturesGrid";
import Testimonials from "./Testimonials";
import ContactForm from "./ContactForm";
import Footer from "./Footer";

export const BLOCK_REGISTRY: Record<string, React.ComponentType<{ content: SectionContent }>> = {
  "hero-centered": HeroCentered,
  "hero-split": HeroSplit,
  "hero-video": HeroVideo,
  "hero-minimal": HeroMinimal,
  carousel: Carousel,
  "text-image": TextImage,
  "features-grid": FeaturesGrid,
  testimonials: Testimonials,
  "contact-form": ContactForm,
  footer: Footer,
};

// ---------------------------------------------------------------------------
// Default content for each block type — used when a block is first added
// ---------------------------------------------------------------------------

export const BLOCK_DEFAULTS: Record<string, SectionContent> = {
  "hero-centered": {
    title: "Olağanüstü bir şey inşa edin",
    subtitle: "Tek satır kod yazmadan etkileyici web siteleri oluşturmak için güçlü, esnek bir platform.",
    ctaText: "Başlayın",
    ctaLink: "#",
    backgroundImage: "",
    overlayColor: "rgba(15,23,42,0.7)",
  },

  "hero-split": {
    title: "Vizyonunuz, hayata geçirildi",
    subtitle: "İnsanları etkileyen dijital deneyimler yaratıyoruz. Birlikte harika bir şey inşa edelim.",
    ctaText: "Daha Fazla Bilgi",
    ctaLink: "#",
    image: "",
  },

  "hero-video": {
    title: "Hareketi hissedin",
    subtitle: "Bir resim bin kelimeye bedeldir. Bir video bir milyona.",
    ctaText: "Hikayeyi İzleyin",
    ctaLink: "#",
    videoUrl: "",
  },

  "hero-minimal": {
    title: "Daha az gürültü. Daha fazla sinyal.",
    subtitle: "En önemli olana odaklanıyoruz — müşterilerimiz için olağanüstü sonuçlar sunmak.",
    ctaText: "Çalışmalarımızı Keşfedin",
    ctaLink: "#",
  },

  carousel: {
    slides: [
      { image: "", title: "Büyük Ölçekte İnovasyon", description: "Modern işletmeler için kurumsal düzeyde çözümler sunuyoruz." },
      { image: "", title: "Dönüştüren Tasarım", description: "Amaç ve hassasiyetle inşa edilmiş güzel arayüzler." },
      { image: "", title: "Sürekli Gelişiyoruz", description: "En iyi odaklanabilmeniz için biz ileri gidiyoruz." },
    ] as unknown as SectionContent,
  },

  "text-image": {
    title: "Neden bizi seçmelisiniz?",
    body: "Derin teknik uzmanlığı güzel tasarıma olan tutkumuzla bir araya getiriyoruz. Ekibimiz, dünya genelinde milyonlarca insan tarafından kullanılan ürünler geliştirdi.\n\nHer proje, mümkün olanın sınırlarını zorlamak için bir fırsattır.",
    image: "",
    imagePosition: "right",
    ctaText: "Hikayemiz",
    ctaLink: "#",
  },

  "features-grid": {
    heading: "İhtiyacınız olan her şey",
    subheading: "Çevrimiçi varlığınızı oluşturmak ve yönetmek için eksiksiz bir araç seti, hepsi tek bir yerde.",
    features: [
      { icon: "Zap", title: "Işık Hızında", description: "Baştan sona performans için optimize edilmiş. Her seferinde saniyenin altında yükleme süreleri." },
      { icon: "Shield", title: "Varsayılan Güvenlik", description: "Kurumsal düzeyde güvenlik dahil. Verileriniz her zaman korunur." },
      { icon: "BarChart2", title: "Yerleşik Analitik", description: "Gerçek zamanlı içgörülerle insanların sitenizle nasıl etkileşime geçtiğini anlayın." },
      { icon: "Layers", title: "Esnek Bloklar", description: "Hayal edebileceğiniz herhangi bir düzeni oluşturmak için bölümleri karıştırıp eşleştirin." },
      { icon: "Globe", title: "Global CDN", description: "Dünya genelindeki ziyaretçilerin hızlı yükleme sürelerine ulaşması için uca dağıtıldı." },
      { icon: "Headphones", title: "Uzman Destek", description: "Ekibimiz başarınıza yardımcı olmak için 7/24 hazır." },
    ] as unknown as SectionContent,
  },

  testimonials: {
    heading: "Müşterilerimiz seviyor",
    testimonials: [
      { name: "Sarah Chen", role: "CEO", company: "Momentum Labs", quote: "Bu platform, web sitesi yayınlama şeklimizi tamamen dönüştürdü. Haftalarca süren şeyler artık saatler alıyor. Kalite olağanüstü.", avatar: "" },
      { name: "James Okafor", role: "Tasarım Direktörü", company: "Pixel Studio", quote: "Başta şüpheciydim ama blok sistemi gerçekten güçlü. Tüm müşteri iş akışımızı buna göre yeniden inşa ettik.", avatar: "" },
      { name: "Lena Müller", role: "Kurucu", company: "Alpine Ventures", quote: "Güvenilir, hızlı ve inanılmaz derecede sezgisel. Ekibimiz anında benimsedi ve o günden beri geriye bakmadık.", avatar: "" },
    ] as unknown as SectionContent,
  },

  "contact-form": {
    heading: "Bize Ulaşın",
    subheading: "Bir sorunuz mu var veya birlikte çalışmak mı istiyorsunuz? Sizden haber almaktan mutluluk duyarız.",
    email: "hello@example.com",
  },

  footer: {
    logo: "",
    companyName: "SiteBuilder",
    copyright: `© ${new Date().getFullYear()} SiteBuilder. Tüm hakları saklıdır.`,
    links: [
      { label: "Anasayfa", href: "/" },
      { label: "Hakkımızda", href: "/about" },
      { label: "Hizmetler", href: "/services" },
      { label: "İletişim", href: "/contact" },
    ] as unknown as SectionContent,
    socialLinks: [
      { platform: "twitter", url: "https://twitter.com" },
      { platform: "github", url: "https://github.com" },
      { platform: "linkedin", url: "https://linkedin.com" },
    ] as unknown as SectionContent,
  },
};

// ---------------------------------------------------------------------------
// Metadata for each block — used in the component picker UI
// ---------------------------------------------------------------------------

export const BLOCK_META: Record<string, { label: string; description: string; icon: string }> = {
  "hero-centered": {
    label: "Vitrin — Ortalı",
    description: "Tam genişlikte, metni ortalanmış, isteğe bağlı arka plan görseli veya renk katmanı eklenebilen açılış bölümü.",
    icon: "AlignCenter",
  },
  "hero-split": {
    label: "Vitrin — İkili",
    description: "Solda metin, sağda görsel olacak şekilde ikiye bölünmüş açılış düzeni.",
    icon: "Columns2",
  },
  "hero-video": {
    label: "Vitrin — Videolu",
    description: "Arka planda otomatik oynayan video üzerine yerleştirilmiş başlık ve buton.",
    icon: "Play",
  },
  "hero-minimal": {
    label: "Vitrin — Sade",
    description: "Görsel olmayan, yalnızca tipografiye dayalı açılış bölümü. Beyaz zemin üzerine koyu metin.",
    icon: "Type",
  },
  carousel: {
    label: "Slayt Gösterisi",
    description: "Ok ve nokta göstergeleriyle tam genişlikte geçiş yapan görsel slider.",
    icon: "GalleryHorizontal",
  },
  "text-image": {
    label: "Metin + Görsel",
    description: "Yan yana metin ve görsel bloğu. Görselin sağda mı solda mı duracağı ayarlanabilir.",
    icon: "PanelLeft",
  },
  "features-grid": {
    label: "Özellik Kartları",
    description: "İkon, başlık ve açıklama içeren üç sütunlu özellik/avantaj bölümü.",
    icon: "LayoutGrid",
  },
  testimonials: {
    label: "Müşteri Yorumları",
    description: "Fotoğraf ve isim bilgisiyle birlikte müşteri alıntılarını gösteren üç sütunlu kart bölümü.",
    icon: "Quote",
  },
  "contact-form": {
    label: "İletişim Formu",
    description: "Ad, e-posta ve mesaj alanlarından oluşan ortalanmış iletişim bölümü.",
    icon: "Mail",
  },
  footer: {
    label: "Sayfa Altı",
    description: "Logo, site linkleri, sosyal medya ikonları ve telif hakkı içeren koyu renkli sayfa sonu.",
    icon: "PanelBottom",
  },
};
