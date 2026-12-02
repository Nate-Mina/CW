import {ChangeDetectionStrategy, Component, DestroyRef, signal, computed, AfterViewInit, effect, inject} from '@angular/core';
import {ReactiveFormsModule, FormControl, FormGroup, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {Title, Meta} from '@angular/platform-browser';
import {BeforeAfterSliderComponent} from './before-after-slider/before-after-slider';
import {MarketReportComponent} from './market-report/market-report';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'historic' | 'residential' | 'remodeling' | 'commercial' | 'gallery';
  categoryLabel: string;
  imageUrl: string;
  description: string;
  location?: string;
  hasBeforeAfter?: boolean;
  beforeAfterProjectId?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
}

export interface ReviewItem {
  author: string;
  role: string;
  rating: number;
  text: string;
  projectType: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Breadcrumb {
  label: string;
  target?: string;
  icon?: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [MatIconModule, ReactiveFormsModule, BeforeAfterSliderComponent, MarketReportComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    '(document:keydown.escape)': 'onEscapeKey()'
  }
})
export class App implements AfterViewInit {
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private destroyRef = inject(DestroyRef);
  private sectionObserver: IntersectionObserver | null = null;

  isMobileMenuOpen = signal(false);
  isResidentialDropdownOpen = signal(false);
  isMobileResidentialOpen = signal(false);
  isCompetitorsDropdownOpen = signal(false);
  isMobileCompetitorsOpen = signal(false);
  activePage = signal<'home' | 'competitors'>('home');
  formSubmitted = signal(false);
  activeCategory = signal<'all' | 'historic' | 'residential' | 'remodeling' | 'commercial' | 'gallery'>('all');
  selectedImage = signal<GalleryItem | null>(null);
  activeBeforeAfterProjectId = signal<string | null>(null);
  openFaqIndex = signal<number | null>(0);
  darkMode = signal(true);
  activeSection = signal<string>('hero');

  isResidentialActive = computed(() => {
    if (this.activePage() !== 'home') return false;
    const sec = this.activeSection();
    return sec === 'home-masonry' || sec === 'home-remodeling' || sec === 'historic-restoration';
  });

  residentialTabs = [
    { id: 'home-masonry', label: 'Home Masonry', desc: 'Patios, walkways & retaining walls', icon: 'home' },
    { id: 'home-remodeling', label: 'Home Remodeling', desc: 'Stone veneers, additions & pier support', icon: 'architecture' },
    { id: 'historic-restoration', label: 'Home Restoration', desc: 'Historic brick, stone & lime mortar', icon: 'account_balance' }
  ];

  competitorReportTabs = [
    { id: 'top', label: 'Report Overview', desc: 'Market summary & key benchmarks', icon: 'analytics' },
    { id: 'comparison', label: 'Us vs. Competitors', desc: 'Side-by-side standard comparison', icon: 'compare_arrows' },
    { id: 'pricing', label: 'Pricing Benchmarks', desc: 'Regional $/sq.ft. cost chart', icon: 'bar_chart' },
    { id: 'leaders', label: 'Competitor Field', desc: 'Rochester contractor directory', icon: 'groups' },
    { id: 'risk', label: 'Risk Watch', desc: 'Failure modes & BBB/AG records', icon: 'warning_amber' },
    { id: 'sources', label: 'Data Sources', desc: 'Government & trade references', icon: 'menu_book' },
    { id: 'guide', label: 'Our Advantage', desc: 'Standards vs. competitor shortcuts', icon: 'verified_user' }
  ];

  constructor() {
    effect(() => {
      const sec = this.activeSection();
      const cat = this.activeCategory();
      const selectedImg = this.selectedImage();

      this.updateSeoMeta(sec, cat, selectedImg);
    });
  }

  breadcrumbs = computed<Breadcrumb[]>(() => {
    const page = this.activePage();
    const sec = this.activeSection();
    const cat = this.activeCategory();
    const img = this.selectedImage();

    const items: Breadcrumb[] = [
      { label: 'Home', target: '#hero', icon: 'home' }
    ];

    if (page === 'competitors') {
      items.push({ label: 'Us vs. Competitors', target: '#competitors-top', icon: 'insights' });
      const activeTab = this.competitorReportTabs.find(t => t.id === sec && t.id !== 'top');
      if (activeTab) {
        items.push({ label: activeTab.label, icon: activeTab.icon });
      }
      return items;
    }

    if (img) {
      items.push({ label: 'Work Gallery', target: '#gallery', icon: 'collections' });
      if (img.categoryLabel) {
        items.push({ label: img.categoryLabel, target: '#gallery' });
      }
      items.push({ label: img.title });
      return items;
    }

    switch (sec) {
      case 'historic-restoration':
        items.push({ label: 'Historic Restoration', target: '#historic-restoration', icon: 'account_balance' });
        break;
      case 'home-masonry':
        items.push({ label: 'Home Masonry', target: '#home-masonry', icon: 'cottage' });
        break;
      case 'home-remodeling':
        items.push({ label: 'Home Remodeling', target: '#home-remodeling', icon: 'architecture' });
        break;
      case 'commercial-masonry':
        items.push({ label: 'Commercial Masonry', target: '#commercial-masonry', icon: 'business' });
        break;
      case 'services':
        items.push({ label: 'Services', target: '#services', icon: 'build' });
        break;
      case 'gallery':
        items.push({ label: 'Work Gallery', target: '#gallery', icon: 'collections' });
        if (cat === 'historic') {
          items.push({ label: 'Historic Projects' });
        } else if (cat === 'residential') {
          items.push({ label: 'Home Masonry Projects' });
        } else if (cat === 'remodeling') {
          items.push({ label: 'Remodeling Projects' });
        } else if (cat === 'commercial') {
          items.push({ label: 'Commercial Masonry Projects' });
        }
        break;
      case 'calculator': {
        items.push({ label: 'Estimate Calculator', target: '#calculator', icon: 'calculate' });
        const svc = this.calcService();
        if (svc === 'historic') {
          items.push({ label: 'Historic Estimate' });
        } else if (svc === 'residential') {
          items.push({ label: 'Home Masonry Estimate' });
        } else if (svc === 'remodeling') {
          items.push({ label: 'Remodeling Estimate' });
        } else if (svc === 'commercial') {
          items.push({ label: 'Commercial Estimate' });
        }
        break;
      }
      case 'about':
        items.push({ label: 'About Clark & Wolcott', target: '#about', icon: 'person' });
        break;
      case 'contact':
        items.push({ label: 'Contact Us', target: '#contact', icon: 'mail' });
        break;
      default:
        break;
    }

    return items;
  });

  // Estimate calculator state
  calcService = signal<string>('historic');
  calcScope = signal<string>('medium');
  calcUrgency = signal<string>('flexible');

  selectedCalcServiceName = computed(() => {
    const service = this.services.find(s => s.id === this.calcService());
    return service ? service.title : 'Masonry Restoration';
  });

  // Ask an Expert modal state
  isAskExpertModalOpen = signal(false);
  askExpertSubmitted = signal(false);

  askExpertForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    contact: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    question: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  // Consultation contact form
  contactForm = new FormGroup({
    firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  openAskExpertModal() {
    this.askExpertSubmitted.set(false);
    this.askExpertForm.reset();
    this.isAskExpertModalOpen.set(true);
  }

  closeAskExpertModal() {
    this.isAskExpertModalOpen.set(false);
  }

  submitAskExpert() {
    if (this.askExpertForm.invalid) {
      this.askExpertForm.markAllAsTouched();
      return;
    }
    this.askExpertSubmitted.set(true);
  }

  services: ServiceItem[] = [
    {
      id: 'historic',
      title: 'Historic Restoration',
      shortDesc: 'Preserving and restoring historic brick, stone, and lime mortar with authentic period techniques.',
      fullDesc: 'Clark & Wolcott specializes in historic landmark masonry restoration across Rochester and Upstate NY. We carefully analyze period mortar composition, utilize custom-matched lime mortar, and meticulously repoint, tuckpoint, and rebuild historic structures to match original architectural integrity.',
      icon: 'account_balance',
      features: [
        'Custom Lime Mortar Matching & Testing',
        'Historic Tuckpointing & Repointing',
        'Landmark Chimney & Facade Rebuilding',
        'Historic Brick & Stone Replacement',
        'Preservation Board Compliance Support'
      ]
    },
    {
      id: 'residential',
      title: 'Residential Masonry',
      shortDesc: 'Custom brick, natural stone, and block work for patios, walkways, retaining walls, and fireplaces.',
      fullDesc: 'Enhance your home’s curb appeal and structural value with custom residential masonry. From flagstone patios and entry walkways to stacked stone retaining walls and outdoor fire features, we deliver durable, beautiful stonework built to withstand Rochester winters.',
      icon: 'home',
      features: [
        'Flagstone & Paver Patios & Walkways',
        'Natural & Engineered Stone Retaining Walls',
        'Brick & Stone Steps, Pillars, and Facades',
        'Outdoor Fire Pits & Living Spaces',
        'Structural Steps & Entryway Renovations'
      ]
    },
    {
      id: 'remodeling',
      title: 'Masonry Remodeling',
      shortDesc: 'Exterior and interior masonry transformations, stone veneers, house raising, and wall structural upgrades.',
      fullDesc: 'Transform existing spaces with expert masonry remodeling. Whether adding an authentic interior stone fireplace accent wall, expanding an exterior entry, or executing house raising and wall structural upgrades, our 35 years of expertise ensures seamless results.',
      icon: 'architecture',
      features: [
        'Interior & Exterior Stone Veneer Installation',
        'House Raising & Structural Pier Support',
        'Masonry Room Additions & Openings',
        'Basement Wall Support & Reinforcement',
        'Custom Chimney & Hearth Transformations'
      ]
    },
    {
      id: 'chimney',
      title: 'Chimney Repair & Rebuilding',
      shortDesc: 'Comprehensive chimney care including rebuilding, repointing, crown repair, and flashing replacement.',
      fullDesc: 'A crumbling chimney poses severe moisture and structural risks. We offer complete chimney services from crown repairs and stainless flashing installation to full chimney rebuilds using historic or modern brick matching.',
      icon: 'fireplace',
      features: [
        'Complete & Partial Chimney Rebuilding',
        'Concrete Crown Pouring & Sealing',
        'Mortar Repointing & Waterproof Coating',
        'Lead/Copper Flashing Replacement',
        'Firebox & Flue Liner Repairs'
      ]
    },
    {
      id: 'waterproofing',
      title: 'Basement Waterproofing & Foundation',
      shortDesc: 'Solving foundation seepage, wall bowing, and moisture issues with solid masonry repair.',
      fullDesc: 'Protect your property foundation from water damage and soil pressure. We repair cracked stone and block basement walls, install structural bracing, apply exterior waterproofing membranes, and ensure lasting dry basements.',
      icon: 'water_damage',
      features: [
        'Stone & Block Basement Wall Repair',
        'Structural Foundation Wall Bracing',
        'Exterior Drainage & Moisture Barrier',
        'Crawlspace & Sump Pit Masonry',
        'Tuckpointing Damp Interior Stone Walls'
      ]
    },
    {
      id: 'commercial',
      title: 'Commercial Masonry',
      shortDesc: 'Durable structural masonry, blockwork, and exterior maintenance for commercial properties.',
      fullDesc: 'Providing commercial property owners, churches, and institutional buildings with robust structural masonry, concrete block construction, storefront brickwork, and ongoing masonry maintenance services.',
      icon: 'business',
      features: [
        'Commercial Building Facade Maintenance',
        'CMU Block & Structural Brickwork',
        'Parapet Wall Repair & Rebuilding',
        'Institutional & Historic Church Restoration',
        'Commercial Chimney & Flue Service'
      ]
    }
  ];

  galleryItems: GalleryItem[] = [
    // Historic Restoration
    {
      id: 'h1',
      title: 'Historic Chimney & Mortar Restoration',
      category: 'historic',
      categoryLabel: 'Historic Restoration',
      imageUrl: '/images/before-after/historic_chimney_after_1786033364414.jpg',
      description: 'Hand-tuckpointed historic brick chimney using custom-matched lime mortar to preserve 19th-century architecture.',
      location: 'Brighton Landmark Victorian District',
      hasBeforeAfter: true,
      beforeAfterProjectId: 'chimney-restoration',
      beforeImageUrl: '/images/before-after/historic_chimney_before_1786033351022.jpg',
      afterImageUrl: '/images/before-after/historic_chimney_after_1786033364414.jpg'
    },
    {
      id: 'h2',
      title: 'Landmark Brick Wall Repointing',
      category: 'historic',
      categoryLabel: 'Historic Restoration',
      imageUrl: '/images/before-after/brick_facade_after_1786033500900.jpg',
      description: 'Careful removal of damaged cement mortar and repointing with period-appropriate breathable mortar mix.',
      location: 'East Avenue Historic District',
      hasBeforeAfter: true,
      beforeAfterProjectId: 'brick-facade',
      beforeImageUrl: '/images/before-after/brick_facade_before_1786033440911.jpg',
      afterImageUrl: '/images/before-after/brick_facade_after_1786033500900.jpg'
    },
    {
      id: 'h3',
      title: 'Historic Fieldstone Foundation Restoration',
      category: 'historic',
      categoryLabel: 'Historic Restoration',
      imageUrl: '/images/before-after/stone_foundation_after_1786033391106.jpg',
      description: 'Complete repointing and structural stabilization of an irregular natural fieldstone foundation wall with breathable lime mortar.',
      location: 'Canandaigua Historic Estate (Est. 1885)',
      hasBeforeAfter: true,
      beforeAfterProjectId: 'stone-foundation',
      beforeImageUrl: '/images/before-after/stone_foundation_before_1786033378513.jpg',
      afterImageUrl: '/images/before-after/stone_foundation_after_1786033391106.jpg'
    },
    {
      id: 'h4',
      title: 'Historic Cream Brick Colonial Facade',
      category: 'historic',
      categoryLabel: 'Historic Restoration',
      imageUrl: '/images/Historic Restoration/580923_565074843516414_1752540905_n.jpg',
      description: 'Period brickwork and mortar matching across a cream brick Colonial facade, ornate circular window surround, and brick garden planter.',
      location: 'Geneva Historic Property'
    },
    {
      id: 'h5',
      title: 'Heritage Fieldstone Pier & Wall Restoration',
      category: 'historic',
      categoryLabel: 'Historic Restoration',
      imageUrl: '/images/before-after/heritage_pier_after_1796181717101.jpg',
      description: 'Structural stabilization, stone resetting, and custom lime mortar repointing of a historic fieldstone porch pier and adjoining garden wall.',
      location: 'Pittsford Village Historic Home',
      hasBeforeAfter: true,
      beforeAfterProjectId: 'heritage-pier',
      beforeImageUrl: '/images/before-after/heritage_pier_before_1796181716567.jpg',
      afterImageUrl: '/images/before-after/heritage_pier_after_1796181717101.jpg'
    },
    {
      id: 'h6',
      title: 'Historic Whitewashed Brick Home & Walkway',
      category: 'historic',
      categoryLabel: 'Historic Restoration',
      imageUrl: '/images/Historic Restoration/734637_565074650183100_1858353338_n.jpg',
      description: 'Preservation of historic painted brick exterior, bay window masonry, and traditional brick garden walkway.',
      location: 'Rochester, NY'
    },

    // Home Masonry
    {
      id: 'r1',
      title: 'Paver Patio & Stacked Block Sitting Wall Build',
      category: 'residential',
      categoryLabel: 'Residential Masonry',
      imageUrl: '/images/Home Masonry/photo_1201688573188368.jpg',
      description: 'Irregular flagstone-style paver patio under construction over compacted stone base alongside a dark stacked block sitting wall.',
      location: 'Penfield, NY'
    },
    {
      id: 'r2',
      title: 'Precision Flagstone Paver Patio Installation',
      category: 'residential',
      categoryLabel: 'Residential Masonry',
      imageUrl: '/images/Home Masonry/photo_1201688606521698.jpg',
      description: 'Hand-setting irregular gray patio pavers onto a screeded aggregate bedding layer with tight string-line alignment.',
      location: 'Brighton, NY'
    },
    {
      id: 'r3',
      title: 'Completed Charcoal Paver Patio & Sitting Wall',
      category: 'residential',
      categoryLabel: 'Residential Masonry',
      imageUrl: '/images/Home Masonry/photo_1202792723077953.jpg',
      description: 'Finished irregular charcoal and slate-toned paver patio bordered by a capped dark masonry block sitting wall.',
      location: 'Fairport, NY'
    },
    {
      id: 'r4',
      title: 'Engineered Patio Base & String-Line Layout',
      category: 'residential',
      categoryLabel: 'Residential Masonry',
      imageUrl: '/images/Home Masonry/photo_1203395639684328.jpg',
      description: 'Plate compaction of crushed stone sub-base and string-line layout ensuring freeze-thaw stability beneath custom patio pavers.',
      location: 'Webster, NY'
    },
    {
      id: 'r5',
      title: 'Curved Stone Paver Border & Garden Edge',
      category: 'residential',
      categoryLabel: 'Residential Masonry',
      imageUrl: '/images/Home Masonry/photo_1203395703017655.jpg',
      description: 'Precision-cut irregular stone patio pavers swept in a clean curve around a landscaped garden bed along the foundation wall.',
      location: 'Pittsford, NY'
    },
    {
      id: 'r6',
      title: 'Split-Face Block Steps & Tread Construction',
      category: 'residential',
      categoryLabel: 'Residential Masonry',
      imageUrl: '/images/Home Masonry/photo_1203395869684305.jpg',
      description: 'Building multi-tier split-face masonry block steps and stone treads over a compacted crushed-gravel base.',
      location: 'Irondequoit, NY'
    },
    {
      id: 'r7',
      title: 'Multi-Piece Paver Patio & Perimeter Wall',
      category: 'residential',
      categoryLabel: 'Residential Masonry',
      imageUrl: '/images/Home Masonry/photo_1203395993017626.jpg',
      description: 'Interlocking irregular patio pavers fitted cleanly against a curved dark stacked-stone sitting wall and block foundation.',
      location: 'Mendon, NY'
    },
    {
      id: 'r8',
      title: 'Curved Tumbled Paver Walkway & Soldier Border',
      category: 'residential',
      categoryLabel: 'Residential Masonry',
      imageUrl: '/images/Home Masonry/photo_1339999486023942.jpg',
      description: 'Custom tumbled concrete paver front walkway framed with a curved bullnose soldier-course border from the porch steps.',
      location: 'Rochester, NY'
    },

    // Home Remodeling
    {
      id: 'rem1',
      title: 'Custom Kitchen Island & Maple Cabinetry Remodel',
      category: 'remodeling',
      categoryLabel: 'Home Remodeling',
      imageUrl: '/images/Home Remodeling/photo_1124788804211679.jpg',
      description: 'Interior kitchen remodeling featuring custom maple cabinetry, center island framing, and warm architectural finishes.',
      location: 'Pittsford, NY'
    },
    {
      id: 'rem2',
      title: 'Open-Concept Dining Pass-Through & Trimwork',
      category: 'remodeling',
      categoryLabel: 'Home Remodeling',
      imageUrl: '/images/Home Remodeling/photo_1124788820878344.jpg',
      description: 'Structural wall opening linking kitchen and dining areas with refinished hardwood flooring and crisp white trimwork.',
      location: 'Victor, NY'
    },
    {
      id: 'rem3',
      title: 'Granite Countertop & Kitchen Appliance Suite',
      category: 'remodeling',
      categoryLabel: 'Home Remodeling',
      imageUrl: '/images/Home Remodeling/photo_1124788834211676.jpg',
      description: 'Completed residential kitchen renovation with dark granite countertops, pendant lighting, and stainless steel appliances.',
      location: 'Rochester, NY'
    },
    {
      id: 'rem4',
      title: 'Kitchen Peninsula, Rear Entry & Structural Opening',
      category: 'remodeling',
      categoryLabel: 'Home Remodeling',
      imageUrl: '/images/Home Remodeling/photo_1124788854211674.jpg',
      description: 'Remodeled kitchen and rear entryway featuring granite peninsula seating, fresh door trim, and a wide cased dining opening.',
      location: 'Brighton, NY'
    },
    {
      id: 'rem5',
      title: 'Hardwood Floor Refinishing & Dining Room Opening',
      category: 'remodeling',
      categoryLabel: 'Home Remodeling',
      imageUrl: '/images/Home Remodeling/photo_1124788874211672.jpg',
      description: 'Refinished oak flooring, custom cased load-bearing opening, and warm two-tone wall finishes in a full interior remodel.',
      location: 'Canandaigua, NY'
    },
    {
      id: 'rem6',
      title: 'Maple Kitchen Cabinetry, Island & Lighting Finish',
      category: 'remodeling',
      categoryLabel: 'Home Remodeling',
      imageUrl: '/images/Home Remodeling/photo_1124788904211669.jpg',
      description: 'Custom maple cabinetry, granite island workspace, pendant lighting, and hardwood floors from a complete home kitchen remodel.',
      location: 'Rochester, NY'
    },

    // Commercial Masonry
    {
      id: 'c1',
      title: 'Commercial Storefront Brick Wall & Sidewalk Apron',
      category: 'commercial',
      categoryLabel: 'Commercial Masonry',
      imageUrl: '/images/Commercial Masonry/photo_565078396849392.jpg',
      description: 'Exterior brick knee wall, glass solarium curb masonry, and newly poured concrete sidewalk apron for a commercial restaurant.',
      location: 'Downtown Rochester'
    },
    {
      id: 'c2',
      title: 'Commercial Exterior Brickwork & Concrete Walk',
      category: 'commercial',
      categoryLabel: 'Commercial Masonry',
      imageUrl: '/images/Commercial Masonry/photo_565078466849385.jpg',
      description: 'Commercial storefront brick knee wall construction and brushed concrete perimeter walkway along a drive-thru lane.',
      location: 'Rochester, NY'
    },
    {
      id: 'c3',
      title: 'Commercial Concrete Entrance, ADA Ramp & Brick Wall',
      category: 'commercial',
      categoryLabel: 'Commercial Masonry',
      imageUrl: '/images/Commercial Masonry/photo_565078616849370.jpg',
      description: 'Freshly poured commercial concrete entry sidewalk, accessible ADA ramp grading, and adjoining brick planter wall.',
      location: 'Brighton Commercial Park'
    },
    {
      id: 'c4',
      title: 'Commercial Solarium Ceramic Tile & Curb Masonry',
      category: 'commercial',
      categoryLabel: 'Commercial Masonry',
      imageUrl: '/images/Commercial Masonry/photo_565078683516030.jpg',
      description: 'Interior commercial dining solarium ceramic floor tiling laid cleanly along exterior brick window curb walls.',
      location: 'Irondequoit, NY'
    },
    {
      id: 'c5',
      title: 'Commercial Dining Room Quarry Tile Renovation',
      category: 'commercial',
      categoryLabel: 'Commercial Masonry',
      imageUrl: '/images/Commercial Masonry/photo_565078850182680.jpg',
      description: 'Heavy-duty commercial quarry tile floor installation and masonry base work throughout a high-traffic restaurant dining room.',
      location: 'East Rochester'
    },
    {
      id: 'c6',
      title: 'Finished Commercial Dining Floor & Solarium Curb',
      category: 'commercial',
      categoryLabel: 'Commercial Masonry',
      imageUrl: '/images/Commercial Masonry/photo_565078960182669.jpg',
      description: 'Completed commercial quarry tile flooring, grouted joints, and exterior brick window curb finish in a sunlit dining area.',
      location: 'Canandaigua, NY'
    },

    // Specialty Gallery
    {
      id: 'g1',
      title: 'Curved Retaining Wall & Custom Raised Deck',
      category: 'gallery',
      categoryLabel: 'Specialty Gallery',
      imageUrl: '/images/gallery/photo_767347569955806.jpg',
      description: 'Curved segmented stone retaining wall paired with a custom stained raised wood deck and built-in bench seating.',
      location: 'East Ave, Rochester'
    },
    {
      id: 'g2',
      title: 'Multi-Level Retaining Wall & Stained Cedar Deck',
      category: 'gallery',
      categoryLabel: 'Specialty Gallery',
      imageUrl: '/images/gallery/photo_767347599955803.jpg',
      description: 'Tiered segmented stone retaining wall integrated cleanly alongside a custom stained cedar deck and privacy screen.',
      location: 'Geneva, NY'
    },
    {
      id: 'g3',
      title: 'Walkout Paver Patio, Block Steps & Two-Tier Deck',
      category: 'gallery',
      categoryLabel: 'Specialty Gallery',
      imageUrl: '/images/gallery/photo_767347613289135.jpg',
      description: 'Interlocking paver walkout patio and masonry block steps transitioning up to a custom stained two-tier wood deck.',
      location: 'Mendon, NY'
    },
    {
      id: 'g4',
      title: 'Custom Deck Stairs, Bench Seating & Paver Patio',
      category: 'gallery',
      categoryLabel: 'Specialty Gallery',
      imageUrl: '/images/gallery/photo_767347633289133.jpg',
      description: 'Wide stained timber stairs, integrated bench seating, and lower walkout paver patio framed by masonry retaining walls.',
      location: 'Downtown Rochester'
    },
    {
      id: 'g5',
      title: 'Illuminated Deck Staircase & Perimeter Stone Wall',
      category: 'gallery',
      categoryLabel: 'Specialty Gallery',
      imageUrl: '/images/gallery/photo_767347653289131.jpg',
      description: 'Custom stained wood staircase with low-voltage post lighting descending to a landscaped paver patio and stone retaining wall.',
      location: 'Webster, NY'
    },
    {
      id: 'g6',
      title: 'Brick Entry Porch & Walkway Base Excavation',
      category: 'gallery',
      categoryLabel: 'Specialty Gallery',
      imageUrl: '/images/gallery/photo_767349126622317.jpg',
      description: 'Front brick entry porch paired with precision trench excavation and gravel base preparation for a new stone walkway.',
      location: 'Rochester, NY'
    }
  ];

  reviews: ReviewItem[] = [
    {
      author: 'David & Sarah M.',
      role: 'Historic Homeowner',
      rating: 5,
      text: 'Clark & Wolcott restored the chimney and brick facade on our 1890s Victorian home in Brighton. Finding a mason who understands historical lime mortar is rare. The color match was absolute perfection. Highly recommended!',
      projectType: 'Historic Brick Restoration'
    },
    {
      author: 'Robert K.',
      role: 'Commercial Property Owner',
      rating: 5,
      text: 'Clark & Wolcott rebuilt our stone retaining wall and fixed our basement moisture issues. After 35 years in business, Clark & Wolcott knows exactly how Rochester weather impacts stone and mortar. Solid craftsmanship from day one.',
      projectType: 'Retaining Wall & Foundation'
    },
    {
      author: 'Elena V.',
      role: 'Residential Client',
      rating: 5,
      text: 'We had them install a custom flagstone patio and fire pit. The team was prompt, clean, and extremely attentive to every detail. It has completely transformed our backyard living space!',
      projectType: 'Custom Patio & Outdoor Living'
    }
  ];

  faqs: FAQItem[] = [
    {
      question: 'Why is special mortar required for historic brick & stone restoration?',
      answer: 'Historic bricks (manufactured prior to the early 1900s) are softer and more porous than modern bricks. Using modern Portland cement causes historic bricks to crack and spall under thermal expansion. We analyze original mortar compositions and use custom-blended hydrated lime mortars to ensure breathable, lasting restoration.'
    },
    {
      question: 'How long has Clark & Wolcott Masonry been in business?',
      answer: 'Clark & Wolcott was established in 1991, bringing over 35 years of continuous masonry experience to homeowners, historic preservation boards, and commercial clients throughout Rochester, Monroe County, and the Finger Lakes.'
    },
    {
      question: 'Can masonry work be performed during Upstate NY winter months?',
      answer: 'Yes! While spring through autumn is ideal for exterior paving, winter masonry work is regularly performed using weather-enclosed heated scaffolding setups, mortar accelerators, and cold-weather curing protection.'
    },
    {
      question: 'What areas do you serve?',
      answer: 'Our primary service hub is Rochester, NY and surrounding Monroe, Ontario, and Wayne counties (including Pittsford, Brighton, Fairport, Webster, Penfield, Canandaigua, and Geneva).'
    },
    {
      question: 'Do you offer free estimates and site consultations?',
      answer: 'Absolutely. We provide detailed, transparent written estimates. You can call Clark & Wolcott directly at 585-261-3180 or use our online project calculator and contact form to schedule your consultation.'
    }
  ];

  // Filtered gallery signal
  filteredGallery = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'all') {
      return this.galleryItems;
    }
    return this.galleryItems.filter(item => item.category === cat);
  });

  // Estimate calculation computed signal
  calculatedEstimate = computed(() => {
    const service = this.calcService();
    const scope = this.calcScope();
    
    let baseTime = '1-2 Days';
    let baseRange = '$1,500 - $3,500';
    let competitorRange = '$2,200 - $5,200';
    let savingsRange = '$700 - $1,700';
    let savingsPercent = '30% Savings';
    let summaryText = 'Standard masonry repair & repointing consultation.';
    let categoryLabel = 'Historic Restoration';
    let categoryIcon = 'account_balance';

    if (service === 'commercial') {
      categoryLabel = 'Commercial Masonry';
      categoryIcon = 'business';
    } else if (service === 'residential') {
      categoryLabel = 'Home Masonry (Patios, Steps & Walls)';
      categoryIcon = 'home';
    } else if (service === 'remodeling') {
      categoryLabel = 'Home Remodeling & Stone Veneer';
      categoryIcon = 'architecture';
    } else if (service === 'chimney') {
      categoryLabel = 'Chimney Repair & Rebuild';
      categoryIcon = 'fireplace';
    } else if (service === 'waterproofing') {
      categoryLabel = 'Foundation & Waterproofing';
      categoryIcon = 'water_damage';
    }

    const valueDrivers = [
      'Direct Owner Oversight (No Subcontractors)',
      'Authentic Custom Lime Mortar Matching',
      'No Franchise Markups or Sales Commissions'
    ];

    if (service === 'historic') {
      if (scope === 'small') {
        baseRange = '$1,200 - $2,800';
        competitorRange = '$1,750 - $4,100';
        savingsRange = '$550 - $1,300';
        savingsPercent = '30% Savings';
        baseTime = '1-2 Days';
        summaryText = 'Targeted historic tuckpointing, mortar matching, and localized brick repair.';
      } else if (scope === 'medium') {
        baseRange = '$3,500 - $8,500';
        competitorRange = '$5,100 - $12,400';
        savingsRange = '$1,600 - $3,900';
        savingsPercent = '31% Savings';
        baseTime = '3-5 Days';
        summaryText = 'Full chimney or facade section historic repointing with lime mortar blending.';
      } else {
        baseRange = '$9,000 - $22,000+';
        competitorRange = '$13,500 - $32,000+';
        savingsRange = '$4,500 - $10,000+';
        savingsPercent = '33% Savings';
        baseTime = '1-3 Weeks';
        summaryText = 'Comprehensive historic building restoration, landmark facade rebuild, or major foundation work.';
      }
    } else if (service === 'chimney') {
      if (scope === 'small') {
        baseRange = '$800 - $1,800';
        competitorRange = '$1,250 - $2,700';
        savingsRange = '$450 - $900';
        savingsPercent = '35% Savings';
        baseTime = '1 Day';
        summaryText = 'Chimney crown repair, flashing reseal, and targeted mortar repointing.';
      } else if (scope === 'medium') {
        baseRange = '$2,500 - $5,500';
        competitorRange = '$3,800 - $8,200';
        savingsRange = '$1,300 - $2,700';
        savingsPercent = '34% Savings';
        baseTime = '2-3 Days';
        summaryText = 'Partial chimney rebuild from roofline up with new concrete crown.';
      } else {
        baseRange = '$6,000 - $14,000+';
        competitorRange = '$9,200 - $20,500+';
        savingsRange = '$3,200 - $6,500+';
        savingsPercent = '33% Savings';
        baseTime = '4-7 Days';
        summaryText = 'Complete ground-up or roof-down chimney rebuild with flue liner replacement.';
      }
    } else if (service === 'residential') {
      if (scope === 'small') {
        baseRange = '$1,500 - $3,800';
        competitorRange = '$2,200 - $5,500';
        savingsRange = '$700 - $1,700';
        savingsPercent = '31% Savings';
        baseTime = '1-2 Days';
        summaryText = 'Step repair, small paver walkway, or sitting wall masonry.';
      } else if (scope === 'medium') {
        baseRange = '$4,000 - $9,500';
        competitorRange = '$6,100 - $14,200';
        savingsRange = '$2,100 - $4,700';
        savingsPercent = '33% Savings';
        baseTime = '3-5 Days';
        summaryText = 'Custom flagstone patio, retaining wall up to 30 ft, or stone entryway.';
      } else {
        baseRange = '$10,000 - $28,000+';
        competitorRange = '$15,200 - $41,000+';
        savingsRange = '$5,200 - $13,000+';
        savingsPercent = '33% Savings';
        baseTime = '1-2 Weeks';
        summaryText = 'Large outdoor living space, multi-tiered retaining wall system, or complete masonry redesign.';
      }
    } else if (service === 'remodeling') {
      if (scope === 'small') {
        baseRange = '$2,000 - $4,500';
        competitorRange = '$2,900 - $6,500';
        savingsRange = '$900 - $2,000';
        savingsPercent = '31% Savings';
        baseTime = '1-3 Days';
        summaryText = 'Interior stone accent wall or exterior veneer entryway touch-up.';
      } else if (scope === 'medium') {
        baseRange = '$5,000 - $12,000';
        competitorRange = '$7,500 - $17,800';
        savingsRange = '$2,500 - $5,800';
        savingsPercent = '32% Savings';
        baseTime = '3-6 Days';
        summaryText = 'Masonry room addition facade, complete stone fireplace surround, or structural opening.';
      } else {
        baseRange = '$13,000 - $32,000+';
        competitorRange = '$19,500 - $46,000+';
        savingsRange = '$6,500 - $14,000+';
        savingsPercent = '33% Savings';
        baseTime = '1-3 Weeks';
        summaryText = 'House raising, foundation pier support system, and whole-home stone exterior overhaul.';
      }
    } else if (service === 'waterproofing') {
      if (scope === 'small') {
        baseRange = '$1,800 - $4,000';
        competitorRange = '$2,750 - $6,000';
        savingsRange = '$950 - $2,000';
        savingsPercent = '33% Savings';
        baseTime = '2 Days';
        summaryText = 'Interior stone wall repointing & crack repair with waterproofing seal.';
      } else if (scope === 'medium') {
        baseRange = '$4,500 - $11,000';
        competitorRange = '$6,800 - $16,500';
        savingsRange = '$2,300 - $5,500';
        savingsPercent = '33% Savings';
        baseTime = '3-5 Days';
        summaryText = 'Exterior excavation, wall repair, membrane application, and wall bracing.';
      } else {
        baseRange = '$12,000 - $30,000+';
        competitorRange = '$18,500 - $45,000+';
        savingsRange = '$6,500 - $15,000+';
        savingsPercent = '34% Savings';
        baseTime = '1-2 Weeks';
        summaryText = 'Complete house foundation structural rebuild, underpinning, or house raising.';
      }
    } else if (service === 'commercial') {
      if (scope === 'small') {
        baseRange = '$2,500 - $6,000';
        competitorRange = '$3,800 - $9,000';
        savingsRange = '$1,300 - $3,000';
        savingsPercent = '33% Savings';
        baseTime = '2-4 Days';
        summaryText = 'Storefront brick tuckpointing, lintel repair, or localized commercial maintenance.';
      } else if (scope === 'medium') {
        baseRange = '$6,500 - $16,000';
        competitorRange = '$9,800 - $24,000';
        savingsRange = '$3,300 - $8,000';
        savingsPercent = '33% Savings';
        baseTime = '1-2 Weeks';
        summaryText = 'Commercial CMU block construction, parapet wall rebuilding, or elevation repointing.';
      } else {
        baseRange = '$18,000 - $45,000+';
        competitorRange = '$27,000 - $65,000+';
        savingsRange = '$9,000 - $20,000+';
        savingsPercent = '33% Savings';
        baseTime = '2-4 Weeks';
        summaryText = 'Full commercial building facade overhaul, institutional church stone restoration, or major blockwork.';
      }
    }

    return {
      categoryLabel,
      categoryIcon,
      range: baseRange,
      competitorRange,
      savingsRange,
      savingsPercent,
      timeframe: baseTime,
      description: summaryText,
      valueDrivers
    };
  });

  ngAfterViewInit() {
    this.destroyRef.onDestroy(() => this.disconnectSectionObserver());
    this.setupSectionObserver();
  }

  private disconnectSectionObserver() {
    if (this.sectionObserver) {
      this.sectionObserver.disconnect();
      this.sectionObserver = null;
    }
  }

  private setupSectionObserver() {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (this.activePage() !== 'home') return;

    this.disconnectSectionObserver();

    const sectionIds = [
      'hero',
      'historic-restoration',
      'home-masonry',
      'home-remodeling',
      'commercial-masonry',
      'services',
      'gallery',
      'calculator',
      'about',
      'contact'
    ];

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        if (this.activePage() !== 'home') return;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            this.activeSection.set(entry.target.id);
          }
        });
      },
      {
        threshold: [0.25, 0.5],
        rootMargin: '-80px 0px -40% 0px'
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el && this.sectionObserver) {
        this.sectionObserver.observe(el);
      }
    });
  }

  onEscapeKey() {
    this.isResidentialDropdownOpen.set(false);
    this.isCompetitorsDropdownOpen.set(false);
    if (this.selectedImage()) {
      this.closeLightbox();
    }
    if (this.isAskExpertModalOpen()) {
      this.closeAskExpertModal();
    }
    if (this.isMobileMenuOpen()) {
      this.closeMobileMenu();
    }
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  openResidentialDropdown() {
    this.isCompetitorsDropdownOpen.set(false);
    this.isResidentialDropdownOpen.set(true);
  }

  closeResidentialDropdown() {
    this.isResidentialDropdownOpen.set(false);
  }

  toggleResidentialDropdown() {
    this.isCompetitorsDropdownOpen.set(false);
    this.isResidentialDropdownOpen.update(v => !v);
  }

  toggleMobileResidential() {
    this.isMobileResidentialOpen.update(v => !v);
  }

  openCompetitorsDropdown() {
    this.isResidentialDropdownOpen.set(false);
    this.isCompetitorsDropdownOpen.set(true);
  }

  closeCompetitorsDropdown() {
    this.isCompetitorsDropdownOpen.set(false);
  }

  toggleCompetitorsDropdown() {
    this.isResidentialDropdownOpen.set(false);
    this.isCompetitorsDropdownOpen.update(v => !v);
  }

  toggleMobileCompetitors() {
    this.isMobileCompetitorsOpen.update(v => !v);
  }

  toggleDarkMode() {
    this.darkMode.update(v => !v);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  navigateSection(secId: string) {
    const wasOnCompetitors = this.activePage() === 'competitors';
    this.activePage.set('home');
    this.activeSection.set(secId);
    this.isResidentialDropdownOpen.set(false);
    this.isMobileResidentialOpen.set(false);
    this.isCompetitorsDropdownOpen.set(false);
    this.isMobileCompetitorsOpen.set(false);
    this.closeMobileMenu();

    const scrollTarget = () => {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      if (secId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(secId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (wasOnCompetitors) {
      setTimeout(() => {
        this.setupSectionObserver();
        scrollTarget();
      }, 0);
    } else {
      scrollTarget();
    }
  }

  estimateService(serviceId: string) {
    this.calcService.set(serviceId);
    this.navigateSection('calculator');
  }

  openCompetitorsPage(sectionId = 'top') {
    this.disconnectSectionObserver();
    this.activePage.set('competitors');
    this.activeSection.set(sectionId === 'top' ? 'competitors' : sectionId);
    this.isResidentialDropdownOpen.set(false);
    this.isMobileResidentialOpen.set(false);
    this.isCompetitorsDropdownOpen.set(false);
    this.isMobileCompetitorsOpen.set(false);
    this.closeMobileMenu();

    setTimeout(() => {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 0);
  }

  navigateBreadcrumb(target: string) {
    const cleanId = target.replace('#', '');
    if (cleanId === 'competitors-top') {
      this.openCompetitorsPage('top');
      return;
    }
    this.navigateSection(cleanId);
  }

  setCategory(cat: 'all' | 'historic' | 'residential' | 'remodeling' | 'commercial' | 'gallery') {
    this.activeCategory.set(cat);
    this.activeSection.set('gallery');
  }

  openLightbox(item: GalleryItem) {
    this.selectedImage.set(item);
  }

  closeLightbox() {
    this.selectedImage.set(null);
  }

  launchBeforeAfterComparison(item: GalleryItem) {
    if (item.beforeAfterProjectId) {
      this.activeBeforeAfterProjectId.set(item.beforeAfterProjectId);
    }
    this.closeLightbox();
    const el = document.getElementById('before-after');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  toggleFaq(index: number) {
    if (this.openFaqIndex() === index) {
      this.openFaqIndex.set(null);
    } else {
      this.openFaqIndex.set(index);
    }
  }

  applyEstimateToForm() {
    const serviceName = this.services.find(s => s.id === this.calcService())?.title || 'Masonry Project';
    const est = this.calculatedEstimate();

    this.formSubmitted.set(false);
    this.contactForm.patchValue({
      message: `I used your Project Calculator for a ${serviceName} project (${this.calcScope()} scope). Estimated range: ${est.range}. Summary: ${est.description}`
    });

    // Scroll to contact form smoothly
    this.navigateSection('contact');
  }

  submitForm() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.formSubmitted.set(true);
  }

  resetForm() {
    this.formSubmitted.set(false);
    this.contactForm.reset();
  }

  private updateSeoMeta(sec: string, cat: string, selectedImg: GalleryItem | null) {
    let title = 'Clark & Wolcott | Historic Masonry & Remodeling Rochester NY';
    let description = 'Clark & Wolcott provides expert historic masonry restoration, custom lime mortar tuckpointing, chimney rebuilding, residential stone & brickwork, and home remodeling in Rochester, NY. 35+ years experience.';
    let imageUrl = '/images/Historic Restoration/420027_565074536849778_301498888_n.jpg';

    if (selectedImg) {
      title = `${selectedImg.title} | Clark & Wolcott Portfolio`;
      description = `${selectedImg.description} ${selectedImg.location ? 'Location: ' + selectedImg.location + '.' : ''} Master masonry restoration and custom stone/brickwork by Clark & Wolcott.`;
      imageUrl = selectedImg.imageUrl;
    } else {
      switch (sec) {
        case 'historic-restoration':
          title = 'Historic Masonry & Lime Mortar Restoration | Clark & Wolcott Rochester NY';
          description = 'Specialized historic landmark masonry restoration, custom lime mortar testing and matching, tuckpointing, and period brick repair by Clark & Wolcott in Rochester, NY.';
          imageUrl = '/images/Historic Restoration/420027_565074536849778_301498888_n.jpg';
          break;
        case 'home-masonry':
          title = 'Residential Stone & Brick Masonry | Patios & Retaining Walls Rochester NY';
          description = 'Custom natural stone patios, brick steps, retaining walls, outdoor fire pits, and walkways engineered for Upstate NY homes by Clark & Wolcott.';
          imageUrl = '/images/Home Masonry/photo_1201688573188368.jpg';
          break;
        case 'home-remodeling':
          title = 'Masonry Remodeling & Structural Upgrades | Clark & Wolcott Rochester NY';
          description = 'Exterior stone veneer installations, interior stone fireplace accent walls, structural pier support, and masonry house additions in Greater Rochester.';
          imageUrl = '/images/Home Remodeling/photo_1124788804211679.jpg';
          break;
        case 'commercial-masonry':
          title = 'Commercial Masonry & Storefront Repair | Clark & Wolcott Rochester NY';
          description = 'Commercial CMU block construction, storefront brick repointing, lintel repair, and parapet wall rebuilding by Clark & Wolcott in Rochester, NY.';
          imageUrl = '/images/Commercial Masonry/photo_565078396849392.jpg';
          break;
        case 'services':
          title = 'Masonry Services & Chimney Repair | Clark & Wolcott Rochester NY';
          description = 'Comprehensive masonry services in Rochester, NY including historic preservation, chimney rebuilds, basement waterproofing, and stone patios.';
          imageUrl = '/images/Historic Restoration/549274_565074393516459_1267360324_n.jpg';
          break;
        case 'gallery':
          if (cat === 'historic') {
            title = 'Historic Restoration Portfolio | Clark & Wolcott Rochester NY';
            description = 'Browse our gallery of historic brick tuckpointing, custom lime mortar matching, and landmark estate restoration projects in Rochester and Finger Lakes.';
            imageUrl = '/images/Historic Restoration/531727_565074726849759_393066758_n.jpg';
          } else if (cat === 'residential') {
            title = 'Residential Masonry Portfolio | Clark & Wolcott Rochester NY';
            description = 'Explore custom bluestone patios, red brick walkways, stacked stone retaining walls, and fireplaces built throughout Rochester, NY.';
            imageUrl = '/images/Home Masonry/photo_1201688606521698.jpg';
          } else if (cat === 'remodeling') {
            title = 'Home Remodeling Portfolio | Clark & Wolcott Rochester NY';
            description = 'View interior ledger stone walls, exterior stone veneer house transformations, and foundation pier upgrades by Clark & Wolcott.';
            imageUrl = '/images/Home Remodeling/photo_1124788820878344.jpg';
          } else if (cat === 'commercial') {
            title = 'Commercial Masonry Portfolio | Clark & Wolcott Rochester NY';
            description = 'View commercial building facade repairs, CMU block work, church stone restoration, and storefront brickwork projects across Rochester, NY.';
            imageUrl = '/images/Commercial Masonry/photo_565078396849392.jpg';
          } else {
            title = 'Masonry & Restoration Work Gallery | Clark & Wolcott Rochester NY';
            description = 'Portfolio of master brick repointing, custom stone patios, fireplace rebuilds, and structural foundation repairs across Rochester, NY.';
            imageUrl = '/images/gallery/photo_767347569955806.jpg';
          }
          break;
        case 'calculator':
          title = 'Masonry Estimate Calculator | Clark & Wolcott Rochester NY';
          description = 'Calculate estimated cost ranges and project timeframes for historic restoration, chimney repair, residential stone patios, and basement waterproofing.';
          imageUrl = '/images/Historic Restoration/420027_565074536849778_301498888_n.jpg';
          break;
        case 'about':
          title = 'About Clark & Wolcott | Master Mason & Restoration Specialist Rochester NY';
          description = 'Clark & Wolcott has provided over 35 years of continuous master masonry, historic preservation, and architectural restoration excellence in Rochester, NY.';
          imageUrl = '/images/Historic Restoration/663_565075226849709_701324705_n.jpg';
          break;
        case 'contact':
          title = 'Contact Clark & Wolcott Masonry | Free Consultations Rochester NY';
          description = 'Get in touch with Clark & Wolcott. Call 585-261-3180 or request a consultation online for historic restoration and residential masonry.';
          imageUrl = '/images/Historic Restoration/420027_565074536849778_301498888_n.jpg';
          break;
        case 'competitors':
        case 'comparison':
        case 'pricing':
        case 'leaders':
        case 'risk':
        case 'sources':
        case 'guide':
          title = 'Clark & Wolcott vs. Rochester Competitors | Market Intelligence Report';
          description = 'Compare Clark & Wolcott Masonry against Rochester NY competitors across pricing benchmarks, custom lime mortar standards, and Monroe County records.';
          imageUrl = '/images/Historic Restoration/420027_565074536849778_301498888_n.jpg';
          break;
        default:
          break;
      }
    }

    // Set page title
    this.titleService.setTitle(title);

    // Update Meta tags
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    this.metaService.updateTag({ property: 'og:image', content: imageUrl });

    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:description', content: description });
    this.metaService.updateTag({ name: 'twitter:image', content: imageUrl });
  }
}
