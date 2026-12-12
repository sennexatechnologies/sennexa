import {
  AppWindow,
  Boxes,
  Workflow,
  Search,
  TrendingUp,
  Fingerprint,
  Server,
  Compass,
  BriefcaseBusiness,
  Scale,
  Hotel,
  Utensils,
  Store,
  Landmark,
  Church,
  CalendarDays,
} from "lucide-react";

export const services = [
  {
    id: "digital-experiences",
    icon: AppWindow,
    title: "Digital Experiences",
    summary: "Turn first impressions into meaningful enquiries.",
    problem: "A slow or confusing site makes it harder for customers to take the next step.",
    solution:
      "A clear, mobile-first website that helps people understand your offer and act on it.",
    deliverables:
      "Website strategy, responsive design and development, enquiry pathways, and launch checks.",
  },
  {
    id: "custom-software",
    icon: Boxes,
    title: "Custom Software",
    summary: "Build tools that fit the way your business works.",
    problem: "Off-the-shelf tools sometimes force teams into workarounds and duplicate records.",
    solution: "Purpose-built software designed around the tasks your team performs every day.",
    deliverables:
      "Requirements, workflow design, application development, integration and handover.",
  },
  {
    id: "business-automation",
    icon: Workflow,
    title: "Business Automation",
    summary: "Give your team time back by removing repetitive work.",
    problem: "Manual handoffs, reminders and copy-paste tasks slow down delivery.",
    solution:
      "Connect the right systems and automate predictable steps while keeping people in control.",
    deliverables:
      "Process mapping, workflow integrations, automation rules and operating guidance.",
  },
  {
    id: "search-visibility",
    icon: Search,
    title: "Search Visibility",
    summary: "Help customers find you when they need you most.",
    problem: "Customers search for a service, but your business is hard to find or understand.",
    solution: "Improve the way search engines and local customers discover your business.",
    deliverables:
      "Technical SEO review, on-page improvements, local visibility and Google Business Profile guidance.",
  },
  {
    id: "digital-growth",
    icon: TrendingUp,
    title: "Digital Growth",
    summary: "Connect marketing activity to what the business needs.",
    problem: "Campaigns and content can drive activity without generating useful enquiries.",
    solution:
      "Align your channels, landing pages and calls to action with a clear commercial goal.",
    deliverables:
      "Digital growth planning, campaign and content direction, landing pages and measurement guidance.",
  },
  {
    id: "brand-systems",
    icon: Fingerprint,
    title: "Brand Systems",
    summary: "Make every customer touchpoint unmistakably yours.",
    problem: "Inconsistent materials make it harder to build recognition and trust.",
    solution:
      "Create a visual system your team can apply across print, web and everyday documents.",
    deliverables: "Visual identity, graphic design, business collateral and practical templates.",
  },
  {
    id: "it-infrastructure",
    icon: Server,
    title: "IT Infrastructure",
    summary: "Set up the essentials that keep your business moving.",
    problem: "Fragmented domains, email and hosting create avoidable day-to-day problems.",
    solution: "Put reliable, manageable foundations in place and document who owns what.",
    deliverables: "Business email, domain and hosting setup, configuration review and handover.",
  },
  {
    id: "technology-consulting",
    icon: Compass,
    title: "Technology Consulting",
    summary: "Make better technology decisions before you commit.",
    problem: "It can be hard to tell which systems to replace, integrate or leave alone.",
    solution:
      "Identify the problem, weigh your options, and agree on a practical sequence for change.",
    deliverables:
      "Discovery, digital transformation planning, system reviews and a prioritised roadmap.",
  },
];

export const industries = [
  {
    icon: BriefcaseBusiness,
    title: "Professional Services",
    summary:
      "Make expertise easy to evaluate and give prospective clients a clear route to enquire.",
  },
  {
    icon: Scale,
    title: "Legal Practices",
    summary:
      "Explain practice areas, build confidence, and make the right contact details easy to find.",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    summary: "Show guests what makes a property worth visiting and simplify direct enquiries.",
  },
  {
    icon: Utensils,
    title: "Restaurants",
    summary: "Make menus, opening hours and reservations easy to find on a phone.",
  },
  {
    icon: Store,
    title: "Small & Medium Businesses",
    summary: "Connect local visibility and lead capture to workflows your team can maintain.",
  },
  {
    icon: Landmark,
    title: "Institutions",
    summary: "Organise information, resources and service pathways around the people who use them.",
  },
  {
    icon: Church,
    title: "Churches",
    summary:
      "Give visitors and members one place to find service times, announcements and contacts.",
  },
  {
    icon: CalendarDays,
    title: "Events & Creative Businesses",
    summary: "Showcase past work and collect better briefs for upcoming events and commissions.",
  },
];

export const stages = [
  {
    title: "Discover",
    summary:
      "We get to know your organisation, your customers and the friction getting in their way. Before deciding what to build, we agree on the business problem worth solving.",
    activities: [
      "Business discovery",
      "Needs assessment",
      "Customer understanding",
      "Opportunity identification",
    ],
    outcome: "A clearer understanding of the problem and the right direction.",
  },
  {
    title: "Engineer",
    summary:
      "We design the experience, architecture and strategy around what your business needs to achieve, rather than forcing a particular tool to fit.",
    activities: [
      "Solution planning",
      "Experience design",
      "Technical architecture",
      "Strategy development",
    ],
    outcome: "A considered solution aligned with your business objectives.",
  },
  {
    title: "Deploy",
    summary:
      "We build the solution, connect the parts, and test the real journeys your team and customers will use before launch.",
    activities: ["Development", "Integration", "Quality assurance", "Implementation"],
    outcome: "A properly developed and tested solution.",
  },
  {
    title: "Optimise",
    summary:
      "Once the solution is live, we can review what is working and identify what should change as your business grows.",
    activities: [
      "Performance evaluation",
      "Refinement",
      "Visibility improvements",
      "Continuous optimisation where engaged",
    ],
    outcome: "A practical pathway for ongoing improvement.",
  },
];

export const principles = [
  {
    title: "Business first",
    text: "We begin with what your organisation needs to improve, not with a preferred platform.",
  },
  {
    title: "Practical technology",
    text: "The right system is one your team can use, understand and maintain.",
  },
  {
    title: "Thoughtful execution",
    text: "We pay attention to the details that matter: clear content, reliable software and careful handover.",
  },
  {
    title: "Connected solutions",
    text: "Your website, brand and workflows should reinforce each other rather than operate in isolation.",
  },
];
