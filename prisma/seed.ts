import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting Adina Solar database seeding (Ghaziabad, UP)...");

  // 1. Super Admin
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@adinasolar.com";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Admin@Adina2026";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
    create: {
      email: adminEmail,
      name: "Adina Executive Admin",
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });
  console.log(`✅ Admin user seeded: ${admin.email}`);

  // 2. Services
  const services = [
    {
      slug: "residential-rooftop-solar",
      title: "Residential Rooftop Solar",
      summary: "Slash your home electricity bills by up to 90% with tier-1 on-grid solar systems eligible for direct PM Surya Ghar DBT subsidies up to ₹78,000.",
      content: `<p>Transform your unused roof into an eco-friendly powerhouse. Adina Solar provides complete residential rooftop turnkey solutions across Ghaziabad, Noida, and Western Uttar Pradesh.</p><h3>Key Benefits</h3><ul><li>Direct government subsidy up to ₹78,000 under PM Surya Ghar Yojana.</li><li>High efficiency bifacial mono-PERC panels with 25-year performance warranty.</li><li>End-to-end net-metering liaison with PVVNL (Paschimanchal Vidyut Vitran Nigam Ltd / UPPCL).</li><li>Smart mobile app monitoring real-time solar generation.</li></ul>`,
      iconOrImage: "Sun",
      order: 1,
      seoTitle: "Residential Rooftop Solar Installation in Ghaziabad | PM Surya Ghar Subsidy",
      seoDescription: "Get residential solar rooftop installations in Ghaziabad with up to ₹78,000 PM Surya Ghar subsidy. 25-year warranty, fast PVVNL net-metering approvals.",
    },
    {
      slug: "commercial-industrial-solar",
      title: "Commercial & Industrial Solar Plants",
      summary: "High-yield CAPEX and OPEX solar power plants for factories, warehouses, hospitals, and educational campuses with accelerated tax depreciation.",
      content: `<p>Industrial and commercial power tariffs in UP are substantial. Adina Solar engineers heavy-duty rooftop and shed-mounted solar plants that cut operating expenses and hedge against future grid tariff hikes across Sahibabad, Kavi Nagar, and NCR industrial clusters.</p><h3>Why Commercial Solar?</h3><ul><li>Levelized Cost of Energy (LCOE) as low as ₹2.50/unit.</li><li>40% Accelerated Depreciation tax benefit in Year 1.</li><li>Zero capital investment option via OPEX / RESCO models.</li><li>ROI achieved typically within 3 to 4 years.</li></ul>`,
      iconOrImage: "Building2",
      order: 2,
      seoTitle: "Commercial & Industrial Solar Power Plants Ghaziabad | Adina Solar",
      seoDescription: "Industrial and commercial solar plant installation in Ghaziabad, Sahibabad, and Noida. Reduce operational overheads with turnkey engineering and fast ROI.",
    },
    {
      slug: "solar-agricultural-pumps",
      title: "Solar Water Pumps (PM KUSUM)",
      summary: "Reliable solar-powered irrigation pump systems for farmers and agribusinesses, eliminating diesel reliance and erratic grid power.",
      content: `<p>Empower your agricultural yield with solar pump installations that run automatically from sunrise to sunset. Supported under central and UP state PM KUSUM initiatives across Western UP.</p><h3>Features</h3><ul><li>Available in 3 HP, 5 HP, 7.5 HP, and 10 HP AC/DC submersible & surface pumps.</li><li>Dual operation: irrigation by day, surplus power export where supported.</li><li>Zero fuel cost, minimal maintenance, heavy corrosion-resistant mounting.</li></ul>`,
      iconOrImage: "Droplets",
      order: 3,
      seoTitle: "Solar Agricultural Pumps Ghaziabad UP | PM KUSUM Scheme Partner",
      seoDescription: "Reliable solar water pumping solutions for farms and agro-industrial setups across Uttar Pradesh. High discharge, durable pumps.",
    },
    {
      slug: "solar-water-heaters",
      title: "Solar Water Heating Systems",
      summary: "High-efficiency evacuated tube collector (ETC) and flat plate collector (FPC) solar water heaters for residential homes, hostels, and hotels.",
      content: `<p>Save thousands of units on winter water heating in NCR. Our pressurized and non-pressurized solar thermal water heaters deliver piping hot water 24/7 with polyurethane insulated thermal storage.</p>`,
      iconOrImage: "Flame",
      order: 4,
      seoTitle: "Solar Water Heaters in Ghaziabad | Residential & Commercial Heating",
      seoDescription: "Cut water heating bills to zero with Adina Solar ETC/FPC stainless steel insulated solar water heaters. 5 to 10 year warranties.",
    },
    {
      slug: "solar-maintenance-amc",
      title: "Solar AMC & Plant Maintenance",
      summary: "Comprehensive Annual Maintenance Contracts (AMC), thermal imaging, panel cleaning, inverter diagnostics, and yield optimization.",
      content: `<p>A dirty or unmonitored solar array loses up to 25% of potential energy output. Adina Solar's specialized Ghaziabad O&M team keeps your plant operating at peak generation year-round.</p>`,
      iconOrImage: "Wrench",
      order: 5,
      seoTitle: "Solar Plant Maintenance & AMC Services Ghaziabad | Adina Solar",
      seoDescription: "Professional solar O&M, periodic module cleaning, inverter servicing, and drone/thermal inspections for residential and commercial solar arrays.",
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`✅ Seeded ${services.length} services`);

  // 3. Projects
  const projects = [
    {
      slug: "50kw-commercial-rooftop-sahibabad-ghaziabad",
      title: "50 kW Rooftop Solar Plant - Sahibabad Industrial Area",
      location: "Site 4, Sahibabad Industrial Area, Ghaziabad, UP",
      type: "COMMERCIAL",
      capacityKw: 50.0,
      completedOn: new Date("2025-11-15"),
      summary: "Turnkey rooftop solar installation on industrial shed delivering ~72,000 units annually and reducing monthly electricity bills by over ₹52,000.",
      content: `<p>Installed on standing seam shed roof using non-penetrating aluminum clamps in Sahibabad Site 4. Features 92 high-efficiency 545W bifacial solar panels and a Sungrow 50kW string inverter with online telemetric tracking.</p>`,
      coverImage: "/images/commercial-rooftop-plant.jpg",
      isFeatured: true,
      seoTitle: "50 kW Commercial Rooftop Solar Project - Sahibabad Ghaziabad",
      seoDescription: "Case study of a 50 kW industrial rooftop solar power plant installed in Sahibabad, Ghaziabad by Adina Solar.",
    },
    {
      slug: "10kw-luxury-pergola-raj-nagar-extension",
      title: "10 kW Luxury Villa Pergola - Raj Nagar Extension",
      location: "Raj Nagar Extension, Ghaziabad, UP",
      type: "RESIDENTIAL",
      capacityKw: 10.0,
      completedOn: new Date("2026-01-20"),
      summary: "Custom elevated pergola solar structure providing shaded terrace lounge area while powering 3 air conditioners and charging an electric vehicle.",
      content: `<p>Elevated 9-foot galvanized pergola structure equipped with N-Type TOPCon bifacial modules in Raj Nagar Extension. Total capital subsidy of ₹78,000 credited under PM Surya Ghar Muft Bijli Yojana.</p>`,
      coverImage: "/images/hero-solar-pergola.jpg",
      isFeatured: true,
      seoTitle: "10 kW Residential Solar Installation Raj Nagar Ghaziabad | Adina Solar",
      seoDescription: "Explore our 10 kW elevated pergola rooftop solar installation in Raj Nagar Extension, Ghaziabad with PM Surya Ghar subsidy.",
    },
    {
      slug: "120kw-industrial-warehouse-kavi-nagar",
      title: "120 kW Industrial Logistics Hub - Kavi Nagar",
      location: "Kavi Nagar Industrial Area, Ghaziabad, UP",
      type: "INDUSTRIAL",
      capacityKw: 120.0,
      completedOn: new Date("2025-08-10"),
      summary: "Massive warehouse rooftop installation providing 1.75 lakh kWh yearly, slashing daytime cold-chain storage refrigeration power expenses.",
      content: `<p>Grid-tied multi-string architecture with zero-export protection capability and high-surge lightning protection network in Kavi Nagar Industrial Area.</p>`,
      coverImage: "https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&w=1200&q=80",
      isFeatured: true,
      seoTitle: "120 kW Industrial Solar Project Kavi Nagar Ghaziabad | Adina Solar",
      seoDescription: "Case study for 120 kW commercial solar project at Kavi Nagar logistics warehouse by Adina Solar Solutions.",
    },
    {
      slug: "7hp-solar-water-pump-muradnagar",
      title: "7.5 HP Solar Water Pump - Muradnagar Agro Belt",
      location: "Muradnagar, Ghaziabad District, UP",
      type: "AGRICULTURAL",
      capacityKw: 5.5,
      completedOn: new Date("2025-10-05"),
      summary: "Independent solar pumping system irrigating 28 acres of sugarcane and wheat fields in the Muradnagar agricultural belt.",
      content: `<p>Installed under PM KUSUM with VFD controller, automated dry-run protection, and solar tracking mounting system in Ghaziabad district.</p>`,
      coverImage: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1200&q=80",
      isFeatured: false,
      seoTitle: "7.5 HP Agricultural Solar Pump Case Study Ghaziabad UP | Adina Solar",
      seoDescription: "Solar irrigation pump project installed in Muradnagar Ghaziabad delivering continuous water without diesel or electricity outages.",
    },
  ];

  await prisma.project.deleteMany();
  for (const p of projects) {
    await prisma.project.create({ data: p });
  }
  console.log(`✅ Seeded ${projects.length} projects`);

  // 4. Testimonials
  const testimonials = [
    {
      name: "Rajesh Goel",
      location: "Indirapuram, Ghaziabad",
      rating: 5,
      quote: "Adina Solar handled every single step — from PVVNL net-metering approvals to our ₹78,000 PM Surya Ghar subsidy payout. Our monthly electric bill plunged from ₹8,500 down to under ₹420!",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      order: 1,
    },
    {
      name: "Dr. Anita Chaudhary",
      location: "Raj Nagar, Ghaziabad",
      rating: 5,
      quote: "The engineering craftsmanship is outstanding. Their structural team designed an elevated pergola walkway in Raj Nagar so we can clean the panels effortlessly without disturbing roof waterproofing.",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      order: 2,
    },
    {
      name: "Vikramaditya Singhania",
      location: "Sahibabad Industrial Area, Ghaziabad",
      rating: 5,
      quote: "We commissioned a 100 kW plant for our manufacturing unit in Site 4 Sahibabad. Generation figures have consistently outpaced their simulation report. Payback is on target for 3.2 years.",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      order: 3,
    },
    {
      name: "Anand Sharma",
      location: "Vasundhara, Ghaziabad",
      rating: 5,
      quote: "Prompt customer service, crystal-clear pricing with zero hidden add-ons, and clean cabling. Very proud to have gone green with Adina Solar in Ghaziabad.",
      photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      order: 4,
    },
  ];

  await prisma.testimonial.deleteMany();
  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }
  console.log(`✅ Seeded ${testimonials.length} testimonials`);

  // 5. FAQs
  const faqs = [
    {
      question: "How much government subsidy is available under PM Surya Ghar Muft Bijli Yojana in UP?",
      answer: "Under the PM Surya Ghar scheme, residential rooftop systems receive ₹30,000 for 1 kW, ₹60,000 for 2 kW, and a maximum of ₹78,000 for systems of 3 kW capacity and above. The subsidy is directly credited (DBT) to your bank account after meter commissioning.",
      order: 1,
    },
    {
      question: "How much rooftop area is required for a 3 kW or 5 kW solar plant?",
      answer: "As a rule of thumb, modern high-efficiency mono-PERC/TOPCon panels require approximately 80 to 100 square feet of shadow-free rooftop space per kilowatt (kW). Therefore, a 3 kW setup requires ~250-300 sq. ft., while a 5 kW plant needs ~450-500 sq. ft.",
      order: 2,
    },
    {
      question: "How does Net Metering work with PVVNL (Paschimanchal Vidyut Vitran Nigam Ltd)?",
      answer: "A bi-directional net meter records both electricity imported from the PVVNL grid and excess solar electricity exported to the grid. At the end of each billing cycle, you are billed only for the 'net' units consumed. If you generate more than you consume, credits roll over to the next billing cycle.",
      order: 3,
    },
    {
      question: "What is the warranty and expected lifespan of solar panels?",
      answer: "Tier-1 solar panels supplied by Adina Solar come with a 25 to 30 year linear performance warranty (guaranteeing at least 84-87% output at year 25) and a 10 to 12 year product warranty. Solar inverters typically carry a 5 to 10 year warranty with optional extensions.",
      order: 4,
    },
    {
      question: "Do solar panels produce power during cloudy or winter days in NCR?",
      answer: "Yes, modern high-efficiency mono-crystalline panels generate power from diffused daylight even on overcast or foggy days in NCR, typically producing 25% to 45% of their rated peak output depending on cloud density.",
      order: 5,
    },
    {
      question: "What is the typical return on investment (ROI) and payback period?",
      answer: "For residential systems with PM Surya Ghar subsidy in Ghaziabad, payback is typically achieved in 3.0 to 4.0 years. For commercial and industrial facilities with high electricity tariffs and accelerated depreciation, payback ranges between 2.8 and 3.5 years.",
      order: 6,
    },
  ];

  await prisma.faq.deleteMany();
  for (const f of faqs) {
    await prisma.faq.create({ data: f });
  }
  console.log(`✅ Seeded ${faqs.length} FAQs`);

  // 6. Blog Posts
  const posts = [
    {
      slug: "pm-surya-ghar-subsidy-guide-uttar-pradesh",
      title: "PM Surya Ghar Muft Bijli Yojana in Uttar Pradesh: Complete 2026 Step-by-Step Guide",
      excerpt: "Learn how residents in Ghaziabad, Noida, and across UP can claim up to ₹78,000 direct bank subsidy for residential rooftop solar with Adina Solar.",
      content: `<p>The PM Surya Ghar: Muft Bijli Yojana launched by the Government of India has revolutionized rooftop solar affordability. If you reside in Uttar Pradesh, here is how you can transform your monthly power bill to virtually zero.</p><h2>Subsidy Slabs for Homes</h2><ul><li><strong>1 kW System:</strong> ₹30,000 direct DBT subsidy</li><li><strong>2 kW System:</strong> ₹60,000 direct DBT subsidy</li><li><strong>3 kW to 10 kW System:</strong> Flat ₹78,000 direct subsidy</li></ul><h2>Application & Commissioning Process</h2><p>Adina Solar handles your National Portal registration, DISCOM technical feasibility approval from PVVNL / UPPCL, meter testing, and subsidy claim disbursement.</p>`,
      category: "Government Schemes",
      tags: JSON.stringify(["Subsidy", "PM Surya Ghar", "Uttar Pradesh", "Ghaziabad", "Rooftop Solar"]),
      status: "PUBLISHED",
      publishedAt: new Date("2026-01-10"),
      authorId: admin.id,
      seoTitle: "PM Surya Ghar Scheme Guide UP 2026 | Adina Solar Ghaziabad",
      seoDescription: "Step-by-step guide to applying for PM Surya Ghar rooftop solar subsidy in Uttar Pradesh. Subsidy rates, documents required, and process explained.",
    },
    {
      slug: "solar-panel-price-in-ghaziabad-cost-savings-roi",
      title: "Solar Panel Installation Cost in Ghaziabad: 1 kW to 10 kW Price & ROI Breakdown",
      excerpt: "Comprehensive pricing analysis of on-grid solar systems in Ghaziabad after PM Surya Ghar subsidy, estimated annual savings, and net metering benefits.",
      content: `<p>Thinking about installing solar panels on your Ghaziabad home or commercial property? Here is the exact cost, subsidy calculation, and return on investment for 2026.</p><h2>System Cost Breakdown</h2><p>With high-grade bifacial panels and galvanized elevated structures, net costs after subsidy start as low as ₹55,000 for 1kW and ₹1.45 Lakhs for 3kW.</p>`,
      category: "Solar Economics",
      tags: JSON.stringify(["Solar Cost", "Ghaziabad", "ROI", "Savings", "UP"]),
      status: "PUBLISHED",
      publishedAt: new Date("2026-02-05"),
      authorId: admin.id,
      seoTitle: "Solar Panel Price in Ghaziabad 2026: 1kW to 10kW Cost Breakdown",
      seoDescription: "Get complete price breakdown for solar panel installation in Ghaziabad including subsidies, payback period, and monthly bill savings.",
    },
    {
      slug: "ongrid-vs-offgrid-vs-hybrid-solar-in-india",
      title: "On-Grid vs Off-Grid vs Hybrid Solar: Which One is Right for You?",
      excerpt: "Understand the key differences between grid-tied, battery-backed off-grid, and hybrid solar systems for Indian urban and rural conditions.",
      content: `<p>Choosing the right solar architecture depends on your grid reliability, power cuts frequency, and budget. In urban areas like Ghaziabad and Noida with reliable grid uptime, On-Grid solar provides the highest financial ROI.</p>`,
      category: "Solar Technology",
      tags: JSON.stringify(["Technology", "On-Grid", "Hybrid", "Inverter"]),
      status: "PUBLISHED",
      publishedAt: new Date("2026-02-18"),
      authorId: admin.id,
      seoTitle: "On-Grid vs Off-Grid vs Hybrid Solar Comparison | Adina Solar",
      seoDescription: "Compare On-Grid, Off-Grid, and Hybrid solar solutions. Find the best solar setup for your energy consumption and grid conditions.",
    },
  ];

  await prisma.post.deleteMany();
  for (const post of posts) {
    await prisma.post.create({ data: post });
  }
  console.log(`✅ Seeded ${posts.length} blog posts`);

  // 7. Site Settings
  const defaultSettings = [
    { key: "site_name", value: JSON.stringify("Adina Solar Solutions") },
    { key: "tagline", value: JSON.stringify("Ghaziabad & Delhi NCR's Premier Solar EPC & Installation Partner") },
    { key: "phone", value: JSON.stringify("+91 98260 12345") },
    { key: "whatsapp", value: JSON.stringify("+919826012345") },
    { key: "email", value: JSON.stringify("contact@adinasolar.com") },
    { key: "address", value: JSON.stringify("Plot 42, RDC Raj Nagar, Ghaziabad, Uttar Pradesh 201002") },
    { key: "business_hours", value: JSON.stringify("Mon - Sat: 9:30 AM - 7:30 PM") },
    { key: "google_maps_url", value: JSON.stringify("https://maps.google.com/?q=RDC+Raj+Nagar+Ghaziabad") },
    { key: "announcement_banner", value: JSON.stringify("⚡ PM Surya Ghar Subsidy Alert: Get up to ₹78,000 Direct Bank Transfer for Rooftop Solar in Ghaziabad & UP!") },
  ];

  for (const setting of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: { key: setting.key, value: setting.value },
    });
  }
  console.log(`✅ Seeded ${defaultSettings.length} site settings`);

  // 8. Sample Leads
  const sampleLeads = [
    {
      name: "Sanjay Singhal",
      phone: "+91 98270 99887",
      email: "sanjay.singhal@example.com",
      city: "Ghaziabad (Indirapuram)",
      customerType: "RESIDENTIAL",
      monthlyBill: 6500,
      roofArea: 800,
      message: "Need 5 kW rooftop solar for my villa in Indirapuram. Please call me back with quote.",
      source: "calculator",
      status: "NEW",
    },
    {
      name: "Pradeep Joshi",
      phone: "+91 94250 11223",
      email: "pradeep@joshienterprises.com",
      city: "Sahibabad Industrial Area",
      customerType: "INDUSTRIAL",
      monthlyBill: 85000,
      roofArea: 5000,
      message: "Interested in 50kW shed solar plant in Site 4 Sahibabad. Require feasibility survey.",
      source: "quote_form",
      status: "CONTACTED",
    },
    {
      name: "Meena Agrawal",
      phone: "+91 91112 33445",
      email: "meena.agrawal@example.com",
      city: "Raj Nagar Extension",
      customerType: "RESIDENTIAL",
      monthlyBill: 3200,
      roofArea: 400,
      message: "Want to apply for PM Surya Ghar subsidy for 3 kW system in Raj Nagar Extension.",
      source: "contact_form",
      status: "SITE_VISIT",
    },
  ];

  await prisma.lead.deleteMany();
  for (const l of sampleLeads) {
    await prisma.lead.create({ data: l });
  }
  console.log(`✅ Seeded sample leads`);

  console.log("🌟 Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
