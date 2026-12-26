export type IndustryKey =
  | 'interior'
  | 'tax-legal'
  | 'fitness'
  | 'academy'
  | 'clinic-b2b'
  | 'demolition'
  | 'scrap-metal'
  | 'plumbing-leak'
  | 'waste-disposal'
  | 'moving-cargo'
  | 'aircon-hvac'
  | 'waterproofing-exterior'
  | 'signage-exterior';

export interface AuditIssue {
  before: string;
  after: string;
}

export interface ServiceItem {
  name: string;
  price: string;
  summary: string;
  highlight?: boolean;
}

export interface PortfolioItem {
  title: string;
  subtitle: string;
  metric: string;
  tag: string;
}

export interface ReviewItem {
  author: string;
  role: string;
  quote: string;
  rating: number;
}

export interface MetricItem {
  label: string;
  value: string;
}

export interface ProspectConfig {
  slug: string;
  industry: IndustryKey;
  businessName: string;
  region: string;
  tagline: string;
  heroBadge: string;
  heroHeadline: string;
  heroSubheadline: string;
  metrics: MetricItem[];
  phone: string;
  kakaoUrl?: string;
  naverMapUrl?: string;
  address: string;
  hours: string;
  currentSiteUrl?: string;
  detectedIssues: AuditIssue[];
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  reviews: ReviewItem[];
  ctaLabel: string;
  isSample?: boolean;
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'builder' }
  | { view: 'demo'; slug: string }
  | { view: 'short'; code: string }
  | { view: 'preview'; prospect: ProspectConfig };
