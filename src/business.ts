export const business = {
  name: "Sennexa Technologies",
  slogan: "Revenue Engineering. Always On.",
  location: "Nairobi, Kenya",
  founded: 2025,
  certification: "AGPO Certified",
  email: "sennexatechnologies@gmail.com",
  whatsapp: "+254795451238",
  referralRate: 0.1,
  origin: "https://sennexa.vercel.app",
  project: "https://golaw.co.ke/",
} as const;

export const commission = new Intl.NumberFormat("en-KE", { style: "percent" }).format(
  business.referralRate,
);

export const pages = [
  {
    path: "/",
    nav: "Home",
    title: "Revenue Engineering. Always On. | Sennexa Technologies",
    description:
      "Nairobi-based technology partner for websites, software, business automation, branding and digital growth.",
  },
  {
    path: "/services",
    nav: "Services",
    title: "Technology & Digital Services | Sennexa Technologies",
    description:
      "Discover website development, custom software, SEO, automation, branding and IT services from Sennexa Technologies in Kenya.",
  },
  {
    path: "/solutions",
    nav: "Solutions",
    title: "Industry Solutions | Sennexa Technologies",
    description:
      "Practical technology for professional firms, legal practices, hospitality, restaurants, SMEs, institutions, churches and events businesses.",
  },
  {
    path: "/work",
    nav: "Our Work",
    title: "Our Work — Selected Projects | Sennexa Technologies",
    description:
      "Explore Sennexa’s portfolio of website development, redesign, corporate documents and business materials.",
  },
  {
    path: "/about",
    nav: "About",
    title: "About Our Nairobi Technology Studio | Sennexa Technologies",
    description:
      "Meet Sennexa Technologies, a Nairobi-based, AGPO-certified technology company established in 2025.",
  },
  {
    path: "/growth-partners",
    nav: "Growth Partners",
    title: "Growth Partners Referral Programme | Sennexa Technologies",
    description:
      "Introduce a business to Sennexa and earn commission on eligible net service revenue after the client has paid in full.",
  },
  {
    path: "/contact",
    nav: "Contact",
    title: "Start a Project | Sennexa Technologies",
    description:
      "Build a project brief and contact Sennexa Technologies in Nairobi by email or WhatsApp.",
  },
  {
    path: "/privacy",
    nav: "Privacy",
    title: "Enquiry Privacy | Sennexa Technologies",
    description:
      "Learn how the Sennexa project and referral forms handle the information you enter.",
  },
] as const;

export const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

export function whatsappLink(message: string, number: string = business.whatsapp) {
  if (!/^\+?[1-9]\d{7,14}$/.test(number)) return null;
  return `https://wa.me/${number.replace(/^\+/, "")}?text=${encodeURIComponent(message)}`;
}

export function emailLink(subject: string, message: string) {
  return `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
