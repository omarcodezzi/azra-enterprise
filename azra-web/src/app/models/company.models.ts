export interface CompanyEntity {
  name: string;
  tagline: string;
  logoUrl: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  icon: 'whatsapp' | 'facebook' | 'instagram' | 'linkedin' | 'email' | 'globe';
}

export interface ServiceDivision {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  headline: string;
  summary: string;
  accent: 'emerald' | 'cyan' | 'crimson' | 'amber';
  items: string[];
  sectors: string[];
}

export interface IsoStandard {
  code: string;
  title: string;
  focus: string;
  description: string;
}

export interface BrandMark {
  name: string;
  subtitle: string;
  logoUrl: string;
}

export interface CompanyProfile {
  tagline: string;
  companies: CompanyEntity[];
  director: {
    name: string;
    title: string;
    bio: string;
  };
  contact: {
    phones: string[];
    whatsappNumber: string;
    email: string;
    secondaryEmail: string;
    websiteUrl: string;
    websiteLabel: string;
    address: string;
    mapsUrl: string;
  };
  socials: SocialLink[];
  services: ServiceDivision[];
  isoStandards: IsoStandard[];
  brands: BrandMark[];
}
