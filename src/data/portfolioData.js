export const personalInfo = {
  name: "Saikumar Bammidi",
  firstName: "Saikumar",
  role: "Full-Stack & Frontend Developer",
  tagline: "I build fast, reliable web apps from front to back using React, TypeScript, Node.js, and FastAPI.",
  bio: `I'm a full-stack and frontend developer based in Hyderabad. I work mostly with React, React Native, and TypeScript on the frontend, and Node.js, Express, Python, and FastAPI on the backend. I care about clean UI, solid state management, proper auth flows, and databases that hold up in real use.`,
  email: "sai06.bammidi@gmail.com",
  location: "Hyderabad, India",
  resumeUrl: "/resume_sai.pdf",
  socials: {
    github: "https://github.com/saikumar0620",
    linkedin: "https://www.linkedin.com/in/saikumar-bammidi-85a850318/",
    email: "mailto:sai06.bammidi@gmail.com",
  },
};

export const skills = [
  {
    name: "React & React Native",
    level: 90,
    icon: "⚛️",
    category: "frontend",
    description: "React.js, React Native, Vite, TanStack Query, Redux, Zustand",
  },
  {
    name: "TypeScript & JavaScript",
    level: 88,
    icon: "⚡",
    category: "frontend",
    description: "TypeScript, ES6+, async workflows, client-side state",
  },
  {
    name: "HTML5 & Tailwind CSS",
    level: 90,
    icon: "🎨",
    category: "frontend",
    description: "Semantic markup, CSS3, Tailwind CSS, responsive UI",
  },
  {
    name: "Node.js & Express.js",
    level: 82,
    icon: "🟢",
    category: "backend",
    description: "REST APIs, Socket.IO, Prisma ORM, Brevo / Nodemailer",
  },
  {
    name: "Python & FastAPI",
    level: 80,
    icon: "🐍",
    category: "backend",
    description: "FastAPI, SQLAlchemy 2.0, Pydantic, Swagger UI",
  },
  {
    name: "PostgreSQL & Databases",
    level: 80,
    icon: "🗄️",
    category: "backend",
    description: "PostgreSQL (Neon), relational schema design, Appwrite",
  },
  {
    name: "Auth & Security",
    level: 84,
    icon: "🔐",
    category: "concepts",
    description: "JWT auth, refresh token rotation, HTTP-only cookies, bcrypt",
  },
  {
    name: "Git, GitHub & Tools",
    level: 82,
    icon: "🔀",
    category: "tools",
    description: "Git, GitHub, Postman, Chrome DevTools, Vercel, Uvicorn",
  },
  {
    name: "Performance & Architecture",
    level: 86,
    icon: "🏗️",
    category: "concepts",
    description: "Code splitting, clean architecture, mobile-first design",
  },
];

export const projects = [
  {
    id: 5,
    title: "CatalogFlow",
    description:
      "A product inventory dashboard built with React and a FastAPI + PostgreSQL backend. You can search, filter, sort, and update stock counts without race conditions, jump around with a Cmd/Ctrl + K command bar, and stay signed in safely with rotating JWT refresh tokens.",
    tech: ["React", "Vite", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "SQLAlchemy", "PostgreSQL"],
    highlights: [
      "RESTful FastAPI + SQLAlchemy API with header pagination (X-Total-Count) & atomic stock updates",
      "bcrypt + JWT refresh token rotation with automatic silent refresh on 401 responses",
      "Cmd/Ctrl + K command search bar, inline +/- stock controls & localStorage hydration",
    ],
    image: "/catalog-flow.png",
    liveUrl: "https://catalog-flow-syiu.vercel.app/",
    githubUrl: "https://github.com/saikumar0620/CatalogFlow",
    featured: true,
  },
  {
    id: 1,
    title: "Roomie Finder",
    description:
      "A room rental and flatmate finder built for people looking for shared housing. It includes compatibility matching, live Socket.IO chat, shared expense rooms with 1-tap UPI/QR settlements, email OTP verification, and interactive Leaflet maps.",
    tech: ["React.js", "Vite", "Tailwind CSS", "TanStack Query", "Zustand", "Node.js", "Express.js", "Socket.IO", "PostgreSQL", "Prisma ORM"],
    highlights: [
      "Real-time Socket.IO chat (typing indicators, unread counts) & 1-tap UPI/QR expense settlements",
      "Session-backed JWT auth (HTTP-only cookies + DB tracking) & 6-digit email OTP verification",
      "Route & vendor code splitting reduced main bundle from 649 kB to 146 kB",
    ],
    image: "/roomie-finder.png",
    liveUrl: "https://roomie-finder-pi.vercel.app/",
    githubUrl: "https://github.com/saikumar0620/roomie-finder",
    featured: true,
  },
  {
    id: 2,
    title: "Multi-step Form",
    description:
      "A multi-step form with a live progress bar, step-by-step validation, and clean transitions so longer forms feel quick and easy to finish.",
    tech: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Dynamic step progress indicator with smooth transitions and per-step validation",
    ],
    image: "/multi-step-progressBar.png",
    liveUrl: "https://multi-step-form-with-progress-indic-beta.vercel.app/",
    githubUrl:
      "https://github.com/saikumar0620/Multi-step-Form-with-Progress-Indicator",
    featured: false,
  },
  // {
  //   id: 3,
  //   title: "Digital Wishes App",
  //   description:
  //     "A beautiful, interactive web application designed to create and share digital wishes. Features smooth CSS animations and fluid, responsive transitions.",
  //   tech: ["HTML", "CSS", "JavaScript"],
  //   image: "/digital-wishes.png",
  //   liveUrl: "https://wishes-ashen.vercel.app",
  //   githubUrl: "https://github.com/saikumar0620/wishes",
  //   featured: false,
  // },
];

export const education = [
  {
    degree: "Bachelor of Technology",
    field: "Mechanical Engineering (CGPA: 7.0)",
    institution: "Aditya Institute of Technology and Management, Tekkali",
    year: "2021 - 2025",
    description:
      "Graduated in Mechanical Engineering while spending my free time learning web development and building full-stack projects with React, TypeScript, Node.js, and Python.",
  },
];

export const experience = [
  {
    role: "Quality Inspection Intern",
    type: "Bharat Heavy Electricals Limited (BHEL) — Visakhapatnam, India",
    period: "June 2024 - July 2024",
    description:
      "Worked on quality inspection and compliance checks across heavy manufacturing workflows at BHEL, documenting defects and helping track down what caused production delays.",
    highlights: [
      "Documented inspection findings across heavy engineering plant operations",
      "Analyzed root causes behind production bottlenecks and safety gaps",
    ],
  },
  {
    role: "Full-Stack & Frontend Developer",
    type: "Projects & Independent Engineering",
    period: "2024 - Present",
    description:
      "Building and deploying full-stack web apps using React, TypeScript, Node.js, Express, FastAPI, and PostgreSQL.",
    highlights: [
      "Shipped full-stack apps with JWT auth, real-time Socket.IO, and relational databases",
      "Cut frontend bundle sizes with code splitting and mobile-first layouts",
    ],
  },
];

export const certifications = [
  {
    title: "MERN + DSA Full Stack Web Development",
    issuer: "Student Tribe (DPIIT Recognized)",
    credentialId: "",
    verifyUrl: "",
  },
  {
    title: "Web Development Certification",
    issuer: "SkillUp Rise",
    credentialId: "SKU-1762180557734-ESADE",
    verifyUrl: "",
  },
  {
    title: "Programming in Python",
    issuer: "SkillUp Rise",
    credentialId: "SKU-1761582156449-L39HI",
    verifyUrl: "",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
