import {
  projectImages,
  visuals,
  type ProjectImage,
  type VisualAsset,
  type VisualKey,
} from "./visuals";

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  eyebrow: string;
  challenge: string;
  approach: string;
  features: string[];
  stack: string[];
  visual: ProjectImage;
  gallery?: ProjectImage[];
};

// Supplied project imagery; the overview copy does not claim delivery metrics or client engagements.
export const projects: Project[] = [
  {
    slug: "rfid-manufacturing",
    title: "RFID Mattress Manufacturing",
    category: "Manufacturing",
    eyebrow: "FROM RAW MATERIAL TO DISPATCH",
    description:
      "A connected view of production, quality checks, and every mattress on the floor.",
    challenge:
      "Paper handovers make it difficult to see which stage an item has reached or trace an issue back to its source.",
    approach:
      "Give each item a unique RFID identity. Surface scan events on a shared production board so operators can follow an item from assembly to dispatch.",
    features: [
      "RFID identification at each workstation",
      "Production stages and quality holds",
      "Batch history and dispatch readiness",
      "Role-based views for operators and managers",
    ],
    stack: [
      "JAVA Android",
      "RFID Handle Reader SDK",
      "SQL",
      "Android Native",
      "LARAVEL",
      "REST API",
      "Redis",
    ],
    visual: projectImages.mattressDashboard,
    gallery: [projectImages.mattressReports],
  },
  {
    slug: "rfid-asset-tracking",
    title: "RFID Asset Tracking",
    category: "Tracking & IoT",
    eyebrow: "EVERY ASSET, ACCOUNTED FOR",
    description:
      "Location, custody, and maintenance history for the equipment your team relies on.",
    challenge:
      "Shared equipment moves between departments, while spreadsheets rarely reflect its latest location or custodian.",
    approach:
      "Connect reader events to an asset register, with a clear history of assignments, returns, and maintenance checks.",
    features: [
      "Reader zones and asset movement history",
      "Check-in and check-out records",
      "Maintenance reminders",
      "Exception review for missing assets",
    ],
    stack: [
      "JAVA Maven",
      "RFID Fixed Reader SDK",
      "SQL",
      "Android Native",
      "LARAVEL",
      "REST API",
    ],
    visual: projectImages.assetTracking,
  },
  {
    slug: "fleet-management",
    title: "Fleet Management",
    category: "Transportation",
    eyebrow: "A CLEARER ROAD AHEAD",
    description:
      "Plan routes, follow vehicle activity, and bring everyday fleet operations into one place.",
    challenge:
      "Dispatchers need a shared view of vehicles, scheduled journeys, and maintenance without switching between disconnected tools.",
    approach:
      "Combine a map-led dispatch workspace with trip records, vehicle profiles, and a practical maintenance calendar.",
    features: [
      "Map-based vehicle and route overview",
      "Driver assignments and trip status",
      "Service schedules and maintenance logs",
      "Vehicle document tracking",
    ],
    stack: [
      "Laravel",
      "React Native",
      "Google Maps",
      "Background geo location",
      "Transistorsoft SDK",
      "External GPS intigration",
      "Websoket",
      "Vehicle and Document verification API intigration",
    ],
    visual: projectImages.fleet,
  },
  {
    slug: "billing-software",
    title: "POS & Billing Software",
    category: "Business Software",
    eyebrow: "LESS ADMIN. MORE BUSINESS.",
    description:
      "Restaurant and retail billing with product selection, order management, and clear payment options.",
    challenge:
      "Small teams lose time repeating customer and product information across invoices and sales records.",
    approach:
      "Bring product selection, customer details, and invoice creation together in a simple workflow, with clear payment states.",
    features: [
      "Itemized invoices and printable receipts",
      "Customer and product directory",
      "Payment status and sales history",
      "Store-level reporting",
    ],
    stack: [
      "React",
      "NextJs",
      "LARAVEL",
      "SQL",
      "TypeScript",
      "REST API",
      "BLADE",
    ],
    visual: projectImages.billing,
  },
  {
    slug: "inventory-management",
    title: "Inventory Management",
    category: "Management",
    eyebrow: "KNOW WHAT YOU HAVE",
    description:
      "Stock movements, purchase orders, and warehouse visibility in one considered interface.",
    challenge:
      "When receiving, picking, and stock adjustments live in separate records, teams struggle to trust availability.",
    approach:
      "Use a central stock ledger with warehouse locations, reorder thresholds, and an auditable movement history.",
    features: [
      "Stock by warehouse and bin",
      "Purchase orders and receiving",
      "Low-stock alerts and reorder planning",
      "Auditable transfers and adjustments",
    ],
    stack: ["LARAVEL", "SQL", "TypeScript", "REST API", "BLADE", "Barcode"],
    visual: projectImages.inventory,
  },
  {
    slug: "b2b-software",
    title: "B2B Business Management",
    category: "Integrated Solution",
    eyebrow: "ONE CONNECTED OPERATION",
    description:
      "Bring distributors, retailers, orders, inventory, and sales into one business workspace.",
    challenge:
      "Growing distribution teams need a shared view of customers, orders, product availability, and outstanding payments.",
    approach:
      "Connect customer and distributor records with ordering, inventory, sales reporting, and payment tracking across desktop and mobile.",
    features: [
      "Distributor and retailer management",
      "Orders, invoices, and payment tracking",
      "Inventory visibility and stock alerts",
      "Sales analytics and mobile dashboard",
    ],
    stack: ["LARAVEL", "SQL", "TypeScript", "REST API", "BLADE"],
    visual: projectImages.b2b,
  },
  {
    slug: "crm-software",
    title: "CRM & Customer Management",
    category: "Business Software",
    eyebrow: "BUILD STRONGER CUSTOMER RELATIONSHIPS",
    description:
      "Keep leads, contacts, deals, and follow-ups connected throughout the customer journey.",
    challenge:
      "Customer conversations and next steps are easily lost when sales teams work across separate spreadsheets and inboxes.",
    approach:
      "Bring lead sources, deal stages, customer records, upcoming activities, and team tasks together in a shared CRM workspace.",
    features: [
      "Lead and contact management",
      "Deal pipeline and opportunity tracking",
      "Follow-up activities and task planning",
      "Lead-source and sales reporting",
    ],
    stack: ["LARAVEL", "TypeScript", "SQL", "REST API", "BLADE"],
    visual: projectImages.crm,
  },
  {
    slug: "laundry-management",
    title: "RFID Laundry Management",
    category: "Tracking & IoT",
    eyebrow: "EVERY ITEM. EVERY STAGE.",
    description:
      "Follow garments and linen from intake through processing, packing, and delivery with RFID.",
    challenge:
      "Laundry operations need to track individual items across customers, processing stages, and delivery batches without losing visibility.",
    approach:
      "Link RFID identification to customer orders and processing stages, with exception alerts and mobile order-status access.",
    features: [
      "RFID garment and linen tracking",
      "Intake-to-delivery processing pipeline",
      "Customer orders and pickup schedules",
      "Missing-item alerts and mobile status",
    ],
    stack: [
      "React",
      "LARAVEL",
      "JAVA",
      "SQL",
      "Android Native",
      "REST API",
      "RFID Handle Reader SDK",
      "RFID Fixed Reader SDK",
    ],
    visual: projectImages.laundry,
  },
];

export type Showcase = {
  slug: string;
  brand: string;
  category: string;
  title: string;
  description: string;
  direction: string;
  visual: VisualAsset;
  visualKey: Extract<
    VisualKey,
    "spa" | "restaurant" | "hotel" | "retail" | "business" | "lifestyle" | "doctor"
  >;
  headline: string;
  subtitle: string;
  tags: string[];
};

export const showcases: Showcase[] = [
  {
    slug: "avela-spa",
    brand: "avela",
    category: "Spa & Wellness",
    title: "A little space to slow down.",
    description:
      "A quiet, tactile wellness experience in sage, stone, and soft morning light.",
    direction: "Organic & restorative",
    visual: visuals.spa,
    visualKey: "spa",
    headline: "Come back to yourself.",
    subtitle: "Thoughtful rituals. A gentler pace.",
    tags: ["Wellness", "Editorial", "Booking"],
  },
  {
    slug: "casa-ember",
    brand: "CASA EMBER",
    category: "Restaurant",
    title: "Good food. Better company.",
    description:
      "A warm, unapologetically bold restaurant with a seasonal menu at its heart.",
    direction: "Bold & full of flavour",
    visual: visuals.restaurant,
    visualKey: "restaurant",
    headline: "A seat at our table.",
    subtitle: "Fire, flour & the good things in life.",
    tags: ["Hospitality", "Menu", "Reservations"],
  },
  {
    slug: "stillwater-lodge",
    brand: "STILLWATER",
    category: "Hotel & Hospitality",
    title: "Somewhere worth getting lost.",
    description:
      "An immersive alpine retreat with cinematic views and understated luxury.",
    direction: "Quiet alpine luxury",
    visual: visuals.hotel,
    visualKey: "hotel",
    headline: "Stay a little closer to nature.",
    subtitle: "An intimate retreat in the mountains.",
    tags: ["Travel", "Suites", "Enquiries"],
  },
  {
    slug: "form-and-field",
    brand: "form & field",
    category: "Retail & Store",
    title: "Objects for everyday living.",
    description:
      "A design-led homeware store that gives considered materials room to speak.",
    direction: "Modern & material-led",
    visual: visuals.retail,
    visualKey: "retail",
    headline: "Good design. Lived in.",
    subtitle: "Fewer things. Better things.",
    tags: ["Commerce", "Interiors", "Collection"],
  },
  {
    slug: "orbit-workspace",
    brand: "orbit",
    category: "Business & SaaS",
    title: "Less busywork. More momentum.",
    description:
      "An optimistic workspace product with clear benefits and a playful visual identity.",
    direction: "Clear & confidently playful",
    visual: visuals.business,
    visualKey: "business",
    headline: "Make room for your best work.",
    subtitle: "Your projects, finally in sync.",
    tags: ["SaaS", "Product", "Conversion"],
  },
  {
    slug: "roam-outdoors",
    brand: "ROAM",
    category: "Lifestyle",
    title: "Find your kind of outside.",
    description:
      "An editorial adventure brand built around meaningful days in the outdoors.",
    direction: "Earthy & adventurous",
    visual: visuals.lifestyle,
    visualKey: "lifestyle",
    headline: "Less scrolling. More wandering.",
    subtitle: "Small groups. Big landscapes.",
    tags: ["Adventure", "Storytelling", "Experiences"],
  },
  {
    slug: "doctor",
    brand: "Dr Mira Rao",
    category: "Healthcare",
    title: "Heart care at your pace.",
    description: "A cardiology practice with a doctor profile, clinic hours and an interactive appointment preview.",
    direction: "Calm & personal",
    visual: visuals.doctor,
    visualKey: "doctor",
    headline: "Heart care at your pace.",
    subtitle: "Cardiology · Bengaluru",
    tags: ["Healthcare", "Doctor profile", "Appointments"],
  },
];
