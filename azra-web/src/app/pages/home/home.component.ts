import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CompanyService } from '../../services/company.service';

interface FeatureBlock {
  id: string;
  tag: string;
  title: string;
  description: string;
  items: string[];
  tone: 'purple' | 'blue' | 'emerald' | 'orange';
}

interface BenefitTab {
  id: string;
  shortTitle: string;
  headline: string;
  description: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
  subLabel: string;
  subValue: string;
  topic: string;
}

interface FaqItem {
  q: string;
  a: string;
}

interface ProductItem {
  id: string;
  name: string;
  category: 'vials' | 'filtration' | 'consumables';
  categoryLabel: string;
  spec: string;
  imageUrl: string;
  tone: 'purple' | 'blue' | 'emerald' | 'orange';
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  readonly company = inject(CompanyService);

  // Hero quick inquiry input + dashboard sidebar tab
  heroPhoneOrEmail = '';
  readonly dashboardTab = signal<'profile' | 'divisions' | 'standards' | 'social'>('profile');
  readonly copiedKey = signal<string | null>(null);

  // 6-card Feature Grid matching Sasico 3x2 .feature-block11
  readonly featureBlocks: FeatureBlock[] = [
    {
      id: 'textile-dyes',
      tag: 'Textile Chemicals',
      title: 'Dyes, Detergents & Auxiliaries',
      description: 'Consistent chemical sourcing for dyeing houses, washing plants, and textile finishing mills.',
      items: ['Reactive & Industrial Dyes', 'Scouring Detergents', 'Glauber Salt & Caustic Soda'],
      tone: 'purple'
    },
    {
      id: 'lab-reagents',
      tag: 'Laboratory Supply',
      title: 'Laboratory Chemicals & Reagents',
      description: 'Analytical-grade laboratory chemicals and diagnostic reagents for precise, repeatable testing.',
      items: ['Analytical Reagents', 'Reference Chemicals', 'QC Testing Solutions'],
      tone: 'blue'
    },
    {
      id: 'lab-consumables',
      tag: 'Lab Essentials',
      title: 'Laboratory Consumables & Supplies',
      description: 'Reliable supply of everyday laboratory consumables, glassware, and clinical testing essentials.',
      items: ['Testing Consumables', 'Glassware & Plasticware', 'Scheduled Bulk Replenishment'],
      tone: 'emerald'
    },
    {
      id: 'iso-labs',
      tag: 'ISO 17025 / 15189',
      title: 'Testing, Calibration & Medical Labs',
      description: 'End-to-end accreditation consultancy for testing, calibration, and clinical diagnostic laboratories.',
      items: ['ISO/IEC 17025 Readiness', 'ISO 15189 Medical Labs', 'Method Validation & Uncertainty'],
      tone: 'purple'
    },
    {
      id: 'iso-bodies',
      tag: 'ISO 17020 / 17021',
      title: 'Inspection & Certification Bodies',
      description: 'Impartiality frameworks, QMS documentation, and internal audits for conformity assessment bodies.',
      items: ['ISO/IEC 17020 Inspection', 'ISO/IEC 17021 Certification', 'Gap Analysis & Mock Audits'],
      tone: 'orange'
    },
    {
      id: 'garments-acc',
      tag: 'Apparel & RMG',
      title: 'All Types of Garments Accessories',
      description: 'Dependable trims, packaging, and garment manufacturing accessories delivered on production schedules.',
      items: ['Apparel Trims & Labels', 'Export-Grade Accessories', 'Dhaka-Based Logistics'],
      tone: 'blue'
    }
  ];

  // 4-step Process matching Sasico .service-sec11
  readonly processSteps = [
    { num: '01', title: 'Share Requirement', desc: 'Send your chemical list, lab consumables order, or target ISO/IEC standard via WhatsApp or Email.' },
    { num: '02', title: 'Specification Match', desc: 'Our technical team prepares verified product grades, batch specs, and transparent pricing.' },
    { num: '03', title: 'Quality Assurance', desc: 'Every consignment or QMS document undergoes thorough compliance and quality checks.' },
    { num: '04', title: 'Delivery & Support', desc: 'Prompt delivery across Dhaka & Bangladesh, plus ongoing ISO accreditation guidance.' }
  ];

  // 5 Overlapping Benefit Tabs matching Sasico .benefit-sec11
  readonly benefitTabs: BenefitTab[] = [
    {
      id: 'textile',
      shortTitle: 'Textile Chemicals',
      headline: 'Consistent Supply for Dyeing & Finishing Mills',
      description: 'Maintain uninterrupted mill production with bulk and scheduled deliveries of industrial dyes, scouring detergents, Glauber Salt, and Caustic Soda.',
      bullets: ['Reliable batch-to-batch chemical purity', 'Competitive mill-direct pricing & fast Dhaka dispatch'],
      metricLabel: 'Supply Scope',
      metricValue: '100% Textile',
      subLabel: 'Key Items',
      subValue: 'Dyes • Salt • Soda',
      topic: 'Textile Chemicals Supply'
    },
    {
      id: 'lab',
      shortTitle: 'Lab Chemicals & Supplies',
      headline: 'Precision Reagents & Lab Consumables',
      description: 'Equip your testing, medical, and industrial QC laboratories with high-purity analytical chemicals, reagents, and daily consumables.',
      bullets: ['Analytical & diagnostic-grade reagents', 'Consistent stock for routine laboratory operations'],
      metricLabel: 'Quality Grade',
      metricValue: 'Analytical',
      subLabel: 'Coverage',
      subValue: 'Reagents & Labware',
      topic: 'Laboratory Chemicals, Reagents & Consumables'
    },
    {
      id: 'iso-17025',
      shortTitle: 'ISO/IEC 17025 & 15189',
      headline: 'Laboratory Accreditation Consultancy',
      description: 'Achieve international accreditation for testing, calibration, and medical laboratories with structured documentation, method validation, and internal audits.',
      bullets: ['ISO/IEC 17025 Testing & Calibration QMS', 'ISO 15189 Medical Laboratory Competence'],
      metricLabel: 'Standards',
      metricValue: '17025 / 15189',
      subLabel: 'Support',
      subValue: 'Gap Audit to Cert',
      topic: 'ISO/IEC Accreditation Consultancy (17025 / 15189)'
    },
    {
      id: 'iso-17020',
      shortTitle: 'ISO/IEC 17020 & 17021',
      headline: 'Inspection & Certification Body Readiness',
      description: 'Build compliant impartiality, governance, and audit management systems tailored for inspection agencies and certification bodies.',
      bullets: ['ISO/IEC 17020 Inspection Body Systems', 'ISO/IEC 17021 Certification Body Governance'],
      metricLabel: 'Standards',
      metricValue: '17020 / 17021',
      subLabel: 'Scope',
      subValue: 'Type A/B/C & CBs',
      topic: 'ISO/IEC Accreditation Consultancy (17020 / 17021)'
    },
    {
      id: 'garments',
      shortTitle: 'Garments Accessories',
      headline: 'Complete Garments Trims & Accessories',
      description: 'Keep your RMG export lines moving smoothly with timely procurement of all types of garments trims, labels, and production accessories.',
      bullets: ['End-to-end garment trims sourcing', 'Responsive coordination from Nikunja-2, Dhaka'],
      metricLabel: 'Industry',
      metricValue: 'RMG Export',
      subLabel: 'Fulfillment',
      subValue: 'On-Time Bulk Supply',
      topic: 'Garments Accessories Supply'
    }
  ];

  readonly activeBenefitId = signal<string>('textile');
  readonly activeBenefit = computed(
    () => this.benefitTabs.find((b) => b.id === this.activeBenefitId()) ?? this.benefitTabs[0]
  );

  // 5 FAQs matching Sasico .faq-sec11 (first open by default)
  readonly faqs: FaqItem[] = [
    {
      q: 'What products does Azra Enterprise supply for textile and garments factories?',
      a: 'Azra Enterprise supplies all types of textile chemicals—including Dyes, Detergents, Glauber Salt, and Caustic Soda—alongside a complete range of garments accessories for apparel exporters.'
    },
    {
      q: 'Which ISO/IEC accreditation standards does Azratech International Ltd. cover?',
      a: 'We provide end-to-end consultancy for Testing & Calibration Laboratories (ISO/IEC 17025), Medical Laboratories (ISO 15189), Inspection Bodies (ISO/IEC 17020), and Certification Bodies (ISO/IEC 17021).'
    },
    {
      q: 'Do you supply laboratory chemicals, reagents, and consumables across Bangladesh?',
      a: 'Yes. From our headquarters in Nikunja-2, Khilkhet, Dhaka-1229, we supply analytical laboratory chemicals, diagnostic reagents, and daily lab consumables nationwide.'
    },
    {
      q: 'How can I contact Managing Director Md. Mainul Islam for a quotation?',
      a: 'You can call or message +8801724-721274 or +8801711-358541, email azra.enterprise2019@gmail.com, or send your requirements directly via the WhatsApp buttons on this page.'
    },
    {
      q: 'Where is your office located?',
      a: 'Our office is located at House No. 40, Road No. 11, Nikunja-2, Khilkhet, Dhaka-1229, Bangladesh.'
    }
  ];
  readonly openFaqIndex = signal<number>(0);

  // Real Product Catalog with Azra-branded & laboratory consumables photos
  readonly productFilter = signal<'all' | 'vials' | 'filtration' | 'consumables'>('all');
  readonly products: ProductItem[] = [
    {
      id: 'hplc-crimp',
      name: 'Azra 2ml Amber Crimp HPLC Vials',
      category: 'vials',
      categoryLabel: 'Chromatography Vials',
      spec: '0.5–1.5ml graduated borosilicate amber glass with write-on patch & aluminum crimp cap.',
      imageUrl: 'images/products/hplc-crimp-vials.jpg',
      tone: 'purple'
    },
    {
      id: 'hplc-screw',
      name: 'Azra 2ml Amber Screw-Top Vials',
      category: 'vials',
      categoryLabel: 'Chromatography Vials',
      spec: 'Graduated 2ml amber vials with blue screw caps and septa for HPLC/GC autosamplers.',
      imageUrl: 'images/products/hplc-screw-vials.jpg',
      tone: 'blue'
    },
    {
      id: 'syringe-filters',
      name: 'Azra NY 0.22 µm Syringe Filters',
      category: 'filtration',
      categoryLabel: 'Filtration',
      spec: 'Hydrophilic Nylon (NY) 0.22 µm membrane syringe filters for clean HPLC sample preparation.',
      imageUrl: 'images/products/syringe-filters-022.jpg',
      tone: 'emerald'
    },
    {
      id: 'azra-ny-blue',
      name: 'Azra NY 0.22 µm Filter (Blue Ring)',
      category: 'filtration',
      categoryLabel: 'Filtration',
      spec: 'Color-coded blue housing Nylon 0.22 µm syringe filter for rapid aqueous & solvent filtration.',
      imageUrl: 'images/products/azra-ny-022-blue.png',
      tone: 'blue'
    },
    {
      id: 'azra-ptfe-pink',
      name: 'Azra PTFE 0.45 µm Filter (Pink Ring)',
      category: 'filtration',
      categoryLabel: 'Filtration',
      spec: 'Hydrophobic PTFE 0.45 µm syringe filter with pink housing for aggressive organic solvents.',
      imageUrl: 'images/products/azra-ptfe-045-pink.jpg',
      tone: 'purple'
    },
    {
      id: 'ptfe-045-natural',
      name: 'PTFE 0.45 µm Syringe Filters',
      category: 'filtration',
      categoryLabel: 'Filtration',
      spec: 'Standard natural-housing 0.45 µm PTFE membrane filters for chemical & HPLC clarification.',
      imageUrl: 'images/products/ptfe-filters-045.jpg',
      tone: 'emerald'
    },
    {
      id: 'filter-paper-41',
      name: 'Azra Grade 41 Ashless Filter Papers',
      category: 'filtration',
      categoryLabel: 'Filtration',
      spec: '100 circles, 125mm diameter fast-filtering quantitative ashless filter paper.',
      imageUrl: 'images/products/filter-paper-grade41.jpg',
      tone: 'emerald'
    },
    {
      id: 'spe-cartridges',
      name: 'HLB SPE Extraction Cartridges',
      category: 'filtration',
      categoryLabel: 'Sample Prep',
      spec: 'Hydrophilic-Lipophilic Balance (HLB) Solid Phase Extraction cartridges in bulk laboratory boxes.',
      imageUrl: 'images/products/spe-cartridges.jpg',
      tone: 'purple'
    },
    {
      id: 'c18-spe',
      name: 'C18 SPE Extraction Cartridges',
      category: 'filtration',
      categoryLabel: 'Sample Prep',
      spec: 'Octadecyl (C18) silica-based SPE cartridges for reversed-phase sample cleanup and enrichment.',
      imageUrl: 'images/products/c18-spe-cartridge.jpg',
      tone: 'blue'
    },
    {
      id: 'amber-sample',
      name: 'Amber Glass Screw-Thread Sample Vials',
      category: 'vials',
      categoryLabel: 'Sample Vials',
      spec: 'UV-protective amber glass storage and EPA/TOC sample collection vials.',
      imageUrl: 'images/products/amber-sample-vials.png',
      tone: 'orange'
    },
    {
      id: 'epa-vials-rack',
      name: 'EPA / TOC Vials & PP Rack Set',
      category: 'vials',
      categoryLabel: 'Vials & Racks',
      spec: 'Clear & amber 30ml–40ml screw-thread environmental vials organized in a chemical-resistant rack.',
      imageUrl: 'images/products/epa-vials-rack.jpg',
      tone: 'blue'
    },
    {
      id: 'amber-vial-rack',
      name: 'Amber EPA Sample Vials with Rack',
      category: 'vials',
      categoryLabel: 'Vials & Racks',
      spec: 'Amber UV-shielded sample vials with black septa caps in a sturdy 24-position PP grid rack.',
      imageUrl: 'images/products/amber-vial-rack.jpg',
      tone: 'orange'
    },
    {
      id: 'vial-rack-blue',
      name: 'Autosampler Vial Storage Rack',
      category: 'vials',
      categoryLabel: 'Vials & Racks',
      spec: 'Modular multi-compartment blue laboratory rack with central cap storage tray.',
      imageUrl: 'images/products/vial-rack-blue.jpg',
      tone: 'blue'
    },
    {
      id: 'screw-caps',
      name: 'PTFE / Septa Lined Screw Caps',
      category: 'vials',
      categoryLabel: 'Vial Closures',
      spec: 'Chemically resistant ribbed screw caps with inert PTFE/silicone septa liners.',
      imageUrl: 'images/products/vial-screw-caps.jpg',
      tone: 'orange'
    },
    {
      id: 'centrifuge-50ml',
      name: '50ml Conical Centrifuge Tubes',
      category: 'consumables',
      categoryLabel: 'Lab Consumables',
      spec: 'Graduated sterile conical-bottom polypropylene tubes with leak-proof blue screw caps.',
      imageUrl: 'images/products/centrifuge-tubes-50ml.jpg',
      tone: 'blue'
    },
    {
      id: 'centrifuge-15ml',
      name: '15ml Conical Centrifuge Tubes',
      category: 'consumables',
      categoryLabel: 'Lab Consumables',
      spec: '15ml graduated polypropylene centrifuge tubes with flat blue leak-resistant caps.',
      imageUrl: 'images/products/centrifuge-tubes-15ml.jpg',
      tone: 'purple'
    },
    {
      id: 'pasteur-pipettes',
      name: 'Graduated Pasteur Transfer Pipettes',
      category: 'consumables',
      categoryLabel: 'Lab Consumables',
      spec: 'Disposable flexible LDPE transfer droppers with molded graduation marks.',
      imageUrl: 'images/products/pasteur-pipettes.jpg',
      tone: 'emerald'
    },
    {
      id: 'reagent-ampoules',
      name: 'Pre-Filled Reagent / Media Ampoules',
      category: 'consumables',
      categoryLabel: 'Reagents & Media',
      spec: 'Sealed ready-to-use reagent ampoules for rapid microbiological and water quality testing.',
      imageUrl: 'images/products/reagent-ampoules.jpg',
      tone: 'blue'
    }
  ];
  readonly filteredProducts = computed(() => {
    const f = this.productFilter();
    return f === 'all' ? this.products : this.products.filter((p) => p.category === f);
  });

  // Contact / Inquiry form
  senderName = '';
  senderPhone = '';
  selectedTopic = 'Textile Chemicals Supply';
  messageBody = '';
  readonly formNotice = signal('');

  setDashboardTab(tab: 'profile' | 'divisions' | 'standards' | 'social'): void {
    this.dashboardTab.set(tab);
  }

  selectBenefit(id: string): void {
    this.activeBenefitId.set(id);
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((curr) => (curr === index ? -1 : index));
  }

  setProductFilter(filter: 'all' | 'vials' | 'filtration' | 'consumables'): void {
    this.productFilter.set(filter);
  }

  inquireProduct(productName: string): void {
    this.selectedTopic = 'Laboratory Chemicals, Reagents & Consumables';
    this.messageBody = `Interested in quotation for: ${productName}`;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  copyValue(value: string, key: string): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value);
      this.copiedKey.set(key);
      setTimeout(() => {
        if (this.copiedKey() === key) this.copiedKey.set(null);
      }, 1500);
    }
  }

  handleHeroQuickStart(): void {
    const query = this.heroPhoneOrEmail.trim();
    const msg = query
      ? `Hello Md. Mainul Islam, I would like a quotation / info. Contact: ${query}`
      : `Hello Md. Mainul Islam, I would like to inquire about Azra Enterprise & Azratech International Ltd.`;
    window.open(`https://wa.me/${this.company.profile().contact.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }

  inquireTopic(topic: string): void {
    this.selectedTopic = topic;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  sendViaWhatsApp(): void {
    const text = [
      `Hello Md. Mainul Islam,`,
      `Name/Organization: ${this.senderName || 'Not specified'}`,
      `Phone: ${this.senderPhone || 'Not specified'}`,
      `Topic: ${this.selectedTopic}`,
      `Message: ${this.messageBody || 'Requesting product or consultancy details.'}`
    ].join('\n');
    window.open(`https://wa.me/${this.company.profile().contact.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    this.formNotice.set('Opening WhatsApp with your prepared inquiry.');
  }

  sendViaEmail(): void {
    const subject = `[${this.selectedTopic}] Inquiry from ${this.senderName || 'Client'}`;
    const body = `Name / Organization: ${this.senderName}\nPhone: ${this.senderPhone}\nTopic: ${this.selectedTopic}\n\n${this.messageBody}`;
    window.location.href = `mailto:${this.company.profile().contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.formNotice.set('Opening your email client.');
  }
}
