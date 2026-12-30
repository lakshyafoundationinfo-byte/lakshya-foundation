export interface PartnerDetail {
  slug: string;
  name: string;
  type: string;
  logo: string;
  logoDarkBg?: boolean;
  shortDesc: string;
  heroTitle: string;
  heroSubtitle: string;
  benefitsTag: string;
  benefitsHeading: string;
  benefits: { title: string; desc: string }[];
  bannerTitle: string;
  bannerText: string;
  bannerImage: string;
  aboutImage?: string;
  impactHeading: string;
  impactSubheading: string;
  impactPara1: string;
  impactPara2: string;
  impactQuote: string;
  solutions: { title: string; desc: string }[];
  aboutHeading: string;
  partnerAbout: string;
  lakshyaAbout: string;
}

export const partnersData: PartnerDetail[] = [
  {
    slug: "convegenius",
    name: "ConveGenius Edu Solution Private Limited",
    type: "AI & EdTech",
    logo: "/assets/partnerships/convegenius.png",
    shortDesc:
      "Empowering Schools, Colleges, and Unemployed Youth through Conversational AI, Voice Companions, and Sovereign EduAI Skilling Tools.",
    heroTitle: "LAKSHYA FOUNDATION + CONVEGENIUS",
    heroSubtitle:
      "Empowering Schools, Colleges, and Unemployed Youth through Conversational AI, Voice Companions, and Sovereign EduAI Skilling Tools.",
    benefitsTag: "BENEFITS OF OUR AI SKILLING ECOSYSTEM",
    benefitsHeading:
      "GET THE AI TOOLS, ADAPTIVE LEARNING LABS + PRACTICAL TRAINING NEEDED FOR FUTURE EMPLOYABILITY.",
    benefits: [
      {
        title: "FOCUS ON LEARNING & GROWTH",
        desc: "We analyze institutional and student skill requirements to set up tailored Advance AI Labs. Schools, colleges, and youth can focus purely on learning while we manage the technical framework.",
      },
      {
        title: "END-TO-END IMPLEMENTATION",
        desc: "Lakshya Foundation acts as a single point of coordination—connecting ConveGenius’s AI platforms seamlessly with classrooms, educators, and skill-development centers.",
      },
      {
        title: "CONTINUOUS SKILL & CAREER OPTIMIZATION",
        desc: "Through real-time AI diagnostics and adaptive modules, we continuously upgrade learner capabilities to match evolving industry and employability demands.",
      },
    ],
    bannerTitle: "BHARAT EDUAI STACK & SWIFTBHARAT LEARNING NETWORK",
    bannerText:
      "ConveGenius.AI powers India's largest educational AI ecosystem—impacting over 150 million learners across 5,300+ PAL Labs and 22+ state Vidya Samiksha Kendras. Through flagship platforms like SwiftChat, Swiftee, SwiftPAL, and Career Tours, Lakshya Foundation brings next-gen Generative AI, vocational skilling, and employability tools directly to local campuses and job seekers.",
    bannerImage: "/assets/partnerships/convegenius-classroom.jpg",
    aboutImage: "/assets/services/digital-literacy.jpg",
    impactHeading: "LAKSHYA FOUNDATION + CONVEGENIUS: TRANSFORMING CLASSROOMS & CAREERS",
    impactSubheading: "BRIDGING THE DIGITAL & EMPLOYABILITY GAP",
    impactPara1:
      "By combining ConveGenius’s mobile-first and offline-capable AI architecture with Lakshya Foundation’s grassroots outreach, we ensure that students from schools, colleges, and unemployed backgrounds gain hands-on exposure to modern AI tools.",
    impactPara2:
      "Every learner’s progress is tracked through intelligent diagnostics to identify skill gaps early and provide targeted career readiness support.",
    impactQuote:
      "Together, we are democratizing access to Advance AI Labs and personalized learning—turning classrooms into innovation hubs and preparing youth for high-growth careers.",
    solutions: [
      {
        title: "SwiftChat (Generative AI Tutor Bots)",
        desc: "Conversational AI platform powered by the 6A Framework, offering subject-specific virtual AI tutors, voice/video transcripts, and instant doubt-solving in multiple Indian languages.",
      },
      {
        title: "Swiftee (AI Voice Learning Companion)",
        desc: "An expressive, AI-powered voice learning companion featuring 300+ interactive guided activities across Android and Windows to make skill acquisition engaging and intuitive.",
      },
      {
        title: "SwiftPAL (Adaptive AI Learning Labs)",
        desc: "Gamified, personalized adaptive learning platform designed for digital labs—delivering tailored missions, real-time analytics, and offline-capable learning at every student's own pace.",
      },
      {
        title: "Career Tours Mini App (AI Career Readiness)",
        desc: "A self-paced digital exploration tool (developed alongside Amazon Future Engineers) helping students and unemployed youth discover tech careers and build job readiness.",
      },
      {
        title: "PinAcLe® & Swift Insights (AI Diagnostics)",
        desc: "Advanced educational measurement scale using Item Response Theory and AI analytics to track longitudinal progress and identify skill gaps early.",
      },
      {
        title: "Bharat EduAI & TVET Skilling Stack",
        desc: "Scalable vernacular AI infrastructure supporting vocational education (TVET), digital literacy, and high-growth youth employability.",
      },
    ],
    aboutHeading: "WE MAKE IT EASY TO LEARN, INNOVATE + SCALE WITH AI",
    partnerAbout:
      "ConveGenius.AI is a leading Indian EdTech and Sovereign AI organization dedicated to bridging education, TVET skilling, and youth employability. With flagship AI tools including SwiftChat, Swiftee, SwiftPAL, and PinAcLe®, ConveGenius partners with 22+ state governments, CSR initiatives, and educational institutions—including an AI Innovation Hub in Ahmedabad—to democratize quality AI learning across India.",
    lakshyaAbout:
      "Lakshya Foundation is committed to empowering youth, students, and educational institutions through skill development, Advance AI Lab setups, and career-oriented training. By bridging academia with industry-ready technologies, Lakshya Foundation prepares the next generation for sustainable employment and nation-building.",
  },
  {
    slug: "investire-ventures",
    name: "Investire Ventures Pvt. Ltd.",
    type: "Strategic & Corporate",
    logo: "/assets/partnerships/investire.png",
    logoDarkBg: true,
    shortDesc:
      "Driving Digital Infrastructure, IT Consultancy, and Strategic Skill Development for Sustainable Youth Employability.",
    heroTitle: "LAKSHYA FOUNDATION + INVESTIRE VENTURES PVT. LTD.",
    heroSubtitle:
      "Driving Digital Infrastructure, IT Consultancy, and Strategic Skill Development for Sustainable Youth Employability.",
    benefitsTag: "BENEFITS OF OUR STRATEGIC ASSOCIATION",
    benefitsHeading:
      "BUILDING SCALABLE TECH ECOSYSTEMS + INDUSTRY-READY WORKFORCE FOR TOMORROW.",
    benefits: [
      {
        title: "TECHNOLOGY & INFRASTRUCTURE ENABLEMENT",
        desc: "Leveraging enterprise IT consultancy and digital solutions to modernize skill-development centers and institutional learning environments.",
      },
      {
        title: "INDUSTRY-ALIGNED SKILL BRIDGING",
        desc: "Connecting grassroots training initiatives with real-world corporate standards so students and unemployed youth gain practical, job-ready competencies.",
      },
      {
        title: "SCALABLE & SUSTAINABLE GROWTH",
        desc: "Combining strategic venture insights with structured educational outreach to create long-term socioeconomic impact and career pathways.",
      },
    ],
    bannerTitle: "EMPOWERING ENTERPRISE & YOUTH THROUGH STRATEGIC COLLABORATION",
    bannerText:
      "Led by Director Anand Nalwa, Investire Ventures brings strong expertise in IT consultancy, software systems, and strategic business ventures. Through this collaboration, Lakshya Foundation aligns its Advance AI Labs and skilling programs with modern corporate expectations—ensuring learners are prepared for real industry workflows.",
    bannerImage: "/assets/services/career-counseling.jpg",
    aboutImage: "/assets/courses/bfsi-banking.jpg",
    impactHeading: "LAKSHYA FOUNDATION + INVESTIRE VENTURES: CONNECTING EDUCATION WITH INDUSTRY",
    impactSubheading: "ACCELERATING DIGITAL READINESS & EMPLOYABILITY",
    impactPara1:
      "By integrating enterprise-grade IT perspectives with Lakshya Foundation’s campus and community skilling initiatives, we help schools, colleges, and job seekers transition smoothly into technology-driven careers.",
    impactPara2:
      "Our shared focus emphasizes practical digital fluency, structured mentorship, and modern infrastructure to bridge the gap between academic learning and corporate hiring needs.",
    impactQuote:
      "Together, we are fostering a future-ready talent ecosystem—equipping students and unemployed youth with the technical skills and corporate exposure needed to thrive.",
    solutions: [
      {
        title: "IT Consultancy & Digital Systems",
        desc: "Supporting modern software architecture, web portals, and digital infrastructure for institutional skilling setups.",
      },
      {
        title: "Corporate Readiness & Skilling",
        desc: "Aligning training modules with current enterprise standards to boost youth employability and placement outcomes.",
      },
      {
        title: "Strategic Ecosystem Development",
        desc: "Facilitating structured partnerships between educational institutions, technology providers, and industry networks.",
      },
    ],
    aboutHeading: "WE MAKE IT EASY TO INNOVATE, COLLABORATE + BUILD FUTURE CAREERS",
    partnerAbout:
      "Investire Ventures (Investire Ventures LLP / formerly Investire Ventures Pvt. Ltd.), spearheaded by Anand Nalwa in Gurugram, is an Indian enterprise specializing in IT consultancy, computer programming, digital portals, and strategic business ventures. With a strong operational track record, the organization focuses on delivering scalable technology and commercial solutions across India.",
    lakshyaAbout:
      "Lakshya Foundation is committed to empowering youth, students, and educational institutions through skill development, Advance AI Lab setups, and career-oriented training. By bridging academia with industry-ready technologies, Lakshya Foundation prepares the next generation for sustainable employment and nation-building.",
  },
  {
    slug: "vani-futura",
    name: "Vani Futura (OPC) Pvt. Ltd.",
    type: "Skill & Implementation",
    logo: "/assets/partnerships/vani-futura.png",
    shortDesc:
      "Strengthening Industrial Supply Chains, Resource Distribution, and Practical Workforce Skilling for Sustainable Economic Growth.",
    heroTitle: "LAKSHYA FOUNDATION + VANI FUTURA PRIVATE LIMITED",
    heroSubtitle:
      "Strengthening Industrial Supply Chains, Resource Distribution, and Practical Workforce Skilling for Sustainable Economic Growth.",
    benefitsTag: "BENEFITS OF OUR STRATEGIC ASSOCIATION",
    benefitsHeading:
      "BRIDGING INDUSTRIAL TRADE NETWORKS + PRACTICAL SKILL DEVELOPMENT FOR TOMORROW.",
    benefits: [
      {
        title: "INDUSTRY-RELEVANT WORKFORCE EXPOSURE",
        desc: "Connecting vocational and technical training initiatives with real-world commercial supply chain and distribution operations.",
      },
      {
        title: "GRASSROOTS ECONOMIC EMPOWERMENT",
        desc: "Creating meaningful employment pathways for students and unemployed youth through structured skill alignment with active industrial sectors.",
      },
      {
        title: "RELIABLE & SCALABLE COLLABORATION",
        desc: "Combining strong commercial distribution capabilities with organized community outreach to support long-term regional development.",
      },
    ],
    bannerTitle: "CONNECTING COMMERCIAL ENTERPRISE WITH COMMUNITY SKILLING",
    bannerText:
      "Vani Futura brings established expertise in wholesale trading, metals, minerals, and interstate distribution networks. Through this association, Lakshya Foundation aligns its skill-development programs with practical commercial workflows—helping youth build career-ready capabilities.",
    bannerImage: "/assets/courses/plumbing-tech.jpg",
    aboutImage: "/assets/courses/security-guard.jpg",
    impactHeading: "LAKSHYA FOUNDATION + VANI FUTURA: BUILDING PRACTICAL CAREER PATHWAYS",
    impactSubheading: "ALIGNING VOCATIONAL SKILLS WITH REAL-WORLD INDUSTRY NEEDS",
    impactPara1:
      "By combining Vani Futura’s commercial distribution experience with Lakshya Foundation’s grassroots training programs, we help students and job seekers understand real operational and supply-chain standards.",
    impactPara2:
      "Our shared focus emphasizes practical readiness, operational discipline, and structured career guidance to empower youth for sustainable livelihoods.",
    impactQuote:
      "Together, we are strengthening the bridge between active industry sectors and emerging talent—preparing youth for dignified employment and self-reliance.",
    solutions: [
      {
        title: "Supply Chain & Distribution Insights",
        desc: "Introducing learners to real-world wholesale logistics, inventory management, and commercial operations.",
      },
      {
        title: "Vocational & Employability Training",
        desc: "Equipping students and unemployed youth with practical workplace skills tailored to industrial requirements.",
      },
      {
        title: "Regional Workforce Development",
        desc: "Supporting structured community initiatives that connect skilled youth with growing commercial ecosystems.",
      },
    ],
    aboutHeading: "WE MAKE IT EASY TO COLLABORATE, EMPOWER + BUILD SUSTAINABLE CAREERS",
    partnerAbout:
      "Vani Futura (Vani Futura OPC Private Limited) is an active Indian trading and distribution enterprise headquartered in Chhattisgarh with interstate commercial operations. Specializing in wholesale trading and the distribution of metals, minerals, and industrial commodities, the company has demonstrated rapid growth and strong supply-chain execution.",
    lakshyaAbout:
      "Lakshya Foundation is committed to empowering youth, students, and educational institutions through skill development, Advance AI Lab setups, and career-oriented training. By bridging academia with industry-ready technologies, Lakshya Foundation prepares the next generation for sustainable employment and nation-building.",
  },
  {
    slug: "savy-food-organic",
    name: "Savy Food & Organic Private Limited",
    type: "Agribusiness & Food",
    logo: "/assets/partnerships/savy-food.png",
    shortDesc:
      "Advancing Sustainable Agribusiness, Quality Food Supply Chains, and Rural Workforce Skilling for Inclusive Growth.",
    heroTitle: "LAKSHYA FOUNDATION + SAVY FOOD & ORGANIC PRIVATE LIMITED",
    heroSubtitle:
      "Advancing Sustainable Agribusiness, Quality Food Supply Chains, and Rural Workforce Skilling for Inclusive Growth.",
    benefitsTag: "BENEFITS OF OUR AGRIBUSINESS ASSOCIATION",
    benefitsHeading:
      "STRENGTHENING AGRICULTURAL VALUE CHAINS + PRACTICAL AGRI-SECTOR SKILLING FOR TOMORROW.",
    benefits: [
      {
        title: "AGRI-SUPPLY CHAIN & QUALITY EXPOSURE",
        desc: "Connecting students and youth with real-world agro-commodity grading, edible oil standards, and APMC-registered trade networks.",
      },
      {
        title: "RURAL & YOUTH EMPLOYABILITY READINESS",
        desc: "Equipping aspiring job seekers with practical knowledge in food quality assurance, agri-logistics, and sustainable agribusiness operations.",
      },
      {
        title: "FARM-TO-MARKET ECOSYSTEM IMPACT",
        desc: "Combining structured agricultural distribution expertise with grassroots skill development to support rural livelihoods and food sustainability.",
      },
    ],
    bannerTitle: "CONNECTING SUSTAINABLE AGRIBUSINESS WITH SKILLED TALENT",
    bannerText:
      "Headquartered in Mumbai, Savy Food & Organic Private Limited brings specialized expertise in quality-graded agro-commodities, edible oils, and organic food distribution. Through this association, Lakshya Foundation aligns its skill-development initiatives with modern food-sector and agri-trade standards.",
    bannerImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
    aboutImage: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80",
    impactHeading: "LAKSHYA FOUNDATION + SAVY FOOD & ORGANIC: EMPOWERING YOUTH IN AGRIBUSINESS",
    impactSubheading: "BRIDGING GRASSROOTS SKILLING WITH MODERN FOOD & COMMODITY CHAINS",
    impactPara1:
      "By integrating Savy Food & Organic’s commercial agri-trade experience with Lakshya Foundation’s campus and community skilling programs, we introduce students and unemployed youth to structured agricultural supply chains.",
    impactPara2:
      "Our shared focus emphasizes commodity quality standards, sustainable sourcing awareness, and practical career guidance to prepare youth for growing opportunities in the food and agro-processing sectors.",
    impactQuote:
      "Together, we are building stronger linkages between sustainable agriculture and skilled youth—creating meaningful career pathways in India's vital food and agribusiness economy.",
    solutions: [
      {
        title: "Agro-Commodity Grading & Quality",
        desc: "Introducing learners to quality assessment, packaging benchmarks, and food safety standards in agricultural trade.",
      },
      {
        title: "Agribusiness & Supply Chain Skilling",
        desc: "Equipping students and job seekers with operational insights into APMC networks, procurement, and wholesale distribution.",
      },
      {
        title: "Sustainable & Organic Food Awareness",
        desc: "Promoting knowledge of organic produce, clean food ecosystems, and rural entrepreneurship opportunities.",
      },
    ],
    aboutHeading: "WE MAKE IT EASY TO COLLABORATE, EMPOWER + GROW SUSTAINABLY",
    partnerAbout:
      "Savy Food & Organic Private Limited is a Mumbai-based Indian agribusiness enterprise specializing in quality-graded agro-commodities, edible oils, and organic food products. Operating through registered APMC trade channels and strict quality benchmarks, the company connects agricultural producers with reliable commercial markets across India.",
    lakshyaAbout:
      "Lakshya Foundation is committed to empowering youth, students, and educational institutions through skill development, Advance AI Lab setups, and career-oriented training. By bridging academia with industry-ready technologies, Lakshya Foundation prepares the next generation for sustainable employment and nation-building.",
  },
  {
    slug: "save-greentech",
    name: "Savy Greentech PVT. LTD.",
    type: "E-Mobility & Green Tech",
    logo: "/assets/partnerships/save-greentech.png",
    shortDesc:
      "Advancing Clean E-Mobility, Green Technology Engineering, and Future-Ready EV Skilling for Sustainable Youth Careers.",
    heroTitle: "LAKSHYA FOUNDATION + SAVY GREENTECH PVT. LTD.",
    heroSubtitle:
      "Advancing Clean E-Mobility, Green Technology Engineering, and Future-Ready EV Skilling for Sustainable Youth Careers.",
    benefitsTag: "BENEFITS OF OUR GREEN TECH ASSOCIATION",
    benefitsHeading:
      "DRIVING CLEAN ENERGY INNOVATION + PRACTICAL EV WORKFORCE SKILLING FOR TOMORROW.",
    benefits: [
      {
        title: "REAL-WORLD EV ENGINEERING EXPOSURE",
        desc: "Connecting students and technical learners with indigenous electric vehicle design, assembly, and clean-tech manufacturing workflows.",
      },
      {
        title: "GREEN CAREER & EMPLOYABILITY READINESS",
        desc: "Equipping youth and job seekers with practical skills in electric mobility, battery systems, and sustainable technology sectors.",
      },
      {
        title: "SUSTAINABLE CAMPUS & COMMUNITY IMPACT",
        desc: "Combining eco-friendly mobility innovation with grassroots skill development to support India's green energy transition.",
      },
    ],
    bannerTitle: "POWERING THE E-MOBILITY REVOLUTION WITH SKILLED TALENT",
    bannerText:
      "Headquartered in Ahmedabad, Savy Greentech Private Limited (operating under the brand Savë) brings full in-house EV design and manufacturing expertise. Through this association, Lakshya Foundation aligns its technical training initiatives with emerging clean-tech and electric vehicle industry standards.",
    bannerImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
    aboutImage: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=80",
    impactHeading: "LAKSHYA FOUNDATION + SAVY GREENTECH: PREPARING YOUTH FOR THE GREEN ECONOMY",
    impactSubheading: "BRIDGING TECHNICAL EDUCATION WITH CLEAN MOBILITY MANUFACTURING",
    impactPara1:
      "By integrating Savy Greentech’s practical electric vehicle engineering insights with Lakshya Foundation’s campus and community skilling programs, we introduce students and unemployed youth to high-growth green technologies.",
    impactPara2:
      "Our shared focus emphasizes hands-on technical awareness, sustainable engineering practices, and structured career guidance to build a job-ready EV workforce.",
    impactQuote:
      "Together, we are fostering sustainable innovation and technical excellence—preparing the next generation for rewarding careers in India's rapidly growing e-mobility sector.",
    solutions: [
      {
        title: "EV Architecture & Clean Tech Insights",
        desc: "Introducing learners to electric powertrain fundamentals, campus mobility vehicles, and sustainable engineering.",
      },
      {
        title: "Green Workforce & Technical Skilling",
        desc: "Preparing students and job seekers with industry-relevant competencies for emerging EV and clean energy roles.",
      },
      {
        title: "Sustainable Campus & Smart Mobility",
        desc: "Promoting eco-friendly transportation awareness and practical green-tech projects across educational institutions.",
      },
    ],
    aboutHeading: "WE MAKE IT EASY TO INNOVATE, SKILL + BUILD A GREENER FUTURE",
    partnerAbout:
      "Savy Greentech Private Limited (operating under the brand Savë) is an Ahmedabad-based Indian electric vehicle manufacturer specializing in purpose-built campus mobility carts, electric cargo loaders (ElecTruck), passenger e-rickshaws (TukTuk-e), and municipal utility EVs. With full in-house design-to-assembly capabilities, the company delivers sustainable mobility solutions across universities, hospitals, resorts, and smart cities.",
    lakshyaAbout:
      "Lakshya Foundation is committed to empowering youth, students, and educational institutions through skill development, Advance AI Lab setups, and career-oriented training. By bridging academia with industry-ready technologies, Lakshya Foundation prepares the next generation for sustainable employment and nation-building.",
  },
  {
    slug: "savy-infra-logistics",
    name: "Savy Infra & Logistics LTD.",
    type: "Infrastructure & Logistics",
    logo: "/assets/partnerships/savy-infra.jpg",
    shortDesc:
      "Advancing Infrastructure Engineering, Green Logistics, and Technical Workforce Skilling for Sustainable Industrial Growth.",
    heroTitle: "LAKSHYA FOUNDATION + SAVY INFRA & LOGISTICS LIMITED",
    heroSubtitle:
      "Advancing Infrastructure Engineering, Green Logistics, and Technical Workforce Skilling for Sustainable Industrial Growth.",
    benefitsTag: "BENEFITS OF OUR INFRASTRUCTURE & LOGISTICS ASSOCIATION",
    benefitsHeading:
      "CONNECTING HEAVY INFRASTRUCTURE & GREEN FLEETS + PRACTICAL TECHNICAL SKILLING FOR TOMORROW.",
    benefits: [
      {
        title: "INFRASTRUCTURE & EPC OPERATIONS EXPOSURE",
        desc: "Introducing technical learners to large-scale earthwork, foundation engineering, and turnkey infrastructure project management.",
      },
      {
        title: "GREEN LOGISTICS & FLEET READINESS",
        desc: "Equipping youth and job seekers with practical insights into modern supply-chain coordination, mining logistics, and EV truck operations.",
      },
      {
        title: "SUSTAINABLE INDUSTRIAL WORKFORCE IMPACT",
        desc: "Bridging grassroots vocational training with active national infrastructure projects to build dignified, long-term careers.",
      },
    ],
    bannerTitle: "POWERING NATIONAL INFRASTRUCTURE WITH SKILLED HUMAN CAPITAL",
    bannerText:
      "Headquartered in Ahmedabad/Gandhinagar, Gujarat (NSE-SME listed), Savy Infra & Logistics Limited (SIAL) brings proven execution across EPC earthwork, mining logistics, and asset-light transportation with a growing fleet of EV trucks. Through this association, Lakshya Foundation aligns its technical training initiatives with real-world engineering and green logistics standards.",
    bannerImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    aboutImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
    impactHeading: "LAKSHYA FOUNDATION + SIAL: BUILDING CAREERS IN INFRASTRUCTURE & LOGISTICS",
    impactSubheading: "BRIDGING VOCATIONAL SKILLING WITH LARGE-SCALE FIELD EXECUTION",
    impactPara1:
      "By combining Savy Infra & Logistics’ operational expertise across multi-state infrastructure and mining sites with Lakshya Foundation’s campus and community skilling programs, we prepare students and unemployed youth for high-demand technical roles.",
    impactPara2:
      "Our shared focus emphasizes site safety discipline, supply-chain efficiency, and sustainable transport awareness to create a job-ready industrial workforce.",
    impactQuote:
      "Together, we are connecting emerging technical talent with India's growing infrastructure and green logistics sectors—fostering practical skills and self-reliance.",
    solutions: [
      {
        title: "EPC & Civil Infrastructure Awareness",
        desc: "Familiarizing learners with turnkey project workflows, site operations, and safety compliance standards.",
      },
      {
        title: "Green Logistics & EV Fleet Operations",
        desc: "Introducing students and job seekers to modern freight management, carbon-conscious transport, and EV commercial fleets.",
      },
      {
        title: "Site-Ready Technical Skilling",
        desc: "Preparing youth with practical workplace discipline and operational skills aligned with infrastructure industry needs.",
      },
    ],
    aboutHeading: "WE MAKE IT EASY TO COLLABORATE, BUILD + EMPOWER FUTURE CAREERS",
    partnerAbout:
      "Savy Infra & Logistics Limited (established in 2006 and listed on NSE-SME) is an Ahmedabad/Gandhinagar-based infrastructure and logistics enterprise specializing in turnkey EPC earthwork, foundation engineering, mining logistics, and asset-light transportation across Gujarat, Odisha, Jharkhand, and Andhra Pradesh, alongside expanding EV truck deployments.",
    lakshyaAbout:
      "Lakshya Foundation is committed to empowering youth, students, and educational institutions through skill development, Advance AI Lab setups, and career-oriented training. By bridging academia with industry-ready technologies, Lakshya Foundation prepares the next generation for sustainable employment and nation-building.",
  },
  {
    slug: "earthen-roots",
    name: "Earthen Roots Private Limited",
    type: "Drone & Safety Tech",
    logo: "/assets/partnerships/earthen-roots.png",
    shortDesc:
      "Advancing Drone Technology, Disaster Resilience, and Specialized Technical Training for a Safer, Future-Ready Workforce.",
    heroTitle: "LAKSHYA FOUNDATION + EARTHEN ROOTS PRIVATE LIMITED",
    heroSubtitle:
      "Advancing Drone Technology, Disaster Resilience, and Specialized Technical Training for a Safer, Future-Ready Workforce.",
    benefitsTag: "BENEFITS OF OUR DRONE & SAFETY TECH ASSOCIATION",
    benefitsHeading:
      "INTEGRATING UAV INNOVATION & DISASTER READINESS + PRACTICAL SKILLING FOR TOMORROW.",
    benefits: [
      {
        title: "DRONE, UAV & SENSOR TECH EXPOSURE",
        desc: "Introducing students and youth to aerial surveillance, thermal inspection, and unmanned platform operations used in modern safety and industrial sectors.",
      },
      {
        title: "DISASTER MANAGEMENT & SAFETY PREPAREDNESS",
        desc: "Equipping campuses and job seekers with practical awareness in emergency response, first aid, fire safety, and public resilience protocols.",
      },
      {
        title: "HIGH-TECH FIELD SKILLING & EMPLOYABILITY",
        desc: "Connecting cutting-edge drone analytics and command-center technologies with structured training to unlock specialized technical careers.",
      },
    ],
    bannerTitle: "EMPOWERING YOUTH WITH DRONE & EMERGENCY RESPONSE CAPABILITIES",
    bannerText:
      "Based in Raipur with operations across Maharashtra and Chhattisgarh, Earthen Roots Private Limited delivers advanced solutions in disaster management, anti-drone security, aerial/underwater UAV platforms, and State Emergency Operations Centres (SEOC), backed by over 5,000 field training programs. Through this association, Lakshya Foundation brings high-impact drone and safety skilling to campuses and youth.",
    bannerImage: "/assets/courses/handicrafts.jpg",
    aboutImage: "/assets/services/self-defense.jpg",
    impactHeading: "LAKSHYA FOUNDATION + EARTHEN ROOTS: BUILDING SKILLED DRONE & SAFETY PROFESSIONALS",
    impactSubheading: "BRIDGING EMERGING UAV TECHNOLOGY WITH GRASSROOTS CAPACITY BUILDING",
    impactPara1:
      "By combining Earthen Roots’ hands-on field expertise in UAV platforms, emergency command systems, and safety training with Lakshya Foundation’s educational outreach, we expose students and unemployed youth to next-generation field technologies.",
    impactPara2:
      "Our shared focus emphasizes operational readiness, aerial data interpretation, and life-saving emergency skills to build confident, employable professionals.",
    impactQuote:
      "Together, we are equipping young minds with specialized drone technology and disaster-response skills—building both resilient communities and high-growth technical careers.",
    solutions: [
      {
        title: "Drone & UAV Operations Awareness",
        desc: "Introducing learners to aerial monitoring, payload applications, and sensor-driven inspection workflows.",
      },
      {
        title: "Disaster Response & Campus Safety Training",
        desc: "Conducting practical capacity-building modules on emergency preparedness, first aid, CPR, and fire safety.",
      },
      {
        title: "Security & Surveillance Tech Insights",
        desc: "Familiarizing students with modern radar, thermal detection, and emergency operations center (EOC) frameworks.",
      },
    ],
    aboutHeading: "WE MAKE IT EASY TO INNOVATE, TRAIN + PROTECT COMMUNITIES",
    partnerAbout:
      "Earthen Roots Private Limited (incorporated in 2019 in Raipur, Chhattisgarh) is a specialized solutions provider in disaster management, security and anti-drone systems, aerial/underwater UAV & ROV platforms, and State Emergency Operations Centres (SEOC), having delivered over 5,000 professional training programs for government agencies, industries, and institutions.",
    lakshyaAbout:
      "Lakshya Foundation is committed to empowering youth, students, and educational institutions through skill development, Advance AI Lab setups, and career-oriented training. By bridging academia with industry-ready technologies, Lakshya Foundation prepares the next generation for sustainable employment and nation-building.",
  },
  {
    slug: "rp-digital-labs",
    name: "RP Digital Labs Pvt. Ltd.",
    type: "Digital & Technology",
    logo: "/assets/partnerships/rp-digital.png",
    shortDesc:
      "Collaborating on digital skilling, IT infrastructure, and modern technology-enabled learning.",
    heroTitle: "LAKSHYA FOUNDATION + RP DIGITAL LABS PVT. LTD.",
    heroSubtitle:
      "Advancing Digital Literacy, IT Infrastructure, and Tech-Enabled Skill Development.",
    benefitsTag: "BENEFITS OF OUR DIGITAL PARTNERSHIP",
    benefitsHeading:
      "BUILDING MODERN IT LABS, DIGITAL SKILLS + TECH-READY CAREERS FOR YOUTH.",
    benefits: [
      {
        title: "MODERN IT INFRASTRUCTURE",
        desc: "Setting up high-efficiency digital classrooms and computer labs for hands-on learning.",
      },
      {
        title: "DIGITAL & IT-ITES TRAINING",
        desc: "Practical courses in office automation, data entry, and digital productivity.",
      },
      {
        title: "TECH CAREER READINESS",
        desc: "Preparing youth for modern corporate and digital service roles.",
      },
    ],
    bannerTitle: "BRIDGING THE DIGITAL DIVIDE",
    bannerText:
      "Partnering with RP Digital Labs Pvt. Ltd. strengthens Lakshya Foundation's digital literacy mission, equipping students with essential IT skills for today's economy.",
    bannerImage: "/assets/partnerships/convegenius-classroom.jpg",
    aboutImage: "/assets/services/digital-literacy.jpg",
    impactHeading: "LAKSHYA FOUNDATION + RP DIGITAL LABS: DIGITAL EMPOWERMENT",
    impactSubheading: "EQUIPPING YOUTH FOR THE DIGITAL ECONOMY",
    impactPara1:
      "Our collaboration ensures students in semi-urban and rural areas have access to modern computers and industry-relevant IT curricula.",
    impactPara2:
      "From basic computer literacy to specialized IT-ITeS roles, learners gain practical confidence.",
    impactQuote:
      "Together, we are building digitally empowered communities ready for tomorrow's opportunities.",
    solutions: [
      {
        title: "IT Lab & Digital Setup",
        desc: "Equipped 30-PC computer labs for practical, hands-on student training.",
      },
      {
        title: "IT-ITeS & Office Automation",
        desc: "Job-ready training in data entry, CRM, and digital office tools.",
      },
      {
        title: "Digital Certification",
        desc: "Industry-recognized credentials for government and corporate jobs.",
      },
    ],
    aboutHeading: "WE MAKE IT EASY TO LEARN, DIGITIZE + SUCCEED",
    partnerAbout:
      "RP Digital Labs Private Limited is an Indian technology and digital solutions company driving digital transformation and tech-enabled services.",
    lakshyaAbout:
      "Lakshya Foundation has trained 21,000+ youth and women across Gujarat, including 8,000+ learners in digital literacy programs.",
  },
];
