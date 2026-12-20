export interface SiteSettings {
  name: string;
  title: string;
  tagline: string;
  hero_intro: string;
  about_heading: string;
  about_text: string;
  email: string;
  phone: string;
  whatsapp: string;
  linkedin: string;
  facebook: string;
  location: string;
  availability: string;
  portrait_url: string;
  cv_url: string;
  showreel_url: string;
  seo_title: string;
  seo_description: string;
}

export interface Stat { id: string; value: number; suffix: string; label: string; sort_order: number; published: boolean }
export interface TickerItem { id: string; label: string; sort_order: number; published: boolean }
export interface Category { id: string; name: string; sort_order: number; published: boolean }
export interface Project {
  id: string; title: string; category: string; client: string; year: string;
  description: string; image_url: string; link_url: string;
  featured: boolean; sort_order: number; published: boolean;
}
export interface Brand { id: string; name: string; logo_url: string; sort_order: number; published: boolean }
export interface Experience {
  id: string; role: string; company: string; period: string; location: string;
  description: string; is_current: boolean; sort_order: number; published: boolean;
}
export interface Metric { id: string; value: number; suffix: string; label: string; sort_order: number; published: boolean }
export interface Training {
  id: string; title: string; institution: string; year: string; description: string;
  certificate_url: string; sort_order: number; published: boolean;
}
export interface Service {
  id: string; title: string; description: string; deliverables: string;
  sort_order: number; published: boolean;
}
export interface ProcessStep { id: string; title: string; description: string; sort_order: number; published: boolean }
export interface Tool { id: string; name: string; short_label: string; note: string; color: string; sort_order: number; published: boolean }
export interface Testimonial {
  id: string; name: string; role: string; quote: string; avatar_url: string;
  sort_order: number; published: boolean;
}

export interface PortfolioData {
  settings: SiteSettings;
  stats: Stat[];
  ticker: TickerItem[];
  categories: Category[];
  projects: Project[];
  brands: Brand[];
  experience: Experience[];
  metrics: Metric[];
  training: Training[];
  services: Service[];
  process: ProcessStep[];
  tools: Tool[];
  testimonials: Testimonial[];
  /** true when content came from Supabase, false when seed fallback was used */
  fromDatabase: boolean;
}
