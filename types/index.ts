export interface NavLink {
  id: number;
  label: string;
  label_italian?: string;
  href: string;
}

export interface HeroConfig {
  badge: string;
  badge_italian?: string;
  title: string;
  title_italian?: string;
  subtitle: string;
  subtitle_italian?: string;
  description: string;
  description_italian?: string;
  yearsExperience: number;
}

export interface AboutConfig {
  sectionBadge: string;
  sectionBadge_italian?: string;
  title: string;
  title_italian?: string;
  paragraphs: string[];
  paragraphs_italian?: string[];
  imageUrl: string;
  values?: Value[];
}

export interface Value {
  id: number;
  icon: string;
  label: string;
  label_italian?: string;
  description: string;
  description_italian?: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  tagline_italian?: string;
  phone: string;
  phones?: string[];
  whatsapp?: string;
  email: string;
  poweredBy: string;
  navLinks: NavLink[];
  hero: HeroConfig;
  about: AboutConfig;
}

export interface Service {
  id: number;
  title: string;
  title_italian?: string;
  description: string;
  description_italian?: string;
  icon: string;
}

export interface ProcedureStep {
  id: number;
  step: number;
  title: string;
  title_italian?: string;
  description: string;
  description_italian?: string;
  icon: string;
}

export interface PricingPlan {
  size: string;
  price: number;
  currency: string;
  unit: string;
  unit_italian?: string;
  weight: string;
  weight_italian?: string;
  minimumOrder: string;
  minimumOrder_italian?: string;
  features: string[];
  features_italian?: string[];
  note: string;
  note_italian?: string;
}

export interface Pricing {
  plans: PricingPlan[];
  tourDirectorOffer: string;
  tourDirectorIncludes: string;
  tourDirectorIncludes_italian?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  name_italian?: string;
  date: string;
  rating: number;
  review: string;
  review_italian?: string;
  designation: string;
  designation_italian?: string;
  location?: string;
}

export interface Company {
  id: number;
  name: string;
  name_italian?: string;
  value: string;
  location?: string;
}

export interface Hotel {
  id: number;
  name: string;
  name_italian?: string;
  value: string;
  location?: string;
}

export interface ReviewService {
  id: number;
  name: string;
  name_italian?: string;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  tourCode: string;
  company: string;
  hotel: string;
  date: string;
  time: string;
  notes: string;
}

export interface ReviewFormData {
  name: string;
  email: string;
  service: string;
  rating: number;
  review: string;
}
