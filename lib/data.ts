// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to customize every piece of content on the site.
// Nothing else needs to change to make this portfolio yours.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Oktavia Isnania",
  role: "Product Designer",
  location: "Jakarta, Indonesia",
  availability: "Available for select work",
  email: "hello.oktaviaisnania@gmail.com",
  headline: "Products people love. Built to scale.🎨",
  subhead:
    "I'm a Product Designer who transforms complex problems into intuitive, scalable digital experiences through 0→1 products and design systems.",
  yearsExperience: 4,
  resumeUrl: "/CVOKTAVIA2026.pdf",
  portraitUrl:
    "/images/oktavia.jpeg",
};

export const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/oktaviaisnania" },
  { label: "Dribbble", href: "https://dribbble.com/octcooo" },
  { label: "Behance", href: "https://behance.net/oktaviaisnania" },
  { label: "Instagram", href: "https://instagram.com/oct.coo" },
];

export const aboutStats = [
  { label: "Years of experience", value: "4+" },
  { label: "Products shipped", value: "22" },
  { label: "Design systems built", value: "3" },
];

export const expertise = [
  {
    title: "Product Design",
    description: "End-to-end ownership from problem framing to polished, shippable interfaces.",
  },
  {
    title: "Design Systems",
    description: "Scalable component libraries and tokens that keep teams consistent as they grow.",
  },
  {
    title: "UX Research",
    description: "Qualitative and quantitative methods that turn assumptions into evidence.",
  },
  {
    title: "Prototyping",
    description: "High-fidelity, interactive prototypes that de-risk decisions before code is written.",
  },
  {
    title: "Interaction Design",
    description: "Motion and micro-interactions that make interfaces feel considered, not decorative.",
  },
  {
    title: "Frontend Collaboration",
    description: "Comfortable in React and Tailwind, so nothing gets lost in the handoff.",
  },
];

export type Project = {
  slug: string;
  name: string;
  role: string;
  timeline: string;
  cover: string;
  pdf: string;
  problem: string;
  solution: string;
  impact?: string;   
  tools: string[];
};

export const projects: Project[] = [
  {
    slug: "bebaskirim",
    name: "Bebas Kirim",
    role: "Product Designer",
    timeline: "2023 — 2025",
    cover:
      "/images/bekir.png",
    pdf: "/case-study/bekir.pdf",
    problem:
      "Managing sales across multiple marketplaces and offline stores is complex. Sellers often struggle to track orders, manage inventory, and fulfill orders efficiently, leading to errors, delays, and operational inefficiencies.",
    solution:
      "Bebas Kirim provides a centralized dashboard that unifies order management, inventory tracking, and fulfillment across all sales channels. With real-time visibility and automated updates, sellers can reduce manual work, minimize errors, and streamline operations.",
    //impact: "Completion rate rose from 61% to 89% within one quarter.",
    tools: ["Figma", "FigJam", "Jira", "Miro"],
  },
  {
    slug: "ssr",
    name: "SSR",
    role: "Product Designer",
    timeline: "2023 — 2024",
    cover:
      "/images/ssrmobile.png",
    pdf: "/case-study/ssr.pdf",
    problem:
      "Outlet visit planning and tracking are handled manually, resulting in reporting errors, limited visibility, and inefficient approval processes.",
    solution:
      "Implement a digital system to automate visit planning, approvals, and real-time tracking. This improves data accuracy, streamlines workflows, and provides better visibility into sales team performance.",
    //impact: "Cut new-feature design time by 35% and eliminated visual drift across products.",
    tools: ["Figma", "Miro", "Jira"],
  },
  {
    slug: "prijma",
    name: "Prijma",
    role: "Product Designer",
    timeline: "2024 — 2025",
    cover:
      "/images/prijmaweb.png",
    pdf: "/case-study/prijma.pdf",
    problem:
      "Client data is unstructured, making it difficult to access key information quickly and accurately. This reduces productivity and slows decision-making.",
    solution:
      "Design a structured client record system that centralizes client information, making it easier to store, manage, and retrieve data while improving efficiency and decision-making.",
   //impact: "Support tickets related to booking dropped by 52% post-launch.",
    tools: ["Figma", "Miro", "Jira"],
  },
];

export const processSteps = [
  {
    index: "01",
    title: "Discover",
    description: "Understand the problem space through research, stakeholder interviews, and data.",
  },
  {
    index: "02",
    title: "Define",
    description: "Frame the real problem worth solving and align the team around clear success criteria.",
  },
  {
    index: "03",
    title: "Design",
    description: "Explore directions widely, then converge on flows, interactions, and visual detail.",
  },
  {
    index: "04",
    title: "Validate",
    description: "Test with real users early and often, refining based on evidence, not opinion.",
  },
  {
    index: "05",
    title: "Deliver",
    description: "Hand off with precision — specs, prototypes, and close collaboration through build.",
  },
];

export const skills = {
  design: [
    "UX Design",
    "UI Design",
    "Design Systems",
    "Information Architecture",
    "User Research",
    "Wireframing",
    "Prototyping",
  ],
  tools: ["Figma", "FigJam", "Claude", "Miro", "Jira", "Notion", "HTML", "CSS", "Canva", "Lovable", "ChatGPT", "Google Workspace", "Cursor"],
};

export type ExperienceItem = {
  company: string;
  position: string;
  years: string;
  responsibilities: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Lign Digital Technology",
    position: "Product Designer",
    years: "2025 — Present",
    responsibilities: [
      "Contributed to the design of website pages, dashboards, and mobile applications to deliver cohesive user experiences.",
      "Built a complete design system from scratch to ensure consistency and scalability across products.",
      "Collaborated closely with the Head of Product to align design direction with business goals and product vision.",
      "Partnered with the tech team to refine design feasibility, and created ticket issues when development outputs didn’t align with design specifications.",
      "Researched and analyzed competitor products to gather insights and propose innovative design solutions.",
    ],
  },
  {
    company: "Waizly Technology",
    position: "Product Designer | Full-time",
    years: "2023 — 2025",
    responsibilities: [
      "Created impactful UI designs for four products; Bebas Kirim, Transport Management System (TMS), Sales Field, PDA Warehouse Management System(WMS), PRIJMA Dashboard, Customer Relationship Management(CRM), Social Media Integration Dashboard(SID), and Kurfa Dashboard",
      "Collaborated with cross-functional teams (Product and Quality Assurance) regarding the design and flow,reducing development time by 30% for future enhancements.",
      "Crafted an intuitive interface that streamlined client integration, boosting client activation conversions by 20%.",
      "Conducted usability testing on a mismatched design implemented by developers, identifying key areas for improvement.",
      "Provided user guides and documentation, ensuring on-time product rollouts.",
    ],
  },
  {
    company: "Prixa.ai",
    position: "Product Designer | Full-time",
    years: "2022 — 2023",
    responsibilities: [
      "Create user flows, wireframes and prototypes, then validate them through usability testing",
      "Build prototype, design testing, and UI component on the design system while maintaining pixel-perfect design implementation",
      "Working closely with product managers, engineers, and QAs in the ASO team",
    ],
  },
  {
    company: "Widya Analytic",
    position: "UI/UX Designer | Part-time",
    years: "2021 — 2022",
    responsibilities: [
      "Making live prototypes",
      "Designing and developing a website or application according to business objective and brand guideline",
      "Working on an internal project related to analytics from various social media",
      "Discussing with the product manager and clients to create an appropriate design",
      "Discuss and explain design option",
    ],
  },
  {
    company: "Telkom Indonesia",
    position: "Designer | Internship",
    years: "2021 — 2022",
    responsibilities: [
      "Learning about the sprint cycle and working on designs as a team.",
      "Engaging in discussions with the design team, including UX writers, UI/UX designers, and UX researchers.",
      "Collaborating with the product team before delivering to the development team during grooming.",
      "Participating in UAT activities to learn more about the UAT process.",
      "Joining knowledge-sharing sessions and taking turns as a moderator, editing posters for social media, creating certificates, reviewing YouTube analytics, and providing reports on the analytics results of the knowledge-sharing sessions.",
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Via is one of the fast-learned people I know. She has great skills in UI design and has several experiences in that field. In college, she is so active in the organization and being a growth-mindset/open-minded person. I believe her eagerness to learn will be an amazing asset to the team.",
    name: "Dimas Patriananda",
    title: "Product Designer at Talentics",
    avatar: "/images/dimas.png",
  },
  {
    quote:
      "Oktavia is one of the most detail-oriented designers I’ve seen. She doesn’t just create visually appealing designs—she ensures every interaction is seamless and user-friendly. With her engineering background and deep understanding of UI/UX, she would be a perfect fit for a tech startup looking to elevate its product experience.",
    name: "Emiryanza Ammartha Willanda",
    title: "Product Manager at Waizly",
    avatar: "/images/emir.png",
  },
  {
    quote:
      "Having a sharp eye for design and a structured approach to problem-solving, Oktavia excels in translating complex ideas into intuitive designs. Her experience in product design, especially in user-focused applications, makes her a great candidate for leading design strategies",
    name: "Satria Iswara",
    title: "Product Manager at Waizly",
    avatar: "/images/satria.png",
  },
  {
    quote:
      "Oktavia's curiosity and analytical mindset make her an excellent UX researcher. She doesn’t just design based on trends—she dives deep into user behavior, gathering insights to create truly effective solutions. Her ability to combine research and design thinking would be invaluable",
    name: "Elké Sabrina",
    title: "Project Leader at Waizly",
    avatar: "/images/elke.png",
  },
  {
    quote:
      "Oktavia is a fast learner who adapts quickly to new challenges. Her passion for creating smooth and engaging user experiences would be a huge asset to any SaaS company. She has a talent for making complex software feel simple and intuitive for users.",
    name: "Hamdani Rachman",
    title: "Section Head Product at Waizly",
    avatar: "/images/hamdani.png",
  },
  {
    quote:
      "Oktavia is not just a designer—she’s a true collaborator. She thrives in brainstorming sessions with Product Leaders, bringing fresh ideas and creative solutions to the table. Her ability to balance user needs with business goals makes her an invaluable asset in shaping impactful SaaS products.",
    name: "Rizal Sofyan",
    title: "Product Leader at Waizly",
    avatar: "/images/rizal.png",
  },
  {
    quote:
      "Working with Oktavia on new product features is always an exciting process. She brings thoughtful insights, challenges assumptions, and refines ideas into well-structured designs. Her approach makes every brainstorming session more productive and innovative.",
    name: "Ovie Rizkianti",
    title: "Section Head Product at Waizly",
    avatar: "/images/ovie.png",
  },
];
