// ──────────────────────────────────────────────
//  Your portfolio data — edit anything here.
// ──────────────────────────────────────────────

export const profile = {
  name: "Noorain Warsi",
  title: "Backend Developer",

  tagline:
    "I don't just write code — I think about why the code needs to exist. Backend engineer who cares more about solving the right problem than shipping the fastest hack.",

  about: [
    "I'm a Computer Science undergrad at RGPV who fell into backend development not because someone told me to, but because I genuinely wanted to understand how systems work beneath the surface — the databases, the APIs, the architecture decisions that make or break a product.",
    "I've interned at places like IMC Indore, TruckHai, and Viswam.AI — building invoice approval workflows, debugging microservices, and even shipping an AI-powered cultural assistant. Each one taught me something textbooks never could.",
    "What sets me apart? I think like a product person. I'd rather spend an hour understanding the business problem than jump straight into implementation. I believe resilience, curiosity, and knowing when not to over-engineer are the real skills.",
  ],

  stats: {
    problems: "400+",
    internships: "3",
    coffees: "∞",
  },

  contactMessage:
    "I'm actively looking for backend engineering roles and internships. If you're building something interesting — or just want to talk tech, product thinking, or system design — I'd love to hear from you.",

  resumeLink: "#", // replace with your actual resume link
};

export const socials = {
  github: "https://github.com/Noorujoye",
  linkedin: "https://linkedin.com/in/noorainwarsi",
  twitter: "https://x.com/TechieBruh",
  leetcode: "https://leetcode.com/Noorain_Warsi",
  email: "joyenooru@gmail.com",
};

export const experience = [
  {
    role: "Java Backend Developer Intern",
    company: "Indore Municipal Corporation (IMC)",
    location: "Indore, India",
    period: "Dec 2025 – Feb 2026",
    type: "On-site",
    points: [
      "Built a 3-stage invoice approval workflow (Creator → Verifier → Approver) with strict server-side state transition validation.",
      "Implemented JWT authentication with Spring Security — access tokens, refresh tokens, BCrypt hashing.",
      "Designed REST APIs for vendor registration with multipart file uploads and GST calculation logic.",
      "Configured PostgreSQL on Microsoft Azure and integrated it with the Spring Boot backend.",
    ],
  },
  {
    role: "Backend Developer Intern",
    company: "TruckHai",
    location: "Remote",
    period: "Jan 2026 – Feb 2026",
    type: "Remote",
    points: [
      "Debugged REST API integration issues in a microservices environment using Postman.",
      "Collaborated in an Agile/Scrum team to improve backend error-handling and response consistency.",
      "Gained exposure to Golang-based microservices while strengthening core backend fundamentals.",
    ],
  },
  {
    role: "AI Intern",
    company: "Viswam.AI",
    location: "Hyderabad, India",
    period: "Jun 2025 – Jul 2025",
    type: "On-site",
    points: [
      "Developed an AI-powered cultural assistant using Python and Google's Gemini API.",
      "Implemented prompt engineering techniques and PDF-based document understanding.",
      "Worked with multi-modal AI inputs and dataset preparation pipelines.",
    ],
  },
];

export const skills = [
  {
    icon: "⚙️",
    title: "Backend",
    items: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "Hibernate / JPA",
      "JWT Auth",
      "Maven",
    ],
  },
  {
    icon: "🗄️",
    title: "Databases & Cloud",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQL",
      "Microsoft Azure",
      "OCI",
    ],
  },
  {
    icon: "🎨",
    title: "Frontend",
    items: [
      "React",
      "JavaScript",
      "HTML / CSS",
      "Tailwind CSS",
    ],
  },
  {
    icon: "🛠️",
    title: "Tools & Concepts",
    items: [
      "Git & GitHub",
      "Postman",
      "IntelliJ IDEA",
      "Design Patterns",
      "OOP",
      "DSA",
      "DBMS",
      "OS",
    ],
  },
];

export const projects = [
  {
    title: "IMC Vendor & Invoice System",
    description:
      "Full-stack vendor management platform with a 3-stage invoice approval workflow, role-based access control, JWT auth, and Azure-hosted PostgreSQL. Built as a live production system for a government body.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "React", "JWT", "Azure"],
    github: null,
    live: null,
    highlight: true,
  },
  {
    title: "Modular AI Chat Agent",
    description:
      "Backend service using the Strategy Pattern to swap between LLM providers without touching business logic. Built with Spring RestClient and a Markdown rendering pipeline on the frontend.",
    tech: ["Spring Boot 3", "RestClient", "Strategy Pattern", "React"],
    github: null,
    live: null,
    highlight: false,
  },
  {
    title: "CareerX-AI — Personal Career Coach",
    description:
      "AI-powered career guidance platform that generates personalized recommendations based on user input. Integrated Gemini API with custom backend APIs for auth and career assessment.",
    tech: ["Java", "Spring Boot", "Gemini API", "MySQL"],
    github: null,
    live: null,
    highlight: false,
  },
  {
    title: "Bharat-Vaani — Hindi Cultural AI",
    description:
      "AI assistant that answers cultural queries in Hindi and English. Uses PDF document understanding via Gemini API with engineered prompts for high-quality responses.",
    tech: ["Python", "Gemini API", "Prompt Engineering", "PyPDF2"],
    github: null,
    live: null,
    highlight: false,
  },
  {
    title: "Smart HR Consultancy Website",
    role: "Client Work · Freelance Full-Stack Delivery",
    description:
      "Designed, built, and delivered the production website for Smart HR Consultancy FZE LLC — covering company overview, HR consultancy services, and client enquiry flows.",
    tech: ["Client Work", "React", "Responsive UI", "Production"],
    github: null,
    live: "https://smartthrc.com",
    highlight: true,
  },
];

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Developer Professional",
    url: "/certificates/oci-2025-certified-developer-professional.pdf",
  },
  { title: "Java Programming & Data Structures — GeeksforGeeks" },
];

export const achievements = [
  "400+ problems solved on LeetCode & GeeksforGeeks",
  "Smart India Hackathon (SIH) 2025 Participant",
  "Google Solution Challenge Participant",
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  college: "Chameli Devi Institute of Professional Studies, Indore",
  university: "RGPV University, Bhopal",
  period: "2023 – 2027",
  cgpa: "7.7 / 10",
};
