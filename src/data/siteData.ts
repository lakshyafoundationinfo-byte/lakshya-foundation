export interface SkillSector {
  slug: string;
  name: string;
  image: string;
  short: string;
  overview: string;
  roles: string[];
  eligibility: string;
}

export interface Course {
  id: number;
  title: string;
  category: string;
  duration: string;
  eligibility: string;
  description: string;
  image?: string;
  trainingType: "residential" | "non-residential";
}

export interface TrainingCenter {
  id: number;
  badge: string;
  name: string;
  facilities: string;
  location: string;
  status: string;
  image: string;
  phone?: string;
}

export interface GalleryPhoto {
  id: number;
  title: string;
  caption: string;
  image: string;
}

export interface Announcement {
  id: number;
  title: string;
  category: string;
  content: string;
  publishedDate: string;
}

export const siteSettings = {
  siteName: "Lakshya Foundation",
  logoPath: "/assets/logo/LAKSHYA LOGO copy.png",
  fallbackLogoPath: "/assets/logo/logo-placeholder.svg",
  phone: "9998100952",
  email: "lakshyafoundationinfo@gmail.com",
  address: "B 13, 14, 1st Floor, Sardar Patel Mall, Nr. Sardar Hospital, Nikol Gam Road, Nikol, Ahmedabad, Gujarat - 382350",
  officeHours: "Mon - Sat, 9:30 AM - 6:00 PM",
};

export const heroSlides = [
  {
    badge: "Lakshya Foundation • Skill Development",
    title: "Empowering Youth Through Skill Development",
    subtitle: "Industry-aligned vocational training programs designed for a brighter career.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85",
    primaryCta: { label: "Explore Courses", href: "/courses" },
    secondaryCta: { label: "About Us", href: "/about" },
  },
  {
    badge: "Skill Development Centers",
    title: "Modern Labs & Practical Training",
    subtitle: "Accessible training centers equipped for hands-on learning across districts and talukas.",
    image: "/assets/courses/bfsi-banking.jpg",
    primaryCta: { label: "Explore Courses", href: "/courses" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },
  {
    badge: "Career Readiness",
    title: "Build Your Future With Lakshya Foundation",
    subtitle: "Submit an online enquiry today to get guidance from our counseling team.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85",
    primaryCta: { label: "Contact Us", href: "/contact" },
    secondaryCta: { label: "All Sectors", href: "/sector" },
  },
  {
    badge: "Rural Women Empowerment",
    title: "Bridging the Digital Divide in Rural India",
    subtitle: "Empowering rural women with digital literacy, financial inclusion, and self-reliant livelihoods.",
    image: "/assets/showcase/rural-women-digital.jpg",
    primaryCta: { label: "Our Services", href: "/services" },
    secondaryCta: { label: "About Us", href: "/about" },
  },
];

export const skillSectors: SkillSector[] = [
  {
    slug: "it-ites",
    name: "IT & ITeS",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    short: "Software, Data Entry, Office Automation, and Digital Skills.",
    overview:
      "The Information Technology and IT-Enabled Services (IT-ITeS) sector prepares youth for roles in computer operations, data management, technical support, and digital office administration.",
    roles: [
      "Domestic Data Entry Operator",
      "CRM Domestic Voice",
      "Computer Hardware & Networking",
      "Web & Office Automation",
    ],
    eligibility: "10th / 12th Pass or Graduate (varies by job role)",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    short: "Patient Care, Nursing Assistant, and Medical Support.",
    overview:
      "The Healthcare sector focuses on training skilled support professionals for hospitals, clinics, and community health centers.",
    roles: [
      "General Duty Assistant (GDA)",
      "Home Health Aide",
      "Pharmacy Assistant",
      "Phlebotomy Technician",
    ],
    eligibility: "10th / 12th Pass",
  },
  {
    slug: "apparel",
    name: "Apparel & Made-Ups",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
    short: "Sewing Machine Operator, Tailoring, and Garment Manufacturing.",
    overview:
      "The Apparel sector provides hands-on training in garment construction, industrial sewing, quality checking, and fashion tailoring.",
    roles: [
      "Sewing Machine Operator",
      "Self-Employed Tailor",
      "Quality Checker",
      "Pattern Maker",
    ],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "beauty-wellness",
    name: "Beauty & Wellness",
    image: "/assets/courses/beauty-wellness.jpg",
    short: "Beauty Therapy, Hair Styling, and Wellness Services.",
    overview:
      "The Beauty & Wellness sector equips learners with practical skills in skincare, hair care, makeup, and salon management.",
    roles: [
      "Assistant Beauty Therapist",
      "Hair Stylist",
      "Bridal & Fashion Makeup Artist",
    ],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "electronics",
    name: "Electronics & Hardware",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    short: "Mobile Repair, Electrical Assembly, and Hardware Maintenance.",
    overview:
      "The Electronics & Hardware sector trains students in repairing, assembling, and maintaining consumer electronics and electrical equipment.",
    roles: [
      "Field Technician - Computing & Peripherals",
      "Mobile Phone Hardware Repair Technician",
      "LED Light Repair Technician",
    ],
    eligibility: "10th / 12th Pass / ITI",
  },
  {
    slug: "retail",
    name: "Retail",
    image: "/assets/showcase/retail-india.jpg",
    short: "Retail Sales, Store Operations, and Customer Service.",
    overview:
      "The Retail sector prepares candidates for modern retail stores, supermarkets, and customer-facing sales roles.",
    roles: [
      "Retail Sales Associate",
      "Cashier",
      "Store Operations Assistant",
    ],
    eligibility: "10th / 12th Pass",
  },
  {
    slug: "bfsi",
    name: "Banking & Finance (BFSI)",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    short: "Accounting, Tally, GST, and Financial Services.",
    overview:
      "The Banking, Financial Services & Insurance (BFSI) sector develops skills in computerized accounting, GST billing, and financial customer service.",
    roles: [
      "Accounts Executive (Tally & GST)",
      "Business Correspondent / Facilitator",
      "Microfinance Executive",
    ],
    eligibility: "12th Pass / Graduate",
  },
  {
    slug: "automotive",
    name: "Automotive",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
    short: "Vehicle Servicing, Two-Wheeler & Four-Wheeler Repair.",
    overview:
      "The Automotive sector offers practical workshop training in vehicle maintenance, diagnostics, and service center operations.",
    roles: [
      "Two-Wheeler Service Technician",
      "Automotive Service Technician",
      "Commercial Vehicle Driver",
    ],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    short: "Modern Farming, Dairy, and Agri-Entrepreneurship.",
    overview:
      "The Agriculture sector supports rural youth with modern farming techniques, dairy management, and sustainable agricultural practices.",
    roles: [
      "Dairy Farmer / Entrepreneur",
      "Organic Grower",
      "Micro-Irrigation Technician",
    ],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "construction",
    name: "Construction",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    short: "Electrical, Plumbing, Masonry, and Site Safety.",
    overview:
      "The Construction sector trains skilled tradespeople in building construction, electrical wiring, and safety standards.",
    roles: ["Assistant Electrician", "Mason General", "Plumber General"],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "telecom",
    name: "Telecom",
    image: "/assets/courses/telecom-care.jpg",
    short: "Customer Care, Network Support, and Mobile Repair.",
    overview:
      "The Telecom sector equips candidates with CRM voice/non-voice support, handset repair, and telecom network skills.",
    roles: ["Customer Care Executive", "Handset Repair Engineer", "Field Sales Executive"],
    eligibility: "10th / 12th Pass",
  },
  {
    slug: "security",
    name: "Security",
    image: "/assets/courses/security-guard.jpg",
    short: "Corporate Security, Access Control, and Safety Protocols.",
    overview:
      "The Security sector trains disciplined personnel for corporate, industrial, and residential security management.",
    roles: ["Unarmed Security Guard", "CCTV Supervisor", "Fire Safety Assistant"],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    image: "/assets/courses/plumbing-tech.jpg",
    short: "Pipe Fitting, Sanitary Installation, and Water Systems.",
    overview:
      "The Plumbing sector provides hands-on training in residential and commercial plumbing, leak detection, and fixture maintenance.",
    roles: ["Plumber (General)", "Plumber Maintenance", "Pipe Fitter"],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "food-processing",
    name: "Food Processing",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    short: "FSSAI Hygiene, Food Packaging, and Quality Control.",
    overview:
      "The Food Processing sector trains candidates in hygienic food production, preservation, packaging, and quality assurance.",
    roles: ["Food Processing Technician", "Quality Assurance Assistant", "Packaging Operator"],
    eligibility: "10th Pass",
  },
  {
    slug: "handicrafts",
    name: "Handicrafts & Carpet",
    image: "/assets/courses/handicrafts.jpg",
    short: "Traditional Crafts, Embroidery, and Artisan Entrepreneurship.",
    overview:
      "The Handicrafts sector supports rural artisans with product finishing, design skills, and direct market linkages.",
    roles: ["Artisan Maker", "Hand Embroiderer", "Craft Entrepreneur"],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "media-entertainment",
    name: "Media & Entertainment",
    image: "/assets/courses/media-entertainment.jpg",
    short: "Graphic Design, Video Editing, and Digital Content Creation.",
    overview:
      "The Media & Entertainment sector prepares creative youth for roles in digital media, graphic design, and video production.",
    roles: ["Media & Digital Content Creator", "Graphic Designer", "Video Editor"],
    eligibility: "12th Pass",
  },
  {
    slug: "sports-fitness",
    name: "Sports & Fitness",
    image: "/assets/courses/sports-fitness.jpg",
    short: "Physical Fitness Coaching, Yoga, and Youth Wellness.",
    overview:
      "The Sports & Fitness sector trains certified fitness instructors, yoga trainers, and sports coaches.",
    roles: ["Fitness & Sports Trainer", "Yoga Instructor", "Wellness Coach"],
    eligibility: "12th Pass",
  },
  {
    slug: "textile",
    name: "Textile",
    image: "/assets/courses/textile-weaving.jpg",
    short: "Modern Loom Operation, Fabric Quality, and Weaving.",
    overview:
      "The Textile sector trains operators in modern weaving looms, fabric inspection, and textile production workflows.",
    roles: ["Textile & Weaving Operator", "Loom Operator", "Fabric Quality Checker"],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "capital-goods",
    name: "Capital Goods & Manufacturing",
    image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=800&q=80",
    short: "CNC Turning, Industrial Machining, and Quality Inspection.",
    overview:
      "The Capital Goods sector prepares skilled technicians for precision machining, CNC operations, and industrial manufacturing.",
    roles: ["CNC Operator - Turning", "Fitter Fabrication", "Welding Technician"],
    eligibility: "10th / ITI Pass",
  },
  {
    slug: "green-jobs",
    name: "Green Jobs & Solar Energy",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    short: "Solar PV Installation, Rooftop Maintenance, and Clean Energy.",
    overview:
      "The Green Jobs sector trains youth in renewable energy, solar panel installation, and sustainable environmental practices.",
    roles: ["Solar Panel Installation Technician", "Solar PV Technician", "Waste Management"],
    eligibility: "10th / ITI Pass",
  },
  {
    slug: "logistics",
    name: "Logistics & Supply Chain",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    short: "Warehouse Operations, Inventory, and Dispatch Management.",
    overview:
      "The Logistics sector equips candidates with barcode scanning, inventory management, and modern warehouse operations.",
    roles: ["Warehouse Picker & Packer", "Inventory Clerk", "Courier Delivery Executive"],
    eligibility: "8th / 10th Pass",
  },
  {
    slug: "tourism-hospitality",
    name: "Tourism & Hospitality",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    short: "Food & Beverage Service, Housekeeping, and Front Office.",
    overview:
      "The Tourism & Hospitality sector trains youth for guest service, restaurant operations, and hotel management roles.",
    roles: ["Food & Beverage Service Steward", "Housekeeping Attendant", "Front Office Associate"],
    eligibility: "10th Pass",
  },
  {
    slug: "aerospace-aviation",
    name: "Aerospace & Aviation",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    short: "Airport Ground Handling, Cabin Crew, and Aviation Support.",
    overview:
      "The Aerospace & Aviation sector prepares candidates for airport customer service, ground operations, and cargo handling.",
    roles: ["Airline Customer Service Executive", "Airport Ground Staff", "Cargo Handler"],
    eligibility: "12th Pass / Graduate",
  },
  {
    slug: "power",
    name: "Power & Electrical",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    short: "Electrical Distribution, Lineman, and Substation Maintenance.",
    overview:
      "The Power sector trains technicians in electrical safety, power distribution, and industrial wiring systems.",
    roles: ["Assistant Electrician", "Distribution Lineman", "Meter Reader"],
    eligibility: "8th / 10th Pass",
  },
];

export const courses: Course[] = [
  {
    id: 1,
    title: "Computer Fundamentals & Office Automation",
    category: "IT & Digital Skills",
    duration: "300 Hours (2.5 Months)",
    eligibility: "10th Pass",
    description:
      "Comprehensive course covering basic computer operations, MS Office, internet usage, and digital productivity tools.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    trainingType: "non-residential",
  },
  {
    id: 2,
    title: "Tally Prime with GST",
    category: "Accounting & Finance",
    duration: "480 Hours (4 Months)",
    eligibility: "12th Pass / Commerce",
    description:
      "Practical training covering computerized accounting, GST billing, return filing, and inventory management.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    trainingType: "residential",
  },
  {
    id: 3,
    title: "Retail Sales & Customer Service",
    category: "Retail & Management",
    duration: "240 Hours (2 Months)",
    eligibility: "10th Pass",
    description:
      "Career-oriented program focused on retail store operations, customer handling, billing, and communication skills.",
    image: "/assets/showcase/retail-india.jpg",
    trainingType: "non-residential",
  },
  {
    id: 4,
    title: "General Duty Assistant (Healthcare)",
    category: "Healthcare",
    duration: "600 Hours (5 Months)",
    eligibility: "10th / 12th Pass",
    description:
      "Hands-on patient care, hospital hygiene, vital signs monitoring, and clinical support training.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    trainingType: "residential",
  },
  {
    id: 5,
    title: "Self-Employed Tailor & Garment Making",
    category: "Apparel & Made-Ups",
    duration: "360 Hours (3 Months)",
    eligibility: "8th / 10th Pass",
    description:
      "Industrial sewing machine operation, pattern cutting, garment finishing, and entrepreneurship skills.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
    trainingType: "non-residential",
  },
  {
    id: 6,
    title: "Mobile & Electronics Hardware Repair",
    category: "Electronics & Hardware",
    duration: "540 Hours (4.5 Months)",
    eligibility: "10th / 12th Pass / ITI",
    description:
      "Practical diagnostics, soldering, component-level troubleshooting, and consumer electronics servicing.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    trainingType: "residential",
  },
  {
    id: 7,
    title: "Solar Panel Installation Technician",
    category: "Green Energy / Solar",
    duration: "540 Hours (4.5 Months)",
    eligibility: "10th / ITI Pass",
    description:
      "GSDM-aligned residential training on solar PV installation, wiring, inverter setup, and rooftop maintenance.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    trainingType: "residential",
  },
  {
    id: 8,
    title: "CNC Operator - Turning",
    category: "Capital Goods & Manufacturing",
    duration: "600 Hours (5 Months)",
    eligibility: "10th / ITI Pass",
    description:
      "Hands-on industrial machining, CNC turning operations, blueprint reading, and quality inspection.",
    image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=800&q=80",
    trainingType: "residential",
  },
  {
    id: 9,
    title: "Assistant Electrician",
    category: "Construction & Electrical",
    duration: "480 Hours (4 Months)",
    eligibility: "8th / 10th Pass",
    description:
      "Residential practical training in domestic & commercial wiring, circuit safety, and electrical fault repair.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    trainingType: "residential",
  },
  {
    id: 10,
    title: "Domestic Data Entry Operator",
    category: "IT & ITeS",
    duration: "240 Hours (2 Months)",
    eligibility: "10th / 12th Pass",
    description:
      "Short-term non-residential training in fast typing, spreadsheet management, and back-office data processing.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
    trainingType: "non-residential",
  },
  {
    id: 11,
    title: "Warehouse Picker & Packer",
    category: "Logistics & Supply Chain",
    duration: "240 Hours (2 Months)",
    eligibility: "8th / 10th Pass",
    description:
      "Non-residential skill program covering inventory handling, barcode scanning, safe packaging, and dispatch.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    trainingType: "non-residential",
  },
  {
    id: 12,
    title: "Food & Beverage Service Steward",
    category: "Tourism & Hospitality",
    duration: "300 Hours (2.5 Months)",
    eligibility: "10th Pass",
    description:
      "Short-term hospitality training in guest service, table etiquette, restaurant operations, and hygiene.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    trainingType: "non-residential",
  },
  {
    id: 13,
    title: "Assistant Beauty Therapist",
    category: "Beauty & Wellness",
    duration: "300 Hours (2.5 Months)",
    eligibility: "10th Pass",
    description:
      "NSDC-aligned training in skincare, hair styling, makeup artistry, salon hygiene, and client consultation.",
    image: "/assets/courses/beauty-wellness.jpg",
    trainingType: "non-residential",
  },
  {
    id: 14,
    title: "Business Correspondent & Banking Facilitator",
    category: "BFSI (Banking & Finance)",
    duration: "300 Hours (2.5 Months)",
    eligibility: "12th Pass",
    description:
      "Training in rural banking operations, digital financial inclusion, KYC compliance, and micro-credit services.",
    image: "/assets/courses/bfsi-banking.jpg",
    trainingType: "non-residential",
  },
  {
    id: 15,
    title: "Automotive Service Technician (Two & Three Wheeler)",
    category: "Automotive",
    duration: "480 Hours (4 Months)",
    eligibility: "10th / ITI Pass",
    description:
      "Hands-on vehicle diagnostics, engine servicing, electrical troubleshooting, and workshop safety.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
    trainingType: "residential",
  },
  {
    id: 16,
    title: "Customer Care Executive (Telecom)",
    category: "Telecom",
    duration: "240 Hours (2 Months)",
    eligibility: "12th Pass",
    description:
      "Voice and non-voice customer support, CRM software handling, telecom troubleshooting, and communication skills.",
    image: "/assets/courses/telecom-care.jpg",
    trainingType: "non-residential",
  },
  {
    id: 17,
    title: "Organic Grower & Modern Agriculture",
    category: "Agriculture",
    duration: "300 Hours (2.5 Months)",
    eligibility: "8th / 10th Pass",
    description:
      "Sustainable farming practices, soil health management, organic composting, and crop protection techniques.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    trainingType: "non-residential",
  },
  {
    id: 18,
    title: "Unarmed Security Guard",
    category: "Security",
    duration: "240 Hours (2 Months)",
    eligibility: "8th / 10th Pass",
    description:
      "Physical fitness, access control, visitor management, emergency response, and fire safety protocols.",
    image: "/assets/courses/security-guard.jpg",
    trainingType: "residential",
  },
  {
    id: 19,
    title: "Plumber (General)",
    category: "Plumbing",
    duration: "480 Hours (4 Months)",
    eligibility: "8th / 10th Pass",
    description:
      "Residential and commercial pipe fitting, sanitary fixture installation, leak detection, and maintenance.",
    image: "/assets/courses/plumbing-tech.jpg",
    trainingType: "residential",
  },
  {
    id: 20,
    title: "Food Processing & Quality Technician",
    category: "Food Processing",
    duration: "360 Hours (3 Months)",
    eligibility: "10th Pass",
    description:
      "Food safety standards (FSSAI), hygienic packaging, preservation, and quality control in food units.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    trainingType: "non-residential",
  },
  {
    id: 21,
    title: "Handicrafts & Artisan Maker",
    category: "Handicrafts & Carpet",
    duration: "300 Hours (2.5 Months)",
    eligibility: "8th / 10th Pass",
    description:
      "Traditional Indian handicrafts, embroidery, artisan product finishing, and direct market-linkage skills.",
    image: "/assets/courses/handicrafts.jpg",
    trainingType: "non-residential",
  },
  {
    id: 22,
    title: "Media & Digital Content Creator",
    category: "Media & Entertainment",
    duration: "300 Hours (2.5 Months)",
    eligibility: "12th Pass",
    description:
      "Graphic design, video editing, social media content creation, and digital storytelling.",
    image: "/assets/courses/media-entertainment.jpg",
    trainingType: "non-residential",
  },
  {
    id: 23,
    title: "Fitness & Sports Trainer",
    category: "Sports & Fitness",
    duration: "360 Hours (3 Months)",
    eligibility: "12th Pass",
    description:
      "Physical fitness coaching, yoga, sports nutrition basics, and youth wellness training.",
    image: "/assets/courses/sports-fitness.jpg",
    trainingType: "non-residential",
  },
  {
    id: 24,
    title: "Textile & Weaving Operator",
    category: "Textile",
    duration: "360 Hours (3 Months)",
    eligibility: "8th / 10th Pass",
    description:
      "Modern textile loom operation, fabric quality checking, and garment production workflows.",
    image: "/assets/courses/textile-weaving.jpg",
    trainingType: "residential",
  },
];

export const trainingCenters: TrainingCenter[] = [
  {
    id: 1,
    badge: "Porbandar",
    name: "Lakshya Skill Center - Porbandar",
    facilities: "Computer Lab & Practical Classroom",
    location: "Porbandar District, Gujarat",
    status: "Active",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80",
    phone: "+91 00000 00001",
  },
  {
    id: 2,
    badge: "Junagadh",
    name: "Lakshya Skill Center - Junagadh",
    facilities: "Digital Classroom & Vocational Training",
    location: "Junagadh District, Gujarat",
    status: "Active",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    phone: "+91 00000 00002",
  },
  {
    id: 3,
    badge: "Computer Lab",
    name: "Practical Computer & Skill Classroom",
    facilities: "Dedicated Computers & Guided Practice",
    location: "Gujarat Skill Training Network",
    status: "Active",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    phone: "+91 00000 00003",
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    title: "Computer Lab & IT Training",
    caption: "Hands-on computer operations and digital literacy session.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80",
    title: "Technical & Electronics Workshop",
    caption: "Practical equipment training at our skill center.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    title: "Interactive Classroom Session",
    caption: "Guided classroom instruction and career mentoring.",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
    title: "Apparel & Tailoring Practice",
    caption: "Vocational skill development in garment and tailoring.",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    title: "Healthcare Skill Training",
    caption: "Patient care and healthcare support training module.",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    title: "Accounting & Office Skills",
    caption: "Practical training in office administration and finance.",
  },
];

export const announcements: Announcement[] = [
  {
    id: 1,
    title: "New Skill Development Batch Admissions Open",
    category: "Admission",
    content:
      "Registrations are open for upcoming vocational training batches across IT, Tally, Healthcare, and Apparel sectors. Contact our counseling team for batch schedules.",
    publishedDate: "2026-12-01",
  },
  {
    id: 2,
    title: "Career Guidance & Placement Workshop",
    category: "Event",
    content:
      "Free career counseling and interview preparation session for students at our Porbandar and Junagadh training centers.",
    publishedDate: "2026-11-24",
  },
];

export const servicesList = [
  {
    badge: "Training",
    title: "Vocational Skill Training",
    description:
      "Hands-on, industry-aligned practical training across IT, Healthcare, Apparel, Electronics, Retail, and other key sectors.",
  },
  {
    badge: "Guidance",
    title: "Career Counseling & Mentoring",
    description:
      "One-on-one guidance to help students choose the right skill sector and career path based on their interests and qualifications.",
  },
  {
    badge: "Employment",
    title: "Placement & Self-Employment Support",
    description:
      "Job readiness workshops, interview preparation, and support for connecting trained youth with employers or self-employment.",
  },
];
