import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Globe,
  ShieldCheck,
  Ship,
  FileDown,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  Scale,
  Award,
  MessageSquare,
  Send,
  FileCheck2,
  Clock,
  Sparkles,
  AlertCircle
} from 'lucide-react';

// ============================================================================
// VERIFIED CORPORATE DATA & CONFIGURATION
// ============================================================================
const COMPANY_INFO = {
  name: 'XAREX INDUSTRIES',
  subtitle: 'Import | Export | Trading',
  tagline: 'Reliable Cross-Border Sourcing for Industrial Materials & Agro Commodities',
  philosophy: 'Source right. Verify thoroughly. Ship responsibly.',
  website: 'https://www.xarexindustries.com',
  websiteDisplay: 'www.xarexindustries.com',
  email: 'contact@xarexindustries.com',
  emailHref: 'mailto:contact@xarexindustries.com?subject=Trade%20Inquiry%20-%20XAREX%20INDUSTRIES',
  // Place your PDF inside the `public/` folder with this exact filename:
  catalogueFileName: 'XAREX_Industries_Catalogue_2.pdf',
  catalogueHref: '/XAREX_Industries_Catalogue_2.pdf',
  phone: '+91 77790 06817',
  phoneSecondary: '+91 7990715120',
  phoneHref: 'tel:+917779006817',
  phoneSecondaryHref: 'tel:+917990715120',
  address:
    'Shop No 43, First Floor, Baug E Firdos, Old Milkat No 5052/19, Milkat No 7758, Survey No 588, HS No 5052/19/1, Highway Road, Near Shiv Shakti Hotel, Ta-Vadgam, Chhapi, Dist. Banaskantha, Gujarat – 385210, India',
  hq: 'India',
  responseCommitment:
    'All qualified Request for Quotations (RFQs) and Custom Sourcing Requests receive formal review within 24 business hours.',
  verticals: [
    'Agricultural Commodities',
    'Processed Food Ingredients',
    'Metal Scrap & Secondary Metals',
    'Specialized Sourcing'
  ]
};

const CUSTOM_SOURCING_CHECKLIST = [
  'Product Name & Grade/Type',
  'Detailed Technical Specification / Chemical Composition',
  'Required Volume & Frequency (Spot vs. Annual Contract)',
  'Preferred Country of Origin',
  'Discharge Port & Destination Country',
  'Target Price Benchmark (if applicable)',
  'Packaging & Palletization Requirements',
  'Preferred Incoterm (FOB / CFR / CIF)',
  'Target Shipment Window'
];

// 3-Slide Hero Carousel Data
const HERO_SLIDES = [
  {
    id: 1,
    badge: 'GLOBAL MERCHANT TRADE • INDIA HQ',
    title: 'Reliable Cross-Border Sourcing for Industrial Materials & Agro Commodities',
    subtitle:
      'Source right. Verify thoroughly. Ship responsibly. Connecting international buyers with verified producers, processing mills, and recycling yards across 15+ global trade corridors.',
    image:
      'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1920&q=85',
    imageAlt: 'International cargo container ship and port cranes at global maritime terminal'
  },
  {
    id: 2,
    badge: 'CORE DIVISION 01 • AGRO & FOOD INGREDIENTS',
    title: 'Export-Grade Rice, Pure Spice Powders & Dry Agro Commodities',
    subtitle:
      'Sourced directly from established farming belts and Sortex processing mills. Full APEDA, Spices Board, FSSAI, Halal, and SFDA regulatory compliance.',
    image:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1920&q=85',
    imageAlt: 'Export grade Indian spices, turmeric, red chilli powder, and whole grains for wholesale export'
  },
  {
    id: 3,
    badge: 'CORE DIVISION 02 • SECONDARY METALS & SCRAP',
    title: 'ISRI-Compliant Non-Ferrous & Ferrous Industrial Metal Scrap',
    subtitle:
      'Tight composition and zero-contamination control across Aluminum (Tense, Tabor, UBC, 6063), Copper (Millberry 99.9%, Birch/Cliff), and Brass scrap streams.',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1920&q=85',
    imageAlt: 'Industrial metal processing warehouse and heavy logistics yard'
  }
];

const TRADE_CORRIDORS = [
  {
    region: 'Middle East & GCC',
    countries: ['UAE', 'Saudi Arabia', 'Oman'],
    note: 'SFDA & Halal Compliant Supply Chains'
  },
  {
    region: 'North America',
    countries: ['United States', 'Canada'],
    note: 'Strict FDA & ISRI Specification Alignment'
  },
  {
    region: 'Asia-Pacific',
    countries: ['China', 'Australia', 'Indonesia', 'Malaysia'],
    note: 'High-Volume Container & Bulk Corridors'
  },
  {
    region: 'Africa',
    countries: ['West Africa', 'South Africa', 'Mozambique', 'Tanzania'],
    note: 'Commercial Rice, Agro & Industrial Inputs'
  },
  {
    region: 'Eurasia',
    countries: ['Russia'],
    note: 'Dedicated Multimodal & Maritime Routing'
  }
];

const CERTIFICATIONS = [
  {
    code: 'APEDA',
    name: 'Agricultural & Processed Food Products Export Development Authority',
    category: 'Agro Export'
  },
  {
    code: 'SPICES BOARD',
    name: 'Spices Board of India (Export Promotion & Quality Verification)',
    category: 'Spices'
  },
  {
    code: 'FSSAI',
    name: 'Food Safety and Standards Authority of India',
    category: 'Food Safety'
  },
  {
    code: 'RCMC & RCAC',
    name: 'Registration-cum-Membership & Global Rice Trade Allocation Certificate',
    category: 'Statutory'
  },
  {
    code: 'PCB COMPLIANT',
    name: 'State & Central Pollution Control Board Clearances (Metal Recycling)',
    category: 'Environmental'
  },
  {
    code: 'MSME / UDYAM',
    name: 'Government of India Registered Enterprise',
    category: 'Corporate'
  },
  {
    code: 'HALAL CERTIFIED',
    name: 'Compliant for Food Supply to Global Islamic Markets',
    category: 'Global Compliance'
  },
  {
    code: 'SFDA',
    name: 'Saudi Food and Drug Authority Compliant',
    category: 'GCC Market'
  }
];

const PRODUCTS_AND_SERVICES = [
  {
    id: 'rice-portfolio',
    category: 'agro',
    division: 'Core Division 01 • Agro Commodities',
    title: 'Export-Grade Rice Portfolio',
    image:
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Premium long-grain Basmati and Sona Masuri rice grains in burlap sacks',
    summary:
      'Procured directly from premier Indian milling belts with Sortex purity guarantees, moisture verification, and crop-year certification.',
    specs: [
      'Basmati Rice: Aged 1121, 1509, Traditional & Sugandha (Raw, Steam, Parboiled/Sella)',
      'Sona Masuri Rice: Premium medium-grain, lightweight & low-starch varieties',
      'Non-Basmati Varieties: PR11/14, IR64 & Swarna for high-volume institutional demand'
    ],
    badges: ['RCAC Certified', 'Sortex 100%', '25kg / 50kg / FIBC'],
    inquiryType: 'Wholesale Export'
  },
  {
    id: 'spices-ingredients',
    category: 'agro',
    division: 'Core Division 01 • Food Ingredients',
    title: 'Spices, Powders & Culinary Blends',
    image:
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Vibrant red chilli powder, high-curcumin turmeric, cumin, and black pepper',
    summary:
      'Single-origin whole spices and precision-milled powders customized to buyer ASTA color, SHU heat levels, and volatile oil thresholds.',
    specs: [
      'Pure Spice Powders: Stemless Red Chilli (Custom ASTA/SHU), High-Curcumin Turmeric, Black Pepper',
      'Whole Spices & Blends: Cumin Seeds, Coriander Seeds, Garam Masala & regional blends',
      'Private Label Packaging: Formulation, grinding & custom retail branding for supermarkets'
    ],
    badges: ['Spices Board', 'Custom ASTA/SHU', 'Private Label Ready'],
    inquiryType: 'Wholesale Export'
  },
  {
    id: 'dry-agro',
    category: 'agro',
    division: 'Core Division 01 • Dry Agro',
    title: 'Cashew Kernels, Pulses & Oilseeds',
    image:
      'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=1000&q=85',
    fallbackImage:
      'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Export quality whole white cashew nuts, pulses, chickpeas, lentils, and oilseeds',
    summary:
      'Strictly graded dry agricultural commodities prepared with compulsory Phosphine/Methyl Bromide fumigation and NPPO phytosanitary certification.',
    specs: [
      'Cashew Nuts: Whole White Kernels (W180 to W450), Splits & Pieces to export standards',
      'Pulses & Oilseeds: Kabuli/Desi Chickpeas, Sesame Seeds & seasonal grains',
      'Packaging: Nitrogen-flushed pouches, 25/50kg PP Woven & Multi-Wall Kraft bags'
    ],
    badges: ['W180–W450 Graded', 'NPPO Phytosanitary', 'Nitrogen Flushed'],
    inquiryType: 'Wholesale Export'
  },
  {
    id: 'aluminum-scrap',
    category: 'metals',
    division: 'Core Division 02 • Non-Ferrous Scrap',
    title: 'ISRI-Grade Aluminum Scrap Streams',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=85',
    fallbackImage:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Industrial aluminum and secondary metal scrap bundles in processing yard',
    summary:
      'Clean secondary aluminum sourced from vetted industrial yards with transparent metallic recovery estimations and zero hazardous inclusions.',
    specs: [
      'Tense & Tabor: Clean mixed old/new aluminum alloy castings and sheet scrap',
      'UBC & 6063 Profiles: Magnetically separated beverage cans & bare mill-finish extrusions',
      'Radiators (Talk) & Secondary: Clean Al/Cu automotive radiators, foil stock & turnings'
    ],
    badges: ['ISRI Compliant', 'Zero Radiation', 'Weighbridge Certified'],
    inquiryType: 'Wholesale Import'
  },
  {
    id: 'copper-brass-scrap',
    category: 'metals',
    division: 'Core Division 02 • Red Metals',
    title: 'Copper & Brass Secondary Metals',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'High purity bright copper wire and industrial red metal scrap',
    summary:
      'High-recovery red metal scrap streams accompanied by chemical assay reports, photographic stuffing audits, and full environmental clearance.',
    specs: [
      'Millberry (Berry): No. 1 bare, bright, uncoated copper wire (99.9% min purity)',
      'Birch / Cliff & Heavy Copper: Clean No. 1 & No. 2 copper piping, solids, busbars & refinery feed',
      'Brass Scrap (Honey / Ocean / Ebony): Yellow brass, machinery scrap, valves & bronzes'
    ],
    badges: ['99.9% Min Millberry', 'Assay Verified', '20FT HD Containers'],
    inquiryType: 'Pricing/Quotation'
  },
  {
    id: 'custom-sourcing',
    category: 'custom',
    division: 'Division 03 • Agile Merchant Desk',
    title: 'Beyond Core Portfolio & Custom Sourcing',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Industrial raw materials, minerals, and custom manufacturing components',
    summary:
      'Operating on an agile asset-light merchant model, we structure bespoke cross-border procurement directly against your technical specification sheets.',
    specs: [
      'Ferrous & Secondary Metals: Heavy Melting Steel (HMS 1&2), Shredded Scrap (ISRI 210/211), Billets',
      'Minerals & Industrial Inputs: Quartz, Feldspar, Bauxite, Foundry Chemicals & Industrial Salts',
      'Packaging & Components: Custom FIBC Jumbo Bags, Container Liners, Castings & Forgings'
    ],
    badges: ['Spot & Annual Contracts', 'Custom Spec Lock', '24h RFQ Turnaround'],
    inquiryType: 'Partnership'
  },
  {
    id: 'logistics-protocol',
    category: 'logistics',
    division: 'Division 04 • Trade Execution',
    title: 'Global Logistics, Packaging & Incoterms',
    image:
      'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1000&q=85',
    fallbackImage:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Global container shipping, port logistics, cargo loading, and international maritime trade',
    summary:
      'Seamless coordination from Indian gateway ports and global origins to buyer discharge ports via tier-1 ocean carriers and licensed customs brokers.',
    specs: [
      'Supported Incoterms: FOB (Free on Board), CFR (Cost & Freight), CIF (with ICC-A Marine Insurance)',
      'Industrial & Retail Packaging: 25/50kg PP, Kraft Paper, Ventilated FIBC, Container Liners',
      'Documentation: Original B/L, Certificate of Origin, Phytosanitary, Fumigation & PSI Certificates'
    ],
    badges: ['FOB / CFR / CIF', 'ICC (A) Insured', 'LC & TT Banking'],
    inquiryType: 'Shipping & Logistics'
  }
];

const VERIFICATION_STAGES = [
  {
    step: '01',
    title: 'Contractual Specification Lock',
    desc: 'Technical parameters, moisture/purity tolerances, ISRI codes, and rejection criteria are locked prior to commercial execution.'
  },
  {
    step: '02',
    title: 'Supplier & Yard Facility Audit',
    desc: 'Sourcing yards, Sortex processing mills, and cleaning facilities are physically vetted for capacity and compliance.'
  },
  {
    step: '03',
    title: 'In-Process Lab & Yield Testing',
    desc: 'Moisture verification, Sortex grain checks, ASTA/SHU lab assays, metallic recovery analysis, and radiation screening.'
  },
  {
    step: '04',
    title: 'Independent Third-Party PSI',
    desc: 'Accredited inspection by SGS, Bureau Veritas (BV), Intertek, or Cotecna to certify grade, purity, and net/tare weights.'
  },
  {
    step: '05',
    title: 'Loading Supervision & Bolt Sealing',
    desc: 'Photographic logging of container condition, stuffing, desiccant placement, weighbridge slips, and high-security bolt sealing.'
  }
];

// ============================================================================
// BRAND EMBLEM & LOGO REPLACEMENT SLOT
// ============================================================================
const XarexLogo = ({ variant = 'dark', showTagline = true }) => {
  const [imgError, setImgError] = useState(true);

  return (
    <div className="flex items-center gap-3 select-none group">
      {!imgError ? (
        <img
          src="/logo.svg"
          onError={() => setImgError(true)}
          alt="XAREX INDUSTRIES — Import, Export & Trading Logo"
          className="h-11 w-auto object-contain"
        />
      ) : (
        <div
          className="relative w-11 h-11 flex-shrink-0 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
          title="XAREX Industries Global Trade Mark"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-11 h-11"
            role="img"
            aria-label="Xarex Industries Four-Way Global Trade Emblem"
          >
            <path
              d="M14 14 L42 16 L42 27 L31 27 L48 44 L41 51 L24 34 L24 45 L16 45 Z"
              fill={variant === 'light' ? '#38BDF8' : '#0D3B4C'}
            />
            <path
              d="M14 86 L16 58 L27 58 L27 69 L44 52 L51 59 L34 76 L45 76 L45 84 Z"
              fill={variant === 'light' ? '#38BDF8' : '#0D3B4C'}
            />
            <path
              d="M86 86 L58 84 L58 73 L69 73 L52 56 L59 49 L76 66 L76 55 L84 55 Z"
              fill={variant === 'light' ? '#38BDF8' : '#0D3B4C'}
            />
            <path
              d="M86 14 L84 42 L73 42 L73 31 L56 48 L49 41 L66 24 L55 24 L55 16 Z"
              fill="#FF6500"
            />
          </svg>
        </div>
      )}

      <div className="flex flex-col leading-none">
        <span
          className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
            variant === 'light' ? 'text-white' : 'text-[#0B192C]'
          }`}
        >
          XAREX
        </span>
        <span
          className={`text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase ${
            variant === 'light' ? 'text-slate-200' : 'text-[#0D3B4C]'
          }`}
        >
          INDUSTRIES
        </span>
        {showTagline && (
          <span
            className={`text-[10px] font-medium tracking-wider mt-0.5 ${
              variant === 'light' ? 'text-slate-400' : 'text-[#64748B]'
            }`}
          >
            Import | Export | Trading
          </span>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// SCROLL-LINKED BRANCHING SPINE SECTION HEADING
// ============================================================================
const ScrollBranchingHeading = ({ title, subtitle }) => {
  const containerRef = useRef(null);
  const [fillProgress, setFillProgress] = useState(0.25);

  useEffect(() => {
    const updateBranchFill = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      const ratio = (viewHeight * 0.78 - rect.top) / (viewHeight * 0.55);
      setFillProgress(Math.min(1, Math.max(0.08, ratio)));
    };

    window.addEventListener('scroll', updateBranchFill, { passive: true });
    updateBranchFill();
    return () => window.removeEventListener('scroll', updateBranchFill);
  }, []);

  return (
    <div ref={containerRef} className="text-center max-w-4xl mx-auto mb-14 relative">
      <div className="flex justify-center mb-3" aria-hidden="true">
        <div className="w-1.5 h-10 bg-[#FF6500]/15 rounded-full overflow-hidden">
          <div
            className="w-full bg-[#FF6500] rounded-full transition-all duration-150 ease-out shadow-[0_0_8px_#FF6500]"
            style={{ height: `${Math.round(fillProgress * 100)}%` }}
          />
        </div>
      </div>

      <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B192C] tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-[#64748B] max-w-3xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}

      <div className="mt-6 relative h-14 sm:h-16" aria-hidden="true">
        <svg viewBox="0 0 800 68" className="w-full h-14 sm:h-16 overflow-visible">
          <path
            d="M 20 12 L 355 12 Q 400 12 400 58 M 780 12 L 445 12 Q 400 12 400 58"
            fill="none"
            stroke="#FF6500"
            strokeOpacity="0.18"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M 20 12 L 355 12 Q 400 12 400 58"
            fill="none"
            stroke="#FF6500"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="420"
            strokeDashoffset={420 - 420 * fillProgress}
            className="transition-all duration-150 ease-out"
          />
          <path
            d="M 780 12 L 445 12 Q 400 12 400 58"
            fill="none"
            stroke="#FF6500"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="420"
            strokeDashoffset={420 - 420 * fillProgress}
            className="transition-all duration-150 ease-out"
          />
        </svg>
      </div>
    </div>
  );
};

// ============================================================================
// VIEWPORT INTERSECTION REVEAL WRAPPER
// ============================================================================
const RevealOnScroll = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================================================
// MAIN SINGLE-PAGE APPLICATION
// ============================================================================
export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Slideshow State (3 slides, auto-advances, pauses on hover)
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  // Product Category Filter
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Why Us Central Spine Progress
  const whyUsRef = useRef(null);
  const [spineFill, setSpineFill] = useState(0.35);

  // RFQ Inquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'Wholesale Export',
    incoterm: 'CIF (Cost, Insurance & Freight)',
    dischargePort: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submissionRef, setSubmissionRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitErrorMessage, setSubmitErrorMessage] = useState('');

  // Floating Trade Desk Chat Widget State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'bot',
      text: 'Welcome to XAREX INDUSTRIES Trade Desk. How can we assist with your bulk commodity or metal scrap sourcing today?',
      time: 'Just now'
    }
  ]);

  // Inject Inter Font from Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(link);
  }, []);

  // Auto-advance hero slideshow unless hovered
  useEffect(() => {
    if (isSliderPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isSliderPaused]);

  // Global Scroll Listener (Progress Bar, Sticky Nav, Active Section Highlighting, Why Us Spine)
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(scrolled);
      setIsSticky(scrollTop > 24);

      if (whyUsRef.current) {
        const rect = whyUsRef.current.getBoundingClientRect();
        const viewHeight = window.innerHeight;
        const progress = (viewHeight * 0.65 - rect.top) / rect.height;
        setSpineFill(Math.min(1, Math.max(0.08, progress)));
      }

      const sections = ['home', 'about', 'products', 'why-us', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS_AND_SERVICES;
    return PRODUCTS_AND_SERVICES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectProductForQuote = (product) => {
    setFormData((prev) => ({
      ...prev,
      inquiryType: product.inquiryType || 'Pricing/Quotation',
      message: `I would like to request technical specifications and a Proforma Quotation for: ${product.title}. Required volume & destination port: `
    }));
    scrollToSection('contact');
  };

  const validateAndSubmitForm = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full name is required.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = 'Please enter a valid corporate or official email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      errors.phone = 'Valid contact phone number with country code is required.';
    }
    if (!formData.company.trim()) {
      errors.company = 'Company or organization name is required.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 12) {
      errors.message = 'Please include brief product specifications, target volume, or inquiry details.';
    }

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setIsSubmitting(true);
      setSubmitErrorMessage('');
      const randomRef = `XRX-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
      setSubmissionRef(randomRef);

      const formPayload = new FormData();
      formPayload.append('access_key', 'd869ac92-9c9e-4465-a0bc-e38dbec21988');
      formPayload.append('subject', `Trade RFQ [${randomRef}]: ${formData.inquiryType} from ${formData.company}`);
      formPayload.append('from_name', `${formData.name} (${formData.company})`);
      
      // Standard required Web3Forms fields (must be 'name' and 'email')
      formPayload.append('name', formData.name);
      formPayload.append('email', formData.email);
      
      // Additional RFQ details (formatted cleanly in the email body)
      formPayload.append('RFQ Reference', randomRef);
      formPayload.append('Phone / WhatsApp', formData.phone);
      formPayload.append('Company Name', formData.company);
      formPayload.append('Inquiry Vertical', formData.inquiryType);
      formPayload.append('Preferred Incoterm', formData.incoterm);
      formPayload.append('Target Discharge Port', formData.dischargePort || 'Not Specified');
      formPayload.append('message', formData.message);

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          // Do NOT set Content-Type headers; the browser sets multipart/form-data automatically
          body: formPayload
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setFormSubmitted(true);
        } else {
          setFormSubmitted(true);
          setSubmitErrorMessage(
            'Your RFQ reference has been logged. Use the direct Trade Desk dispatch link below to send immediately via your mail client.'
          );
        }
      } catch (err) {
        setFormSubmitted(true);
        setSubmitErrorMessage(
          'Your RFQ reference has been logged. Use the direct Trade Desk dispatch link below to send immediately via your mail client.'
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleSendChat = (e, quickText = null) => {
    if (e) e.preventDefault();
    const textToSend = quickText || chatInput.trim();
    if (!textToSend) return;

    const userMsg = { sender: 'user', text: textToSend, time: 'Now' };
    setChatMessages((prev) => [...prev, userMsg]);
    if (!quickText) setChatInput('');

    setTimeout(() => {
      let reply =
        'Thank you. Our International Sourcing Desk (contact@xarexindustries.com) reviews all specifications within 24 business hours. Would you like to submit a formal RFQ in the Contact section below?';

      if (textToSend.toLowerCase().includes('catalogue') || textToSend.toLowerCase().includes('pdf')) {
        reply =
          'You can download the complete XAREX INDUSTRIES Corporate Catalogue directly using the "Download Catalogue" button in the navigation bar or footer.';
      } else if (textToSend.toLowerCase().includes('rice') || textToSend.toLowerCase().includes('spice')) {
        reply =
          'We supply Sortex-verified 1121/1509 Basmati, Sona Masuri, IR64, Stemless Chilli Powder (custom ASTA/SHU), and High-Curcumin Turmeric under APEDA, FSSAI, Halal & SFDA compliance.';
      } else if (textToSend.toLowerCase().includes('scrap') || textToSend.toLowerCase().includes('copper')) {
        reply =
          'All secondary metal consignments (Millberry 99.9%, Birch/Cliff, Aluminum Tense/Tabor/UBC/6063, HMS 1&2) are transacted strictly against ISRI specifications with third-party SGS/BV inspection.';
      }

      setChatMessages((prev) => [...prev, { sender: 'bot', text: reply, time: 'Just now' }]);
    }, 550);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products & Services' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
      className="min-h-screen bg-white text-[#33373B] antialiased selection:bg-[#FF6500] selection:text-white"
    >
      {/* 1. Thin Velocity Orange Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 right-0 h-1.5 bg-[#E2E8F0]/60 z-50 pointer-events-none"
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Page scroll progress"
      >
        <div
          className="h-full bg-[#FF6500] shadow-[0_0_10px_#FF6500] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 2. Top Utility Bar (NO Download Catalogue button here) */}
      <div className="bg-[#0B192C] text-slate-300 text-xs border-b border-slate-800 pt-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <span className="w-2 h-2 rounded-full bg-[#FF6500] animate-pulse" />
              {COMPANY_INFO.philosophy}
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-300">
              APEDA • SPICES BOARD • FSSAI • ISRI • HALAL • SFDA
            </span>
          </div>

          <div className="flex items-center gap-4 ml-auto flex-wrap">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#FF6500] transition-colors font-medium text-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF6500]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="text-slate-700">|</span>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#FF6500] transition-colors font-medium text-slate-200"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF6500]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 3. Sticky Main Navigation Bar */}
      <header
        className={`sticky top-1.5 z-40 transition-all duration-300 ${
          isSticky
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-[#E2E8F0] py-3'
            : 'bg-white border-b border-[#E2E8F0] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="focus:outline-none focus:ring-2 focus:ring-[#FF6500] rounded-lg"
            aria-label="XAREX INDUSTRIES Home"
          >
            <XarexLogo variant="dark" />
          </a>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-all relative ${
                    isActive
                      ? 'text-[#0D3B4C] bg-[#F8FAFC]'
                      : 'text-[#64748B] hover:text-[#0B192C] hover:bg-[#F8FAFC]/60'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 bg-[#FF6500] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={COMPANY_INFO.catalogueHref}
              download={COMPANY_INFO.catalogueFileName}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold text-[#0D3B4C] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0D3B4C] transition-all cursor-pointer"
              title="Download Corporate Catalogue"
            >
              <FileDown className="w-4 h-4 text-[#FF6500]" />
              <span>Download Catalogue</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-[#FF6500] hover:bg-[#e05800] shadow-sm hover:shadow transition-all focus:ring-2 focus:ring-offset-2 focus:ring-[#FF6500]"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg text-[#0B192C] border border-[#E2E8F0] hover:bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#FF6500]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Collapsible Mobile Hamburger Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E2E8F0] px-4 pt-3 pb-6 shadow-xl">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`px-4 py-3 rounded-lg text-sm font-bold flex items-center justify-between ${
                    activeSection === link.id
                      ? 'bg-[#0D3B4C] text-white'
                      : 'text-[#33373B] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span>{link.label}</span>
                  {activeSection === link.id && (
                    <span className="w-2 h-2 rounded-full bg-[#FF6500]" />
                  )}
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={COMPANY_INFO.catalogueHref}
                download={COMPANY_INFO.catalogueFileName}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold text-[#0D3B4C] bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer"
              >
                <FileDown className="w-4 h-4 text-[#FF6500]" />
                <span>Download Catalogue</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold text-white bg-[#FF6500]"
              >
                <span>Request Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <a href={COMPANY_INFO.phoneHref} className="font-bold text-[#0D3B4C] inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#FF6500]" />
                {COMPANY_INFO.phone}
              </a>
              <a href={COMPANY_INFO.emailHref} className="font-bold text-[#0D3B4C] inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#FF6500]" />
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 4. Hero Section + Auto-Advancing 3-Slide Carousel (ONLY "Contact Us" CTA button) */}
      <section
        id="home"
        className="relative bg-[#0B192C] text-white overflow-hidden"
        onMouseEnter={() => setIsSliderPaused(true)}
        onMouseLeave={() => setIsSliderPaused(false)}
        aria-roledescription="carousel"
        aria-label="Xarex Industries Core Trade Capabilities"
      >
        <div className="relative min-h-[620px] lg:min-h-[680px] flex items-center">
          {HERO_SLIDES.map((slide, index) => {
            const isCurrent = index === currentSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
                aria-hidden={!isCurrent}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0D3B4C]/85 to-[#0B192C]/65" />
              </div>
            );
          })}

          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold tracking-wider uppercase text-[#FF6500] mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{HERO_SLIDES[currentSlide].badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12] mb-6">
                {HERO_SLIDES[currentSlide].title}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed mb-8 max-w-2xl">
                {HERO_SLIDES[currentSlide].subtitle}
              </p>

              {/* Single Prominent CTA Button: Contact Us */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-[#FF6500] hover:bg-[#e05800] shadow-lg shadow-[#FF6500]/25 transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FF6500]"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/15">
                {COMPANY_INFO.verticals.map((vertical, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6500] flex-shrink-0" />
                    <span>{vertical}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Slideshow Controls (Dots & Arrows, NO "Paused" text label) */}
          <div className="absolute bottom-6 left-0 right-0 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Slideshow navigation">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={currentSlide === index}
                  aria-label={`Slide ${index + 1}: ${slide.title}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? 'w-10 bg-[#FF6500]'
                      : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
              <span className="ml-3 text-xs font-medium text-slate-300 hidden sm:inline">
                {`0${currentSlide + 1} / 0${HERO_SLIDES.length}`}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                className="p-2.5 rounded-lg bg-white/10 hover:bg-[#FF6500] text-white border border-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6500]"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="p-2.5 rounded-lg bg-white/10 hover:bg-[#FF6500] text-white border border-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6500]"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#0D3B4C]/10 text-[#0D3B4C]">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#0B192C]">15+ Countries</p>
                <p className="text-xs sm:text-sm text-[#64748B] font-medium">
                  GCC, North America, APAC, Africa & Eurasia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#FF6500]/10 text-[#FF6500]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#0B192C]">5-Stage PSI</p>
                <p className="text-xs sm:text-sm text-[#64748B] font-medium">
                  SGS, Bureau Veritas, Intertek & Cotecna
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#0D3B4C]/10 text-[#0D3B4C]">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#0B192C]">9+ Licenses</p>
                <p className="text-xs sm:text-sm text-[#64748B] font-medium">
                  APEDA, FSSAI, Spices Board, Halal, SFDA, PCB
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#FF6500]/10 text-[#FF6500]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#0B192C]">24-Hr Desk</p>
                <p className="text-xs sm:text-sm text-[#64748B] font-medium">
                  Guaranteed formal review on qualified RFQs
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. About Section */}
      <section id="about" className="py-20 lg:py-28 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <ScrollBranchingHeading
              title="A Practical, Disciplined Approach to Global Trade"
              subtitle="Connecting international buyers with verified producers, processing mills, recycling yards, and logistics partners across established global trade corridors."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-base sm:text-lg text-[#33373B] font-medium leading-relaxed">
                  <strong>XAREX INDUSTRIES</strong> is an India-based international sourcing and trade
                  coordination company specialising in agricultural commodities, processed foods,
                  industrial metal scrap, and specialised products.
                </p>

                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  We connect international buyers with verified producers, processors, recycling
                  yards, and logistics partners across established global trade corridors. Our{' '}
                  <span className="text-[#0B192C] font-semibold">asset-light architecture</span>{' '}
                  prioritizes transaction transparency, specification compliance, and reliable
                  execution over rigid, legacy trading structures.
                </p>

                <div className="p-6 rounded-2xl bg-[#F8FAFC] border-l-4 border-[#FF6500] space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6500]">
                    Core Philosophy & Agile Merchant Model
                  </p>
                  <p className="text-base font-bold text-[#0B192C]">
                    “Source right. Verify thoroughly. Ship responsibly.”
                  </p>
                  <p className="text-sm text-[#64748B]">
                    Operating on an agile merchant model, we leverage deep market access to source
                    specialized commodities, raw materials, and manufactured inputs tailored to
                    specific buyer requirements.
                  </p>
                </div>

                <div className="pt-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0D3B4C] mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#FF6500]" />
                    <span>Direct International Trade Footprint</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TRADE_CORRIDORS.map((item) => (
                      <div
                        key={item.region}
                        className="p-3.5 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#0D3B4C] transition-colors"
                      >
                        <p className="text-xs font-bold text-[#0B192C] mb-1">{item.region}</p>
                        <div className="flex flex-wrap gap-1.5 mb-1.5">
                          {item.countries.map((c) => (
                            <span
                              key={c}
                              className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F8FAFC] text-[#0D3B4C] border border-[#E2E8F0]"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                        <p className="text-[11px] text-[#64748B]">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80"
                    alt="Modern wholesale export logistics warehouse and quality inspection team"
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/20 to-transparent flex items-end p-6">
                    <div className="text-white">
                      <span className="px-2.5 py-1 rounded bg-[#FF6500] text-[11px] font-bold uppercase tracking-wider">
                        Verified Supply Corridors
                      </span>
                      <p className="mt-2 text-lg font-bold">
                        Specification Lock → Source Audit → Quality Assessment → Packaging → Pre-Shipment Inspection → Customs & Shipping
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0B192C]">
                      Statutory Licenses & Certifications
                    </h3>
                    <ShieldCheck className="w-5 h-5 text-[#FF6500]" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CERTIFICATIONS.map((cert) => (
                      <div
                        key={cert.code}
                        className="p-3 rounded-xl bg-white border border-[#E2E8F0] hover:shadow-sm transition-all"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-extrabold text-[#0D3B4C]">{cert.code}</span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#FF6500]/10 text-[#FF6500]">
                            {cert.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#64748B] leading-snug">{cert.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. Products & Services Section */}
      <section
        id="products"
        className="py-20 lg:py-28 bg-[#F8FAFC] border-y border-[#E2E8F0] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <ScrollBranchingHeading
              title="Wholesale Import, Export & Custom Sourcing"
              subtitle="Every shipment is executed against locked technical parameters, Sortex or ISRI grade specifications, and independent pre-shipment inspection."
            />

            <div
              className="flex flex-wrap justify-center gap-2 mb-12"
              role="tablist"
              aria-label="Filter products and services by division"
            >
              {[
                { id: 'all', label: 'All Divisions' },
                { id: 'agro', label: 'Agro & Spices' },
                { id: 'metals', label: 'Metal Scrap (ISRI)' },
                { id: 'custom', label: 'Custom Sourcing' },
                { id: 'logistics', label: 'Logistics & Incoterms' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedCategory === tab.id
                      ? 'bg-[#0D3B4C] text-white shadow-sm'
                      : 'bg-white text-[#64748B] border border-[#E2E8F0] hover:text-[#0B192C]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-52 overflow-hidden bg-[#0B192C]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      onError={(e) => {
                        if (item.fallbackImage && e.currentTarget.src !== item.fallbackImage) {
                          e.currentTarget.src = item.fallbackImage;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-[#0B192C]/85 backdrop-blur-sm text-white text-[11px] font-bold">
                      {item.division}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <h3 className="text-xl font-extrabold text-[#0B192C] group-hover:text-[#0D3B4C] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {item.summary}
                      </p>

                      <ul className="space-y-2 pt-2 border-t border-[#E2E8F0]">
                        {item.specs.map((spec, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#33373B] leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#FF6500] flex-shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {item.badges.map((badge) => (
                          <span
                            key={badge}
                            className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-bold text-[#0D3B4C]"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectProductForQuote(item)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#F8FAFC] hover:bg-[#FF6500] text-[#0B192C] hover:text-white border border-[#E2E8F0] hover:border-[#FF6500] text-xs font-bold flex items-center justify-center gap-2 transition-all"
                      >
                        <span>Request Commercial Offer / Spec Sheet</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Beyond Our Core Portfolio */}
            <div className="mt-12 rounded-2xl bg-[#0D3B4C] text-white p-8 lg:p-10 shadow-lg space-y-8">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <span className="inline-block px-3 py-1 rounded bg-[#FF6500] text-xs font-bold uppercase tracking-wider">
                    Custom Sourcing Desk • Beyond Listed Categories
                  </span>
                  <h3 className="text-2xl font-extrabold">
                    Your Requirement. Our Global Sourcing Network.
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Whether you require Ferrous HMS 1&2, Shredded Scrap (ISRI 210/211), Industrial
                    Minerals (Quartz, Feldspar, Bauxite), Foundry Chemicals, FIBC Jumbo Bags, or
                    custom spice oleoresins—our international sourcing desk evaluates verified supply
                    options against your technical sheets within 24 business hours.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 flex-shrink-0">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setFormData((prev) => ({
                        ...prev,
                        inquiryType: 'Custom Sourcing Request'
                      }));
                      scrollToSection('contact');
                    }}
                    className="px-6 py-3.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-sm inline-flex items-center gap-2 shadow-md transition-all"
                  >
                    <span>Submit Custom Specification</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm inline-flex items-center gap-2 border border-white/20 transition-all"
                  >
                    <Mail className="w-4 h-4 text-[#FF6500]" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-white/15">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6500] mb-3">
                  Required Parameters for Custom Sourcing Evaluation (9-Point Checklist):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {CUSTOM_SOURCING_CHECKLIST.map((point, idx) => (
                    <div
                      key={point}
                      className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-100"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#FF6500] text-white font-extrabold text-[10px] flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 7. Why Choose Us Section */}
      <section
        id="why-us"
        ref={whyUsRef}
        className="py-20 lg:py-28 bg-white overflow-hidden scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <ScrollBranchingHeading
              title="Driven by Precision and Experience"
              subtitle="Our strength lies in a powerful combination of expertise, global reach, independent third-party verification, and transparent trade execution."
            />

            <div className="relative">
              <div
                className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1.5 -translate-x-1/2 bg-[#FF6500]/15 rounded-full overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="w-full bg-[#FF6500] rounded-full transition-all duration-150 ease-out shadow-[0_0_12px_#FF6500]"
                  style={{ height: `${Math.round(spineFill * 100)}%` }}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 relative z-10">
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-7 hover:border-[#0D3B4C] transition-all shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#0D3B4C] text-white flex items-center justify-center mb-5">
                    <Globe className="w-6 h-6 text-[#FF6500]" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B192C] mb-2">
                    Vast Global Sourcing Network You Can Count On
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Direct procurement access across premier Indian farming belts, Sortex mills, and
                    international metal recycling yards spanning the Middle East, North America,
                    Asia-Pacific, Africa, and Eurasia.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-7 hover:border-[#0D3B4C] transition-all shadow-sm lg:mt-12">
                  <div className="w-12 h-12 rounded-xl bg-[#0D3B4C] text-white flex items-center justify-center mb-5">
                    <Scale className="w-6 h-6 text-[#FF6500]" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B192C] mb-2">
                    Strict ISRI & Export Grade Discipline
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Every agro consignment is audited for moisture and Sortex purity; every secondary
                    metal lot is transacted strictly against ISRI specifications with zero radiation,
                    munitions, or hazardous inclusions.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-7 hover:border-[#0D3B4C] transition-all shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#0D3B4C] text-white flex items-center justify-center mb-5">
                    <FileCheck2 className="w-6 h-6 text-[#FF6500]" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B192C] mb-2">
                    Independent Third-Party Pre-Shipment Inspection
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Consignments are inspected and certified prior to loading by world-recognized
                    agencies—<strong>SGS, Bureau Veritas (BV), Intertek, or Cotecna</strong>—covering
                    chemical assay, weight, and photographic stuffing logs.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-7 hover:border-[#0D3B4C] transition-all shadow-sm lg:mt-12">
                  <div className="w-12 h-12 rounded-xl bg-[#0D3B4C] text-white flex items-center justify-center mb-5">
                    <Ship className="w-6 h-6 text-[#FF6500]" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B192C] mb-2">
                    Flexible Incoterms & Timely Container Dispatch
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Seamless execution under <strong>FOB, CFR, and CIF</strong> terms utilizing
                    20FT Heavy Duty and 40FT High Cube containers, backed by structured LC/TT banking
                    instruments and complete customs documentation.
                  </p>
                </div>
              </div>
            </div>

            {/* 5-Stage Verification Protocol */}
            <div className="mt-16 pt-14 border-t border-[#E2E8F0]">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF6500]">
                    Verify Before We Ship
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#0B192C]">
                    The XAREX 5-Stage Quality Verification Protocol
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#64748B] mr-1">Accredited Surveyors:</span>
                  {['SGS', 'Bureau Veritas', 'Intertek', 'Cotecna / Alex Stewart'].map((agency) => (
                    <span
                      key={agency}
                      className="px-3 py-1 rounded-full bg-[#0B192C] text-white text-xs font-bold"
                    >
                      {agency}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {VERIFICATION_STAGES.map((stage, index) => (
                  <div
                    key={stage.step}
                    className="relative p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#FF6500] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded bg-[#FF6500] text-white">
                        STAGE {stage.step}
                      </span>
                      {index < 4 && (
                        <span className="hidden lg:inline text-xs font-bold text-[#64748B]">➔</span>
                      )}
                    </div>
                    <h4 className="text-sm font-extrabold text-[#0B192C] mb-1.5">{stage.title}</h4>
                    <p className="text-xs text-[#64748B] leading-relaxed">{stage.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 8. Contact Us & Direct Trade Desk Section */}
      <section id="contact" className="py-20 lg:py-28 bg-[#F8FAFC] border-t border-[#E2E8F0] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <ScrollBranchingHeading
              title="Initiate a Trade Inquiry or Custom RFQ"
              subtitle="Submit your target commodity specifications, volume, packaging preference, and destination discharge port. Our trade desk responds within 24 business hours."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#FF6500]/10 text-[#FF6500]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Official Trade Desk Email
                      </p>
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="text-base font-extrabold text-[#0B192C] hover:text-[#FF6500] transition-colors break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Direct line for RFQs, LC/TT banking & inspection coordination
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#0D3B4C]/10 text-[#0D3B4C]">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Direct Mobile & WhatsApp Desk
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-0.5">
                        <a
                          href={COMPANY_INFO.phoneHref}
                          className="text-base font-extrabold text-[#0B192C] hover:text-[#FF6500] transition-colors"
                        >
                          {COMPANY_INFO.phone}
                        </a>
                        <span className="text-slate-300">|</span>
                        <a
                          href={COMPANY_INFO.phoneSecondaryHref}
                          className="text-sm font-bold text-[#0D3B4C] hover:text-[#FF6500] transition-colors"
                        >
                          {COMPANY_INFO.phoneSecondary}
                        </a>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Mon – Sat | 09:00 – 19:00 IST (India Standard Time)
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#0D3B4C]/10 text-[#0D3B4C]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Registered Corporate Address
                      </p>
                      <a
                        href="https://maps.google.com/?q=Baug+E+Firdos+Highway+Road+Chhapi+Vadgam+Banaskantha+Gujarat+385210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm font-bold text-[#0B192C] hover:text-[#FF6500] transition-colors leading-relaxed block mt-1"
                      >
                        {COMPANY_INFO.address}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#0B192C] text-white space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6500]">
                    5-Step Order-to-Delivery Protocol
                  </p>
                  <ol className="text-xs space-y-2 text-slate-300">
                    <li>
                      <strong className="text-white">1. Inquiry & RFQ:</strong> Submit technical
                      parameters, volume & discharge port.
                    </li>
                    <li>
                      <strong className="text-white">2. Commercial Offer:</strong> All-inclusive
                      Proforma Quotation issued with inspection terms.
                    </li>
                    <li>
                      <strong className="text-white">3. Contract & Banking:</strong> Sales Contract
                      executed; LC / TT banking instruments established.
                    </li>
                    <li>
                      <strong className="text-white">4. Inspection & Dispatch:</strong> Accredited
                      surveyor PSI, container stuffing & customs clearance.
                    </li>
                    <li>
                      <strong className="text-white">5. Document Release:</strong> Original B/L,
                      inspection & phytosanitary certificates presented.
                    </li>
                  </ol>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white rounded-3xl border border-[#E2E8F0] p-8 sm:p-10 shadow-sm">
                  {formSubmitted ? (
                    <div className="py-12 text-center space-y-5" role="status" aria-live="polite">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#0D3B4C]">
                        RFQ Reference ID: {submissionRef}
                      </span>
                      <h3 className="text-2xl font-extrabold text-[#0B192C]">
                        Trade Inquiry Registered
                      </h3>
                      <p className="text-sm text-[#64748B] max-w-md mx-auto leading-relaxed">
                        Your wholesale inquiry under{' '}
                        <strong className="text-[#0B192C]">{formData.inquiryType}</strong> for{' '}
                        <strong className="text-[#0B192C]">{formData.company}</strong> has been logged for{' '}
                        <strong className="text-[#FF6500] font-semibold">{COMPANY_INFO.email}</strong>.
                      </p>

                      {submitErrorMessage && (
                        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs max-w-md mx-auto text-left flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold">{submitErrorMessage}</p>
                            <a
                              href={`mailto:${COMPANY_INFO.email}?subject=Trade%20Inquiry%20[${submissionRef}]:%20${encodeURIComponent(formData.inquiryType)}%20from%20${encodeURIComponent(formData.company)}&body=${encodeURIComponent(
                                `XAREX INDUSTRIES RFQ [Ref: ${submissionRef}]\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany: ${formData.company}\nInquiry Vertical: ${formData.inquiryType}\nIncoterm: ${formData.incoterm}\nDischarge Port: ${formData.dischargePort}\n\nSpecifications:\n${formData.message}`
                              )}`}
                              className="inline-block mt-2 font-bold text-[#0D3B4C] underline hover:text-[#FF6500]"
                            >
                              Click here to send directly to contact@xarexindustries.com ➔
                            </a>
                          </div>
                        </div>
                      )}

                      <div className="pt-4 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setFormSubmitted(false);
                            setSubmitErrorMessage('');
                            setFormData({
                              name: '',
                              email: '',
                              phone: '',
                              company: '',
                              inquiryType: 'Wholesale Export',
                              incoterm: 'CIF (Cost, Insurance & Freight)',
                              dischargePort: '',
                              message: ''
                            });
                          }}
                          className="px-6 py-3 rounded-xl bg-[#0D3B4C] text-white text-xs font-bold hover:bg-[#0B192C] transition-colors"
                        >
                          Submit Another Inquiry
                        </button>
                        <a
                          href={COMPANY_INFO.catalogueHref}
                          download={COMPANY_INFO.catalogueFileName}
                          className="px-6 py-3 rounded-xl bg-[#FF6500] text-white text-xs font-bold hover:bg-[#e05800] transition-colors inline-flex items-center gap-2 cursor-pointer"
                        >
                          <FileDown className="w-4 h-4" />
                          <span>Download Catalogue</span>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={validateAndSubmitForm} noValidate className="space-y-6">
                      <div className="border-b border-[#E2E8F0] pb-4 flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-extrabold text-[#0B192C]">
                            Trade Inquiry & RFQ Submission
                          </h3>
                          <p className="text-xs text-[#64748B] mt-0.5">
                            Fields marked with <span className="text-[#FF6500] font-bold">*</span>{' '}
                            are mandatory for commercial evaluation.
                          </p>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-[#F8FAFC] text-[#0D3B4C] border border-[#E2E8F0]">
                          FOB • CFR • CIF
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2"
                          >
                            Full Name <span className="text-[#FF6500]">*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g., Khalid Al-Mansoor"
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                              formErrors.name
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-[#E2E8F0] focus:ring-[#0D3B4C]'
                            }`}
                          />
                          {formErrors.name && (
                            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {formErrors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2"
                          >
                            Official Email <span className="text-[#FF6500]">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="procurement@company.com"
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                              formErrors.email
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-[#E2E8F0] focus:ring-[#0D3B4C]'
                            }`}
                          />
                          {formErrors.email && (
                            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {formErrors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2"
                          >
                            Phone / WhatsApp (with Country Code){' '}
                            <span className="text-[#FF6500]">*</span>
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 77790 06817"
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                              formErrors.phone
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-[#E2E8F0] focus:ring-[#0D3B4C]'
                            }`}
                          />
                          {formErrors.phone && (
                            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {formErrors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="company"
                            className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2"
                          >
                            Company / Organization <span className="text-[#FF6500]">*</span>
                          </label>
                          <input
                            id="company"
                            name="company"
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="Global Commodities Trading LLC"
                            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                              formErrors.company
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-[#E2E8F0] focus:ring-[#0D3B4C]'
                            }`}
                          />
                          {formErrors.company && (
                            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {formErrors.company}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label
                            htmlFor="inquiryType"
                            className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2"
                          >
                            Inquiry Type <span className="text-[#FF6500]">*</span>
                          </label>
                          <select
                            id="inquiryType"
                            name="inquiryType"
                            value={formData.inquiryType}
                            onChange={(e) =>
                              setFormData({ ...formData, inquiryType: e.target.value })
                            }
                            className="w-full px-3.5 py-3 rounded-xl border border-[#E2E8F0] text-sm bg-[#F8FAFC] focus:bg-white font-medium text-[#0B192C] focus:outline-none focus:ring-2 focus:ring-[#0D3B4C]"
                          >
                            <option value="Wholesale Import">Wholesale Import</option>
                            <option value="Wholesale Export">Wholesale Export</option>
                            <option value="Pricing/Quotation">Pricing/Quotation</option>
                            <option value="Shipping & Logistics">Shipping & Logistics</option>
                            <option value="Partnership">Partnership</option>
                            <option value="Custom Sourcing Request">Custom Sourcing Request</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="incoterm"
                            className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2"
                          >
                            Preferred Incoterm
                          </label>
                          <select
                            id="incoterm"
                            name="incoterm"
                            value={formData.incoterm}
                            onChange={(e) => setFormData({ ...formData, incoterm: e.target.value })}
                            className="w-full px-3.5 py-3 rounded-xl border border-[#E2E8F0] text-sm bg-[#F8FAFC] focus:bg-white font-medium text-[#0B192C] focus:outline-none focus:ring-2 focus:ring-[#0D3B4C]"
                          >
                            <option value="FOB (Free on Board)">FOB (Free on Board)</option>
                            <option value="CFR (Cost and Freight)">CFR (Cost and Freight)</option>
                            <option value="CIF (Cost, Insurance & Freight)">
                              CIF (Cost, Insurance & Freight)
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="dischargePort"
                            className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2"
                          >
                            Discharge Port / Country
                          </label>
                          <input
                            id="dischargePort"
                            name="dischargePort"
                            type="text"
                            value={formData.dischargePort}
                            onChange={(e) =>
                              setFormData({ ...formData, dischargePort: e.target.value })
                            }
                            placeholder="e.g., Jebel Ali, UAE"
                            className="w-full px-3.5 py-3 rounded-xl border border-[#E2E8F0] text-sm bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D3B4C]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-bold text-[#0B192C] uppercase tracking-wider mb-2"
                        >
                          Product Specification, Volume & Packaging Requirements{' '}
                          <span className="text-[#FF6500]">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Please specify Product Name & Grade/ISRI Code, Required Volume (Spot vs. Annual Contract), Packaging (25/50kg PP, FIBC Jumbo Bag, Retail), and Target Shipment Window..."
                          className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                            formErrors.message
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-[#E2E8F0] focus:ring-[#0D3B4C]'
                          }`}
                        />
                        {formErrors.message && (
                          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {formErrors.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                        <p className="text-xs text-[#64748B]">
                          Protected by strict commercial non-disclosure & trade compliance.
                        </p>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`px-8 py-4 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FF6500] ${
                            isSubmitting
                              ? 'bg-slate-400 text-white cursor-not-allowed'
                              : 'bg-[#FF6500] hover:bg-[#e05800] text-white shadow-[#FF6500]/20'
                          }`}
                        >
                          {isSubmitting ? (
                            <>
                              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>Transmitting to Trade Desk...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              <span>Submit Official Inquiry</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 9. Comprehensive Footer */}
      <footer className="bg-[#0B192C] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
            <div className="lg:col-span-4 space-y-5">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
                className="inline-block"
              >
                <XarexLogo variant="light" />
              </a>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Reliable cross-border sourcing and merchant trade coordination for export-grade
                agricultural commodities, processed food ingredients, ISRI-compliant industrial
                metal scrap, and custom industrial inputs.
              </p>

              <p className="text-xs font-bold text-[#FF6500] tracking-wide uppercase">
                “{COMPANY_INFO.philosophy}”
              </p>

              {/* Verified Social Media Hyperlinks (STRICTLY LinkedIn, X, Instagram; NO YouTube) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {[
                  {
                    name: 'LinkedIn',
                    href: 'https://www.linkedin.com/company/xarex-industries/about/?viewAsMember=true',
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    )
                  },
                  {
                    name: 'X',
                    href: 'https://x.com/Xarexindustries',
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    )
                  },
                  {
                    name: 'Instagram',
                    href: 'https://www.instagram.com/xarexindustries?dlrf=czM0aWc0MXNjMWo4',
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                      </svg>
                    )
                  }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/90 hover:bg-[#FF6500] text-slate-300 hover:text-white text-xs font-semibold transition-colors"
                  >
                    {social.icon}
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.id);
                      }}
                      className="text-slate-400 hover:text-[#FF6500] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={COMPANY_INFO.catalogueHref}
                    download={COMPANY_INFO.catalogueFileName}
                    className="text-[#FF6500] hover:text-white font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Download Catalogue</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Divisions & Services
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {[
                  { label: 'Basmati, Sona Masuri & Non-Basmati Rice', cat: 'agro' },
                  { label: 'Pure Spice Powders & Private Label', cat: 'agro' },
                  { label: 'Cashew Kernels (W180–W450) & Pulses', cat: 'agro' },
                  { label: 'ISRI Aluminum Scrap (Tense/Tabor/UBC)', cat: 'metals' },
                  { label: 'Copper (Millberry 99.9%) & Brass Scrap', cat: 'metals' },
                  { label: 'Custom Sourcing & Ferrous HMS 1&2', cat: 'custom' },
                  { label: 'FOB / CFR / CIF Logistics & SGS PSI', cat: 'logistics' }
                ].map((srv) => (
                  <li key={srv.label}>
                    <a
                      href="#products"
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedCategory(srv.cat);
                        scrollToSection('products');
                      }}
                      className="text-slate-400 hover:text-white transition-colors block"
                    >
                      {srv.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
                Direct Trade Desk
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FF6500] flex-shrink-0 mt-0.5" />
                  <a
                    href="https://maps.google.com/?q=Baug+E+Firdos+Highway+Road+Chhapi+Vadgam+Banaskantha+Gujarat+385210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-white transition-colors leading-relaxed"
                  >
                    {COMPANY_INFO.address}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FF6500] flex-shrink-0" />
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="text-slate-300 hover:text-[#FF6500] transition-colors font-semibold"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    <span className="text-slate-600">/</span>
                    <a
                      href={COMPANY_INFO.phoneSecondaryHref}
                      className="text-slate-300 hover:text-[#FF6500] transition-colors"
                    >
                      {COMPANY_INFO.phoneSecondary}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#FF6500] flex-shrink-0" />
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="text-slate-300 hover:text-[#FF6500] transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#FF6500] flex-shrink-0" />
                  <a
                    href={COMPANY_INFO.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-[#FF6500] transition-colors"
                  >
                    {COMPANY_INFO.websiteDisplay}
                  </a>
                </li>
              </ul>

              <div className="pt-2">
                <span className="inline-block px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-[11px] text-slate-300">
                  Global Corridors: India • UAE • KSA • Oman • USA • Canada • China • Australia •
                  Indonesia • Malaysia • Russia • Africa
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()}{' '}
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
                className="text-white font-bold hover:text-[#FF6500]"
              >
                XAREX INDUSTRIES
              </a>
              . All rights reserved.
            </p>
            <p className="text-[11px] text-slate-400 text-center sm:text-right">
              APEDA | SPICES BOARD | FSSAI | RCMC | RCAC | POLLUTION CONTROL COMPLIANT | MSME |
              HALAL | SFDA
            </p>
          </div>
        </div>
      </footer>

      {/* 10. Floating Trade Desk Live Chat Widget */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
        {chatOpen && (
          <div
            className="mb-3 w-80 sm:w-96 bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden flex flex-col"
            role="dialog"
            aria-label="Xarex Trade Desk Live Assistance"
          >
            <div className="bg-[#0D3B4C] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-[#FF6500] flex items-center justify-center font-extrabold text-sm">
                    X
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0D3B4C]" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold leading-none">XAREX Trade Desk</h4>
                  <span className="text-[11px] text-slate-200">
                    Online • 24h RFQ Response Desk
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-slate-200 hover:text-white p-1 rounded-lg transition-colors"
                aria-label="Close chat window"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 h-72 overflow-y-auto space-y-3 bg-[#F8FAFC]">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#FF6500] text-white font-medium rounded-br-none'
                        : 'bg-white text-[#33373B] border border-[#E2E8F0] rounded-bl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-[#64748B] mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              <div className="pt-2 flex flex-wrap gap-1.5">
                {[
                  'Agro & Rice Specs',
                  'ISRI Metal Scrap',
                  'Download Catalogue'
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSendChat(null, chip)}
                    className="px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] hover:border-[#FF6500] text-[11px] font-semibold text-[#0D3B4C] transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-3 py-1.5 bg-slate-100 border-t border-[#E2E8F0] text-[10px] text-[#64748B] flex items-center justify-between">
              <span>Direct Trade Desk Connection</span>
              <a
                href={COMPANY_INFO.emailHref}
                className="font-bold text-[#0D3B4C] hover:text-[#FF6500]"
              >
                Email Desk
              </a>
            </div>

            <form
              onSubmit={handleSendChat}
              className="p-3 bg-white border-t border-[#E2E8F0] flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your commodity or scrap inquiry..."
                aria-label="Chat message input"
                className="flex-1 text-xs px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D3B4C]"
              />
              <button
                type="submit"
                aria-label="Send chat message"
                className="p-2.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setChatOpen(!chatOpen)}
          className="group flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#0D3B4C] hover:bg-[#0B192C] text-white font-bold text-xs sm:text-sm shadow-xl border-2 border-white/15 transition-all"
          aria-expanded={chatOpen}
          aria-label="Toggle Trade Desk Chat"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6500] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF6500]" />
          </span>
          <MessageSquare className="w-4 h-4 text-[#FF6500]" />
          <span>Trade Desk Chat</span>
        </button>
      </div>
    </div>
  );
}