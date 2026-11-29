import { Injectable, signal } from '@angular/core';
import { CompanyProfile } from '../models/company.models';

const PROFILE_DATA: CompanyProfile = {
  tagline: 'Your Trusted Partner for Traceability, Quality, Service and Price.',
  companies: [
    {
      name: 'Azra Enterprise',
      tagline: 'Industrial Chemical & Garments Supply',
      logoUrl: 'logos/azra-enterprise-banner.png'
    },
    {
      name: 'Azratech International Ltd.',
      tagline: 'Laboratory Solutions & ISO Consultancy',
      logoUrl: 'logos/azra-group-lockup.jpg'
    }
  ],
  director: {
    name: 'Md. Mainul Islam',
    title: 'Managing Director',
    bio: 'Leading Azra Enterprise and Azratech International Ltd. from Dhaka with a commitment to traceability, consistent quality, responsive service, and competitive pricing.'
  },
  contact: {
    phones: ['+8801724-721274', '+8801711-358541'],
    whatsappNumber: '8801724721274',
    email: 'azra.enterprise2019@gmail.com',
    secondaryEmail: 'azratech.international2021@gmail.com',
    websiteUrl: 'https://arzaenterprise.com',
    websiteLabel: 'arzaenterprise.com',
    address: 'Kha-51/3, Tanpara, Nikunja-2, Khilkhet, Dhaka-1229, Bangladesh',
    mapsUrl: 'https://maps.google.com/?q=Kha-51/3+Tanpara+Nikunja-2+Khilkhet+Dhaka+1229'
  },
  socials: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: '+880 1724-721274',
      url: 'https://wa.me/8801724721274',
      icon: 'whatsapp'
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Azra Enterprise',
      url: 'https://www.facebook.com/search/top?q=Azra%20Enterprise',
      icon: 'facebook'
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@arzaenterprise',
      url: 'https://www.instagram.com/arzaenterprise/',
      icon: 'instagram'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Azratech International Ltd.',
      url: 'https://www.linkedin.com/search/results/all/?keywords=Azratech%20International',
      icon: 'linkedin'
    },
    {
      id: 'website',
      label: 'Website',
      handle: 'arzaenterprise.com',
      url: 'https://arzaenterprise.com',
      icon: 'globe'
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'azra.enterprise2019@gmail.com',
      url: 'mailto:azra.enterprise2019@gmail.com',
      icon: 'email'
    }
  ],
  services: [
    {
      id: 'textile',
      number: '01',
      shortTitle: 'Textile Chemicals',
      title: 'Textile Chemicals Supply',
      headline: 'Consistent chemical performance for dyeing, washing & finishing mills.',
      summary: 'We supply all types of textile processing chemicals with reliable stock availability and quality consistency for export-oriented dyeing and composite mills.',
      accent: 'emerald',
      items: [
        'Industrial & Reactive Dyes',
        'Scouring & Washing Detergents',
        'Glauber Salt (Sodium Sulfate)',
        'Caustic Soda & Specialty Auxiliaries'
      ],
      sectors: ['Dyeing Houses', 'Garment Washing Plants', 'Composite Textile Mills']
    },
    {
      id: 'lab',
      number: '02',
      shortTitle: 'Lab Chemicals & Supplies',
      title: 'Laboratory Chemicals, Reagents & Consumables',
      headline: 'High-purity reagents and everyday consumables for accurate testing.',
      summary: 'End-to-end laboratory procurement covering analytical chemicals, diagnostic reagents, and certified consumables for testing and clinical facilities.',
      accent: 'cyan',
      items: [
        'Analytical & High-Purity Lab Chemicals',
        'Diagnostic & Testing Reagents',
        'Laboratory Glassware & Consumables',
        'Calibration & QC Testing Supplies'
      ],
      sectors: ['Testing Laboratories', 'Medical & Diagnostic Centers', 'Industrial QC Labs']
    },
    {
      id: 'iso',
      number: '03',
      shortTitle: 'ISO Consultancy',
      title: 'ISO/IEC Accreditation Consultancy',
      headline: 'Structured technical guidance from gap audit to international accreditation.',
      summary: 'Specialized consultancy under Azratech International Ltd. helping laboratories, inspection agencies, and certification bodies achieve full compliance.',
      accent: 'crimson',
      items: [
        'ISO/IEC 17025 — Testing & Calibration Labs',
        'ISO 15189 — Medical Laboratories',
        'ISO/IEC 17020 — Inspection Bodies',
        'ISO/IEC 17021 — Certification Bodies'
      ],
      sectors: ['Calibration & Testing Labs', 'Medical Pathology Labs', 'Inspection & Certification Bodies']
    },
    {
      id: 'garments',
      number: '04',
      shortTitle: 'Garments Accessories',
      title: 'Garments Accessories Supply',
      headline: 'Dependable apparel trims and production accessories delivered on schedule.',
      summary: 'Complete sourcing and supply of all types of garments accessories tailored to keep apparel production lines moving without delays.',
      accent: 'amber',
      items: [
        'All Types of Garments Trims & Accessories',
        'Bulk Apparel Production Supplies',
        'Quality-Verified Batch Delivery',
        'Responsive Dhaka-Based Fulfillment'
      ],
      sectors: ['Apparel & RMG Exporters', 'Knitwear & Woven Units', 'Buying Houses']
    }
  ],
  isoStandards: [
    {
      code: 'ISO/IEC 17025',
      title: 'Testing & Calibration Laboratories',
      focus: 'Technical Competence & Method Validation',
      description: 'Complete quality management system setup, uncertainty estimation, internal audit prep, and accreditation readiness.'
    },
    {
      code: 'ISO 15189',
      title: 'Medical Laboratories',
      focus: 'Clinical Quality & Diagnostic Accuracy',
      description: 'End-to-end compliance framework for medical and diagnostic laboratories covering pre- to post-analytical processes.'
    },
    {
      code: 'ISO/IEC 17020',
      title: 'Inspection Bodies',
      focus: 'Impartiality & Inspection Integrity',
      description: 'Management system design and technical documentation for Type A, B, and C inspection bodies.'
    },
    {
      code: 'ISO/IEC 17021',
      title: 'Certification Bodies',
      focus: 'Conformity Assessment Governance',
      description: 'Structured audit lifecycle governance, auditor competence criteria, and impartiality frameworks.'
    }
  ],
  brands: [
    { name: 'Azra Enterprise', subtitle: 'Traceability, Quality, Service & Price', logoUrl: 'logos/azra-enterprise-banner.png' },
    { name: 'Azra & Azratech Group', subtitle: 'Dual Corporate Lockup', logoUrl: 'logos/azra-group-lockup.jpg' },
    { name: 'ZAM ZAM', subtitle: 'Associated Product Brand', logoUrl: 'logos/zamzam-logo.svg' },
    { name: 'AXIS', subtitle: 'Associated Product Brand', logoUrl: 'logos/axis-logo.svg' }
  ]
};

@Injectable({ providedIn: 'root' })
export class CompanyService {
  readonly profile = signal<CompanyProfile>(PROFILE_DATA);
}
