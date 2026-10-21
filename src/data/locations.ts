export interface LocationRoi {
  systemKw: number;
  category: "Residential" | "Commercial";
  avgCost: string;
  subsidy: string;
  netCost: string;
  monthlyUnits: number;
  monthlySavings: string;
  paybackYrs: string;
}

export interface LocationData {
  slug: string;
  name: string;
  tagline: string;
  state: string;
  region: string;
  discomName: string;
  discomShort: string;
  discomPortal: string;
  netMeteringDays: string;
  tariffResidential: string;
  tariffCommercial: string;
  annualSolarHours: string;
  heroHeadline: string;
  heroSubheadline: string;
  metaTitle: string;
  metaDescription: string;
  keyHighlights: string[];
  popularNeighborhoods: string[];
  industrialZones: string[];
  roiData: LocationRoi[];
  localTestimonial: {
    name: string;
    locality: string;
    systemSize: string;
    quote: string;
    monthlySavings: string;
    verifiedYear: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  geo: {
    latitude: number;
    longitude: number;
  };
  serviceOffice: {
    address: string;
    phone: string;
    email: string;
  };
}

export const locations: LocationData[] = [
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    tagline: "Headquarters & Primary Operations Hub for Solar EPC Excellence",
    state: "Uttar Pradesh",
    region: "Delhi NCR / Western UP",
    discomName: "Paschimanchal Vidyut Vitran Nigam Ltd (PVVNL / UPPCL)",
    discomShort: "PVVNL",
    discomPortal: "https://pmsuryaghar.gov.in",
    netMeteringDays: "10 - 15 working days",
    tariffResidential: "₹5.50 - ₹7.00 / unit",
    tariffCommercial: "₹8.20 - ₹9.60 / unit",
    annualSolarHours: "310+ sunny days (5.25 kWh/m²/day average)",
    heroHeadline: "Leading Rooftop Solar Installation Company in Ghaziabad",
    heroSubheadline:
      "Save up to 90% on electricity bills with government-empanelled rooftop solar. Direct PM Surya Ghar subsidies up to ₹78,000 and turnkey PVVNL bi-directional net metering.",
    metaTitle: "Solar Panel Installation in Ghaziabad | PM Surya Ghar Subsidy ₹78,000 - Adina Solar",
    metaDescription:
      "Premier rooftop solar installer in Ghaziabad. Turnkey residential & commercial solar plants across Indirapuram, Raj Nagar, Vaishali & Sahibabad with 25-year panel warranty.",
    keyHighlights: [
      "Over 450+ residential and commercial rooftop solar installations delivered in Ghaziabad.",
      "Dedicated PVVNL liaison team for swift solar net-metering synchronization.",
      "Direct DBT subsidy assistance under PM Surya Ghar Muft Bijli Yojana (₹78,000 for 3kW+).",
      "Tier-1 Mono PERC / TOPCon bifacial solar modules with 25-year linear performance warranty.",
    ],
    popularNeighborhoods: [
      "Raj Nagar Extension",
      "Indirapuram (Ahinsa Khand, Niti Khand)",
      "Vaishali (Sectors 1-9)",
      "Vasundhara",
      "Crossings Republik",
      "Kavi Nagar & Shastri Nagar",
      "Govindpuram & Wave City",
      "Chander Nagar & Surya Nagar",
    ],
    industrialZones: [
      "Sahibabad Industrial Area (Sites 4 & 1)",
      "Kavi Nagar Industrial Area",
      "Bulandshahr Road Industrial Area",
      "Loni Industrial Cluster",
      "Meerut Road Industrial Corridor",
    ],
    roiData: [
      {
        systemKw: 3,
        category: "Residential",
        avgCost: "₹1,85,000",
        subsidy: "₹78,000",
        netCost: "₹1,07,000",
        monthlyUnits: 360,
        monthlySavings: "₹2,500 - ₹3,000",
        paybackYrs: "3.2 Years",
      },
      {
        systemKw: 5,
        category: "Residential",
        avgCost: "₹2,75,000",
        subsidy: "₹78,000",
        netCost: "₹1,97,000",
        monthlyUnits: 600,
        monthlySavings: "₹4,200 - ₹5,000",
        paybackYrs: "3.4 Years",
      },
      {
        systemKw: 10,
        category: "Residential",
        avgCost: "₹5,20,000",
        subsidy: "₹78,000",
        netCost: "₹4,42,000",
        monthlyUnits: 1200,
        monthlySavings: "₹9,000 - ₹10,500",
        paybackYrs: "3.6 Years",
      },
      {
        systemKw: 50,
        category: "Commercial",
        avgCost: "₹22,00,000",
        subsidy: "40% Tax Depreciation",
        netCost: "Custom ROI",
        monthlyUnits: 6000,
        monthlySavings: "₹52,000 - ₹60,000",
        paybackYrs: "3.0 Years",
      },
    ],
    localTestimonial: {
      name: "Dr. R. K. Sharma",
      locality: "Raj Nagar Extension, Ghaziabad",
      systemSize: "5 kW On-Grid Solar System",
      quote:
        "Adina Solar handled everything from the structural rooftop mounting to the PVVNL net-metering paperwork. My summer bill plummeted from ₹8,400 to under ₹600 per month!",
      monthlySavings: "₹7,800/month",
      verifiedYear: "2025",
    },
    faqs: [
      {
        question: "How long does PVVNL net-metering take in Ghaziabad?",
        answer:
          "With Adina Solar's dedicated local liaison team, PVVNL inspection and bi-directional meter installation in Ghaziabad is typically completed within 10 to 18 business days after physical system commissioning.",
      },
      {
        question: "How much government subsidy do I get for rooftop solar in Ghaziabad?",
        answer:
          "Under the PM Surya Ghar Muft Bijli Yojana, residential consumers receive ₹33,000 for a 1 kW system, ₹66,000 for a 2 kW system, and a maximum of ₹78,000 for systems 3 kW and higher, deposited directly into your bank account via DBT.",
      },
      {
        question: "Can I install rooftop solar if I live in a high-rise society in Indirapuram or Crossings Republik?",
        answer:
          "Yes! For individual top-floor penthouses or villas, personal rooftop installations can be done with society AOA NOC. For multi-story apartment complexes, we design common-area solar plants for lifts, parking lights, and water pumps that drastically reduce monthly maintenance bills for the entire RWA.",
      },
      {
        question: "What maintenance is required for solar panels in Ghaziabad's dusty environment?",
        answer:
          "Panels need a simple water wash once every 10-15 days to wipe off dust and smog. Adina Solar provides dedicated pressurized cleaning kits and offer annual maintenance contracts (AMC) for worry-free operation.",
      },
      {
        question: "Do industrial units in Sahibabad qualify for commercial solar benefits?",
        answer:
          "Yes. While commercial units do not receive residential subsidies, they qualify for 40% Accelerated Depreciation in the first financial year, slashing corporate tax liabilities alongside ₹8+ per unit electricity savings.",
      },
    ],
    geo: {
      latitude: 28.6692,
      longitude: 77.4538,
    },
    serviceOffice: {
      address: "Plot 42, Commercial Hub, RDC Raj Nagar, Ghaziabad, UP 201002",
      phone: "+91 98260 12345",
      email: "ghaziabad@adinasolar.com",
    },
  },
  {
    slug: "noida",
    name: "Noida",
    tagline: "High-Efficiency Solar Solutions for Modern Homes, IT Parks & High-Rises",
    state: "Uttar Pradesh",
    region: "Gautam Buddha Nagar / Delhi NCR",
    discomName: "Paschimanchal Vidyut Vitran Nigam Ltd (PVVNL Noida Circle)",
    discomShort: "PVVNL Noida",
    discomPortal: "https://pmsuryaghar.gov.in",
    netMeteringDays: "12 - 18 working days",
    tariffResidential: "₹5.80 - ₹7.20 / unit",
    tariffCommercial: "₹8.50 - ₹10.00 / unit",
    annualSolarHours: "315 sunny days (5.3 kWh/m²/day irradiance)",
    heroHeadline: "Premier Solar Panel Installation in Noida",
    heroSubheadline:
      "Transform your villa, penthouse, or corporate facility into an energy-generating asset. Claim ₹78,000 PM Surya Ghar subsidy with seamless PVVNL net metering in Noida.",
    metaTitle: "Solar Panel Installation in Noida | Top Solar EPC Company - Adina Solar",
    metaDescription:
      "Looking for solar rooftop installers in Noida? Adina Solar provides turnkey residential & commercial solar power systems in Sector 62, 137, 150 & Noida Expressway.",
    keyHighlights: [
      "Custom aesthetic elevated pergola structures that preserve rooftop terrace party spaces.",
      "Deep experience with Noida Authority and PVVNL power grid interconnection standards.",
      "Commercial solar EPC for IT/ITES campuses, hospitals, and schools across Noida sectors.",
      "Real-time IoT cloud monitoring app with mobile solar generation alerts.",
    ],
    popularNeighborhoods: [
      "Sector 15A & Sector 14 Villas",
      "Sector 50 & Sector 51",
      "Sector 62 Institutional & Tech Hub",
      "Sector 137 (Purvanchal, Paras, Paramount)",
      "Sector 150 Luxury Sports City",
      "Noida-Greater Noida Expressway Sectors",
      "Sector 74, 76, 78 & 79",
      "Sector 128 & Jaypee Greens",
    ],
    industrialZones: [
      "Sector 63 IT & Garment Export Zone",
      "Sector 80 & 81 Industrial Enclaves",
      "Phase 2 Hosiery & Electronics Complex",
      "Sector 4 & 5 Light Manufacturing",
      "Sector 67 & 68 Corporate Parks",
    ],
    roiData: [
      {
        systemKw: 3,
        category: "Residential",
        avgCost: "₹1,90,000",
        subsidy: "₹78,000",
        netCost: "₹1,12,000",
        monthlyUnits: 360,
        monthlySavings: "₹2,600 - ₹3,200",
        paybackYrs: "3.1 Years",
      },
      {
        systemKw: 5,
        category: "Residential",
        avgCost: "₹2,80,000",
        subsidy: "₹78,000",
        netCost: "₹2,02,000",
        monthlyUnits: 600,
        monthlySavings: "₹4,400 - ₹5,200",
        paybackYrs: "3.3 Years",
      },
      {
        systemKw: 10,
        category: "Residential",
        avgCost: "₹5,30,000",
        subsidy: "₹78,000",
        netCost: "₹4,52,000",
        monthlyUnits: 1200,
        monthlySavings: "₹9,200 - ₹11,000",
        paybackYrs: "3.5 Years",
      },
      {
        systemKw: 100,
        category: "Commercial",
        avgCost: "₹42,00,000",
        subsidy: "Accelerated Depreciation",
        netCost: "Custom ROI",
        monthlyUnits: 12000,
        monthlySavings: "₹1,05,000 - ₹1,20,000",
        paybackYrs: "2.9 Years",
      },
    ],
    localTestimonial: {
      name: "Siddharth Verma",
      locality: "Sector 50 Villa, Noida",
      systemSize: "10 kW Elevated Pergola Solar",
      quote:
        "We didn't want ugly metal clutter on our terrace garden. Adina Solar built an architectural elevated pergola that functions as a shaded rooftop lounge while powering 4 air conditioners all summer!",
      monthlySavings: "₹12,400/month",
      verifiedYear: "2025",
    },
    faqs: [
      {
        question: "Can I use elevated pergola structures so I don't lose my terrace space in Noida?",
        answer:
          "Yes! Over 60% of our Noida installations are elevated 8 to 10 feet using heavy galvanized structural steel, creating a 100% usable waterproof shaded gazebo or terrace garden underneath.",
      },
      {
        question: "What is the solar net-metering procedure with PVVNL Noida?",
        answer:
          "Adina Solar files your online application on the national PM Surya Ghar portal, coordinates the preliminary DISCOM site feasibility check, mounts your system, and obtains the bi-directional net-meter from PVVNL Noida.",
      },
      {
        question: "Is rooftop solar viable for commercial buildings in Sector 62 & 63?",
        answer:
          "Extremely viable. Commercial units pay up to ₹10/unit in Noida. A 50kW to 100kW rooftop installation reduces operational expenses by up to 80% with payback in less than 3 years.",
      },
      {
        question: "How do cloudy monsoon days affect solar generation in Noida?",
        answer:
          "On-grid solar plants continue generating electricity even under overcast skies using diffused daylight (typically 25% to 40% of peak capacity). Grid synchronization ensures uninterrupted power at all times.",
      },
    ],
    geo: {
      latitude: 28.5355,
      longitude: 77.391,
    },
    serviceOffice: {
      address: "Tower B, Logix Cyber Park, Sector 62, Noida, UP 201309",
      phone: "+91 98260 12345",
      email: "noida@adinasolar.com",
    },
  },
  {
    slug: "greater-noida",
    name: "Greater Noida",
    tagline: "Large-Scale Rooftop Solar for Independent Villas, Warehouses & Universities",
    state: "Uttar Pradesh",
    region: "Gautam Buddha Nagar / Greater Noida West",
    discomName: "Noida Power Company Limited (NPCL) / PVVNL",
    discomShort: "NPCL / PVVNL",
    discomPortal: "https://pmsuryaghar.gov.in",
    netMeteringDays: "14 - 20 working days",
    tariffResidential: "₹5.50 - ₹6.80 / unit",
    tariffCommercial: "₹8.00 - ₹9.50 / unit",
    annualSolarHours: "315+ sunny days (5.35 kWh/m²/day)",
    heroHeadline: "Solar Installation in Greater Noida & Greater Noida West",
    heroSubheadline:
      "Power your independent villa, educational institution, or warehouse in Greater Noida with tier-1 on-grid solar. Zero electricity stress, ₹78,000 subsidy & NPCL/PVVNL net metering.",
    metaTitle: "Solar Installation in Greater Noida | NPCL Net Metering - Adina Solar",
    metaDescription:
      "Get top-rated solar rooftop installations in Greater Noida & Greater Noida West (Noida Extension). Subsidies up to ₹78,000, NPCL net metering, and 25-year warranty.",
    keyHighlights: [
      "Extensive experience with NPCL (Noida Power Company Ltd) net-metering regulations.",
      "Specialized high-capacity installations for educational campuses in Knowledge Park.",
      "Custom solutions for independent builder floors and villas in Greater Noida West.",
      "Monocrystalline N-Type TOPCon panels for maximum power in high summer ambient heat.",
    ],
    popularNeighborhoods: [
      "Greater Noida West (Noida Extension / Gaur City)",
      "Pari Chowk & Alpha, Beta, Gamma Sectors",
      "Omega, Delta, Zeta & Chi Sectors",
      "Knowledge Park 1, 2 & 3",
      "Jaypee Greens Resort & Villas",
      "Yamuna Expressway Residential Sectors (18 & 20)",
      "Techzone 4 & Sector 1",
    ],
    industrialZones: [
      "Ecotech Industrial Areas (1 to 16)",
      "Surajpur Industrial Area",
      "Kasna Industrial Area",
      "Toy City & Auto Cluster",
      "Integrated Industrial Township Greater Noida (IITGN)",
    ],
    roiData: [
      {
        systemKw: 3,
        category: "Residential",
        avgCost: "₹1,85,000",
        subsidy: "₹78,000",
        netCost: "₹1,07,000",
        monthlyUnits: 360,
        monthlySavings: "₹2,400 - ₹2,900",
        paybackYrs: "3.2 Years",
      },
      {
        systemKw: 5,
        category: "Residential",
        avgCost: "₹2,75,000",
        subsidy: "₹78,000",
        netCost: "₹1,97,000",
        monthlyUnits: 600,
        monthlySavings: "₹4,100 - ₹4,900",
        paybackYrs: "3.4 Years",
      },
      {
        systemKw: 15,
        category: "Residential",
        avgCost: "₹7,50,000",
        subsidy: "₹78,000",
        netCost: "₹6,72,000",
        monthlyUnits: 1800,
        monthlySavings: "₹13,500 - ₹15,500",
        paybackYrs: "3.5 Years",
      },
      {
        systemKw: 150,
        category: "Commercial",
        avgCost: "₹60,00,000",
        subsidy: "Tax Depreciation",
        netCost: "Custom ROI",
        monthlyUnits: 18000,
        monthlySavings: "₹1,50,000 - ₹1,70,000",
        paybackYrs: "3.1 Years",
      },
    ],
    localTestimonial: {
      name: "Brigadier (Retd.) M. S. Chauhan",
      locality: "Delta 1 Villa, Greater Noida",
      systemSize: "7 kW Solar System",
      quote:
        "The power cuts during extreme summers used to drain our invertor batteries. With on-grid solar connected to NPCL, our daytime ACs run completely free and our bills have zeroed out.",
      monthlySavings: "₹8,900/month",
      verifiedYear: "2024",
    },
    faqs: [
      {
        question: "Does NPCL support net metering for residential solar in Greater Noida?",
        answer:
          "Yes, NPCL supports net metering for approved consumers in Greater Noida. Adina Solar coordinates the complete inspection, meter testing, and interconnection process with NPCL officials.",
      },
      {
        question: "Can institutions in Knowledge Park benefit from solar plants?",
        answer:
          "Yes. Colleges and institutions with large RCC rooftops can install 50kW to 250kW solar systems to cut campus operational costs by up to 75% while achieving green campus accreditation.",
      },
      {
        question: "How long does a rooftop solar installation take in Greater Noida?",
        answer:
          "Physical assembly of panels, inverter, and earthing takes 2 to 4 days. Grid meter commissioning and testing generally concludes within 2 to 3 weeks.",
      },
    ],
    geo: {
      latitude: 28.4744,
      longitude: 77.504,
    },
    serviceOffice: {
      address: "Commercial Complex, Pari Chowk, Greater Noida, UP 201310",
      phone: "+91 98260 12345",
      email: "greaternoida@adinasolar.com",
    },
  },
  {
    slug: "meerut",
    name: "Meerut",
    tagline: "Industrial, Commercial & Agricultural Solar EPC for the Sports & Steel Capital",
    state: "Uttar Pradesh",
    region: "Meerut Division / Western UP",
    discomName: "Paschimanchal Vidyut Vitran Nigam Ltd (PVVNL HQ Meerut)",
    discomShort: "PVVNL HQ",
    discomPortal: "https://pmsuryaghar.gov.in",
    netMeteringDays: "10 - 15 working days",
    tariffResidential: "₹5.40 - ₹6.90 / unit",
    tariffCommercial: "₹8.00 - ₹9.40 / unit",
    annualSolarHours: "310+ sunny days (5.2 kWh/m²/day)",
    heroHeadline: "Trusted Solar Panel Installation Company in Meerut",
    heroSubheadline:
      "Direct access to PVVNL headquarters circle. Transform your factory, sports goods unit, cold storage, or residence with heavy-duty solar systems and ₹78,000 subsidy.",
    metaTitle: "Solar Panel Installation in Meerut | PVVNL Solar Subsidy - Adina Solar",
    metaDescription:
      "Expert solar installer in Meerut. Subsidies up to ₹78,000 for residential rooftops, agricultural solar pumps, and commercial systems across Partapur & Shastri Nagar.",
    keyHighlights: [
      "Direct liaison with PVVNL Urja Bhawan headquarters located in Meerut.",
      "Specialized high-capacity solar solutions for Meerut's famed sports goods & scissor industries.",
      "PM KUSUM agricultural solar pumps for sugarcane and dairy farmers across Meerut district.",
      "Heavy GI hot-dipped mounting structures tested to withstand 150 km/h wind gusts.",
    ],
    popularNeighborhoods: [
      "Shastri Nagar & Saket",
      "Pallavpuram & Modipuram",
      "Kanker Khera & Cantonment",
      "Ganga Nagar & Defense Colony",
      "Delhi-Meerut Expressway Corridor",
      "Abu Lane & Civil Lines",
    ],
    industrialZones: [
      "Partapur Industrial Area",
      "Mohkampur Industrial Complex",
      "Sports Goods Complex (Delhi Road)",
      "Udyog Puram Industrial Area",
      "Sardhana Road Agricultural Belt",
    ],
    roiData: [
      {
        systemKw: 3,
        category: "Residential",
        avgCost: "₹1,80,000",
        subsidy: "₹78,000",
        netCost: "₹1,02,000",
        monthlyUnits: 360,
        monthlySavings: "₹2,400 - ₹2,900",
        paybackYrs: "3.1 Years",
      },
      {
        systemKw: 5,
        category: "Residential",
        avgCost: "₹2,70,000",
        subsidy: "₹78,000",
        netCost: "₹1,92,000",
        monthlyUnits: 600,
        monthlySavings: "₹4,000 - ₹4,800",
        paybackYrs: "3.3 Years",
      },
      {
        systemKw: 25,
        category: "Commercial",
        avgCost: "₹11,50,000",
        subsidy: "Tax Depreciation",
        netCost: "Custom ROI",
        monthlyUnits: 3000,
        monthlySavings: "₹26,000 - ₹30,000",
        paybackYrs: "3.2 Years",
      },
    ],
    localTestimonial: {
      name: "Vipin Tyagi",
      locality: "Partapur Industrial Area, Meerut",
      systemSize: "40 kW Industrial Shed Solar",
      quote:
        "Our factory power cost was eating away our margins. Adina Solar set up a 40kW shed-mounted plant that cut our diesel generator usage to zero during daytime outages.",
      monthlySavings: "₹38,000/month",
      verifiedYear: "2025",
    },
    faqs: [
      {
        question: "How fast is PVVNL net metering processed in Meerut?",
        answer:
          "Because PVVNL's central headquarters (Urja Bhawan) is located in Meerut, administrative clearances are exceptionally fast, typically completing in 10 to 14 days.",
      },
      {
        question: "Can solar pumps be installed under PM KUSUM in Meerut rural areas?",
        answer:
          "Yes, we provide 5 HP to 10 HP solar water pumps for agricultural tube wells with up to 60% combined central and UP state subsidy support under the PM KUSUM scheme.",
      },
      {
        question: "Do factory tin sheds require roof replacement before installing solar?",
        answer:
          "No, we use specialized non-penetrating aluminum standing seam clamps or heavy purlin brackets that install directly onto existing industrial sheds without causing any leaks.",
      },
    ],
    geo: {
      latitude: 28.9845,
      longitude: 77.7064,
    },
    serviceOffice: {
      address: "Delhi Road, Near Partapur Flyover, Meerut, UP 250103",
      phone: "+91 98260 12345",
      email: "meerut@adinasolar.com",
    },
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    tagline: "Turnkey Rooftop Solar for NCR Kothis, Builder Floors & Commercial Complexes",
    state: "Delhi & NCR",
    region: "National Capital Region",
    discomName: "BSES Yamuna / BSES Rajdhani / TPDDL & PVVNL",
    discomShort: "BSES / TPDDL",
    discomPortal: "https://pmsuryaghar.gov.in",
    netMeteringDays: "15 - 25 working days",
    tariffResidential: "₹6.00 - ₹8.00 / unit",
    tariffCommercial: "₹9.00 - ₹11.50 / unit",
    annualSolarHours: "310+ sunny days (5.2 kWh/m²/day)",
    heroHeadline: "Premier Solar Panel Installation Across Delhi NCR",
    heroSubheadline:
      "Beat soaring peak-summer power tariffs across Delhi NCR. Get maximum net-metering solar export credits and claim ₹78,000 PM Surya Ghar subsidy.",
    metaTitle: "Solar Panel Installation in Delhi NCR | Top Solar EPC - Adina Solar",
    metaDescription:
      "Solar EPC contractor serving Delhi NCR, East Delhi & adjoining regions. On-grid solar plants for kothis, apartments, and commercial complexes with fast net-metering.",
    keyHighlights: [
      "Dual expertise in both UP (PVVNL) and Delhi (BSES Yamuna/Rajdhani, Tata Power-DDL) DISCOM rules.",
      "Custom rooftop pergolas and canopy mounts engineered for tight urban roof constraints.",
      "Zero-export controllers and DG synchronization for properties with heavy generator backup.",
      "Full compliance with Delhi Solar Policy and MNRE quality specifications.",
    ],
    popularNeighborhoods: [
      "East Delhi (Anand Vihar, Mayur Vihar, Preet Vihar)",
      "Dilshad Garden & Shahdara",
      "Laxmi Nagar & Vivek Vihar",
      "Patparganj & IP Extension",
      "Kaushambi & Border Enclaves",
    ],
    industrialZones: [
      "Patparganj Industrial Area",
      "Jhilmil Industrial Area",
      "Okhla Industrial Phase 1, 2 & 3",
      "Mayapuri Industrial Area",
    ],
    roiData: [
      {
        systemKw: 3,
        category: "Residential",
        avgCost: "₹1,90,000",
        subsidy: "₹78,000",
        netCost: "₹1,12,000",
        monthlyUnits: 360,
        monthlySavings: "₹2,600 - ₹3,300",
        paybackYrs: "3.1 Years",
      },
      {
        systemKw: 5,
        category: "Residential",
        avgCost: "₹2,85,000",
        subsidy: "₹78,000",
        netCost: "₹2,07,000",
        monthlyUnits: 600,
        monthlySavings: "₹4,500 - ₹5,500",
        paybackYrs: "3.3 Years",
      },
      {
        systemKw: 10,
        category: "Residential",
        avgCost: "₹5,40,000",
        subsidy: "₹78,000",
        netCost: "₹4,62,000",
        monthlyUnits: 1200,
        monthlySavings: "₹9,800 - ₹12,000",
        paybackYrs: "3.4 Years",
      },
    ],
    localTestimonial: {
      name: "Sanjay Singhal",
      locality: "Anand Vihar, Delhi NCR",
      systemSize: "8 kW Rooftop Solar",
      quote:
        "Our kothi consumed massive amounts of electricity for multi-room air conditioning. Adina Solar designed a sleek system that exports surplus energy by day and credited our account directly on the DISCOM bill.",
      monthlySavings: "₹11,200/month",
      verifiedYear: "2025",
    },
    faqs: [
      {
        question: "Can I install solar on a shared floor building in Delhi NCR?",
        answer:
          "Yes. For independent roof rights holders, the installation is straightforward. If roof space is shared among floor owners, the roof area can be demarcated, or a common solar system can be set up for common utilities.",
      },
      {
        question: "Does Adina Solar handle BSES and Tata Power net-metering approvals?",
        answer:
          "Yes, we take care of the entire paperwork, documentation, meter testing fees, and liaison with BSES and Tata Power-DDL to get your bi-directional meter energized.",
      },
    ],
    geo: {
      latitude: 28.6139,
      longitude: 77.209,
    },
    serviceOffice: {
      address: "Adina Solar Regional Desk, East Delhi Hub, Delhi NCR 110092",
      phone: "+91 98260 12345",
      email: "delhi@adinasolar.com",
    },
  },
  {
    slug: "hapur",
    name: "Hapur",
    tagline: "High-Output Solar Power for Homes, Textile Units & Cold Storages",
    state: "Uttar Pradesh",
    region: "Western Uttar Pradesh",
    discomName: "Paschimanchal Vidyut Vitran Nigam Ltd (PVVNL Hapur)",
    discomShort: "PVVNL",
    discomPortal: "https://pmsuryaghar.gov.in",
    netMeteringDays: "12 - 18 working days",
    tariffResidential: "₹5.30 - ₹6.80 / unit",
    tariffCommercial: "₹7.90 - ₹9.30 / unit",
    annualSolarHours: "310+ sunny days (5.25 kWh/m²/day)",
    heroHeadline: "Solar Panel Installation in Hapur & Pilkhuwa",
    heroSubheadline:
      "Cut down high industrial and residential power costs in Hapur and Pilkhuwa textile clusters. Empanelled solar EPC with ₹78,000 PM Surya Ghar subsidy.",
    metaTitle: "Solar Panel Installation in Hapur & Pilkhuwa | Adina Solar",
    metaDescription:
      "Leading solar EPC in Hapur, Pilkhuwa & Garhmukteshwar. Residential rooftop solar, cold storage solar power, and commercial systems with full PVVNL net metering.",
    keyHighlights: [
      "Extensive experience serving Pilkhuwa's textile dyeing, weaving, and packaging hubs.",
      "Robust solar energy generation for agricultural potato cold storages across Hapur.",
      "Eligible for maximum PM Surya Ghar central subsidies and PVVNL net metering.",
      "25-year panel performance warranty with scheduled preventive maintenance.",
    ],
    popularNeighborhoods: [
      "Pilkhuwa Textile City",
      "Garhmukteshwar Corridor",
      "Railway Road & Preet Vihar Hapur",
      "Simbhaoli Sugar Belt",
      "Modinagar-Hapur Link Road",
    ],
    industrialZones: [
      "Hapur Industrial Area (UPSIDC)",
      "Pilkhuwa Industrial Estate",
      "Anand Vihar Hapur Commercial Hub",
      "Dhaulana Industrial Sector",
    ],
    roiData: [
      {
        systemKw: 3,
        category: "Residential",
        avgCost: "₹1,80,000",
        subsidy: "₹78,000",
        netCost: "₹1,02,000",
        monthlyUnits: 360,
        monthlySavings: "₹2,300 - ₹2,800",
        paybackYrs: "3.1 Years",
      },
      {
        systemKw: 5,
        category: "Residential",
        avgCost: "₹2,70,000",
        subsidy: "₹78,000",
        netCost: "₹1,92,000",
        monthlyUnits: 600,
        monthlySavings: "₹3,900 - ₹4,700",
        paybackYrs: "3.3 Years",
      },
      {
        systemKw: 30,
        category: "Commercial",
        avgCost: "₹13,50,000",
        subsidy: "Tax Depreciation",
        netCost: "Custom ROI",
        monthlyUnits: 3600,
        monthlySavings: "₹30,000 - ₹35,000",
        paybackYrs: "3.2 Years",
      },
    ],
    localTestimonial: {
      name: "Rameshwar Goel",
      locality: "Pilkhuwa Textile Belt, Hapur",
      systemSize: "25 kW Commercial Solar Plant",
      quote:
        "Operating textile power looms on grid electricity was burning our profits. Adina Solar installed a 25kW system on our RCC shed; our monthly energy bills dropped by over 70%.",
      monthlySavings: "₹27,500/month",
      verifiedYear: "2024",
    },
    faqs: [
      {
        question: "Can textile and printing units in Pilkhuwa benefit from solar?",
        answer:
          "Yes! Textile factories have high daytime power requirements matching peak solar hours. Solar generation directly powers looms, sewing units, and packing machines, offsetting peak commercial tariffs.",
      },
      {
        question: "How does net metering work with PVVNL Hapur?",
        answer:
          "Any surplus solar energy generated during weekends or low factory operation is exported to the PVVNL grid. The units are credited on your monthly bill, carrying forward for the financial year.",
      },
    ],
    geo: {
      latitude: 28.7306,
      longitude: 77.7806,
    },
    serviceOffice: {
      address: "Delhi-Hapur Road, Near Industrial Area, Hapur, UP 245101",
      phone: "+91 98260 12345",
      email: "hapur@adinasolar.com",
    },
  },
];

export function getAllLocations(): LocationData[] {
  return locations;
}

export function getLocationBySlug(slug: string): LocationData | undefined {
  return locations.find((l) => l.slug.toLowerCase() === slug.toLowerCase());
}
