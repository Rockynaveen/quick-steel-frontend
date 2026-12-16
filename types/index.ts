export type ServiceCategory = "prime" | "businesses";

export type HeroIconKey =
  | "landmark"
  | "graduation"
  | "store"
  | "send"
  | "fingerprint"
  | "receipt";

export interface HeroSlide {
  title: string;
  accent: string;
  copy: string;
  photo: string;
  icon: HeroIconKey;
  status: string;
  value: string;
  badge: string;
}

export interface ServiceItem {
  name: string;
  slug: string;
  description: string;
}

export type PartnerBrandKey =
  | "castler"
  | "credopay"
  | "insurancedekho"
  | "mobikwik"
  | "cashfree"
  | "freecharge"
  | "idfc"
  | "dbs"
  | "smc"
  | "prabhu"
  | "axis-direct"
  | "muthoot";

export interface PartnerLogo {
  name: string;
  slug?: string;
  brand?: PartnerBrandKey;
}

export interface ProblemItem {
  title: string;
  body: string;
  image: string;
  bg: string;
  pos: string;
}

export interface SolutionItem {
  title: string;
  body: string;
  image: string;
  pos: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  tag: string;
  avatar: string;
  avatarPos?: string;
}

export interface BlogArticle {
  category: string;
  image: string;
  title: string;
  body: string;
}

export interface DetailContent {
  title: string;
  body: string;
}
