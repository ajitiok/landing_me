import type {
  Experience,
  NavItem,
  Project,
  SkillGroup,
  SocialLink,
} from "@/types";

export const siteConfig = {
  name: "Aji Tio Kuswandhito",
  shortName: "AJI",
  title: "Aji Tio Kuswandhito | Senior Frontend Developer",
  description:
    "Fullstack Developer specializing in React, React Native, and Next.js. Building scalable web and mobile applications with modern JavaScript technologies.",
  url: "https://ajitio.dev",
  locale: "en_US",
  location: "Yogyakarta, Indonesia",
  email: "ajitiokuswandhito@gmail.com",
  phone: "+6287852381150",
  phoneDisplay: "+62 878-5238-1150",
  keywords: [
    "Senior Frontend Developer",
    "Fullstack Developer",
    "React Native Developer",
    "Next.js",
    "TypeScript",
    "Yogyakarta",
    "Aji Tio Kuswandhito",
  ],
} as const;

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  greeting: "Hi, I'm",
  name: "Aji Tio Kuswandhito",
  roles: [
    "Senior Frontend Developer",
    "React Native Developer",
    "Full Stack JavaScript Developer",
  ],
  subtitle:
    "I build scalable web and mobile applications with modern JavaScript technologies.",
} as const;

export const aboutContent = {
  intro:
    "I'm a fullstack developer with 5+ years of experience building enterprise software across logistics systems, media intelligence platforms, dashboards, customer portals, and mobile applications. I care about clear interfaces, reliable architecture, and shipping products that scale.",
  years: "5+",
  focus: "Fullstack Developer",
  technologies: [
    "React Native",
    "Next.js",
    "React",
    "TypeScript",
    "Expo",
    "Node.js",
    "NestJS",
    "Laravel",
    "Vue.js",
    "Three.js",
    "Konva.js",
    "Tailwind CSS",
  ],
} as const;

export const experiences: Experience[] = [
  {
    company: "PT Pelindo (Persero)",
    role: "Senior Frontend Developer",
    period: "Dec 2024 — Present",
    location: "Indonesia",
    highlights: [
      "Developed Vehicle Mounted Terminal (VMT), a real-time operational app on equipment vehicles using React Native and Expo.",
      "Built Yard Management System (YMS) interfaces with interactive 2D/3D visualizations using Konva.js and Three.js, and briefly led the frontend team for one month.",
      "Delivered Customer Portal for YMS with Next.js and Radix UI, focused on modular architecture and reusable components.",
      "Designed and implemented Billing Portal on Creatio, including workflows, validation, and integration with operational modules.",
      "Contributed to YMS Mobile with Flutter and collaborated with backend engineers on REST APIs for mission-critical port logistics.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "Next.js",
      "Flutter",
      "Konva.js",
      "Three.js",
      "Tailwind CSS",
      "Radix UI",
    ],
  },
  {
    company: "PT Sonar Analitika Indonesia",
    role: "Frontend Developer / Full Stack Developer",
    period: "Feb 2021 — Dec 2024",
    location: "Indonesia",
    highlights: [
      "Developed and maintained Sonar Platform Dashboard (v3 & v4), aggregating social, digital, print, and marketplace data into real-time insights for enterprise clients.",
      "Built Client Applications Dashboard (v4) for user/account management, report generation, timezone/region config, and customizable widgets.",
      "Created Bot Monitoring Dashboard to track bot health across channels with real-time operational visibility.",
      "Designed responsive email templates with React Email and Tailwind CSS, and built Email Service on NestJS with MJML templating.",
      "Contributed to Sonar Influence for influencer discovery, campaign management, and ROI reporting.",
    ],
    technologies: [
      "Next.js",
      "React",
      "Vue.js",
      "TypeScript",
      "NestJS",
      "Laravel",
      "React Email",
      "MJML",
      "D3.js",
      "Highcharts",
    ],
  },
  {
    company: "Freelance",
    role: "Frontend Developer",
    period: "Contract / Freelance",
    location: "Indonesia",
    highlights: [
      "Built Vusha Islami Web with Next.js, focusing on responsive layout, performance, and reusable UI components.",
      "Developed PPID UI mobile interface with React Native and Expo for consistent cross-device UX.",
      "Shipped Hai Wanita mobile app (1001 Startup Program) connecting women with certified midwives for consultation and health support.",
    ],
    technologies: ["Next.js", "React Native", "Expo", "Tailwind CSS"],
  },
];

export const projects: Project[] = [
  {
    slug: "vehicle-mounted-terminal",
    name: "Vehicle Mounted Terminal",
    description:
      "Real-time operational application installed on equipment vehicles to help operators manage container movement tasks in the field.",
    role: "Senior Frontend Developer",
    technologies: ["React Native", "Expo", "TypeScript"],
    outcomes: [
      "Enabled seamless task execution and real-time job updates from field vehicles.",
      "Built mobile interfaces optimized for rugged, operational environments.",
      "Integrated with backend APIs for mission-critical logistics workflows.",
    ],
  },
  {
    slug: "yard-management-system",
    name: "Yard Management System",
    description:
      "Enterprise yard operations platform for monitoring container positions, yard capacity, and operational activities in real time.",
    role: "Senior Frontend Developer",
    technologies: ["Next.js", "Konva.js", "Three.js", "Tailwind CSS"],
    outcomes: [
      "Interactive 2D and 3D visualizations for locating containers and tracking status.",
      "Briefly led the frontend team for one month while shipping yard visualization features.",
      "Modular UI architecture shared across related logistics products.",
    ],
  },
  {
    slug: "sonar-dashboard",
    name: "Sonar Dashboard",
    description:
      "Media intelligence platform aggregating social, digital, print, and marketplace sources into real-time insights and automated reports.",
    role: "Frontend / Full Stack Developer",
    technologies: ["Next.js", "React", "TypeScript", "D3.js", "Highcharts"],
    outcomes: [
      "Delivered dashboards used by enterprise clients for multi-channel monitoring.",
      "Built configurable widgets, reporting, and operational admin tools in v4.",
      "Supported data-intensive visualization with scalable UI components.",
    ],
  },
  {
    slug: "bot-monitoring-dashboard",
    name: "Bot Monitoring Dashboard",
    description:
      "Operational monitoring console for tracking bot health and status across multiple social media channels and platforms.",
    role: "Full Stack Developer",
    technologies: ["Next.js", "NestJS", "TypeScript", "Socket.io"],
    outcomes: [
      "Real-time visibility into bot status: available, error, and unavailable.",
      "Integrated backend APIs for continuous operational monitoring.",
      "Improved incident awareness for multi-channel bot operations.",
    ],
  },
  {
    slug: "customer-portal",
    name: "Customer Portal",
    description:
      "Customer-facing portal for YMS focused on modular architecture, reusable components, and scalable user experience.",
    role: "Senior Frontend Developer",
    technologies: ["Next.js", "Radix UI", "Tailwind CSS"],
    outcomes: [
      "Consistent, modular UI architecture across portal surfaces.",
      "Optimized rendering performance for enterprise usage.",
      "Reusable component patterns for long-term maintainability.",
    ],
  },
  {
    slug: "email-service",
    name: "Email Service",
    description:
      "Transactional email system with reusable templates for marketing and automated client communications.",
    role: "Full Stack Developer",
    technologies: ["NestJS", "React Email", "MJML", "Tailwind CSS"],
    outcomes: [
      "Cross-client compatible email templates with reusable components.",
      "Automated delivery workflows with scalable NestJS architecture.",
      "Improved maintainability of marketing and transactional email systems.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: [
      "JavaScript",
      "TypeScript",
      "PHP",
      "Python",
      "Dart",
      "Golang",
      "Rust",
    ],
  },
  {
    category: "Frontend",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "Vue.js",
      "Expo",
      "Astro",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    skills: ["Node.js", "NestJS", "Express.js", "Laravel", "Django"],
  },
  {
    category: "Database",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Sequelize"],
  },
  {
    category: "Visualization",
    skills: ["Three.js", "Konva.js", "D3.js", "Highcharts"],
  },
  {
    category: "Email & Tools",
    skills: ["React Email", "MJML", "REST APIs", "SEO", "Agile / Scrum"],
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ajitiok/",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/ajitiok",
    external: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
