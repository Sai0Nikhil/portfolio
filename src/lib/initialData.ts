import { PortfolioData } from "./types";

export const initialPortfolioData: PortfolioData = {
  title: "Sai Nikhil | Portfolio & Research",
  heading: "Hello, I’m Sai Nikhil.",
  introLines: [
    "Researcher and Software Engineer specializing in scalable web systems, data architectures, and user-centric applications.",
    "Passionate about building performant solutions, conducting applied research, and translating complex challenges into elegant implementations."
  ],
  avatarImage: "/Portfolio/easlo-laptop.svg",
  skills: [
    { id: "s1", name: "React / Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", link: "#" },
    { id: "s2", name: "MongoDB & Databases", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", link: "#" },
    { id: "s3", name: "TypeScript / JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", link: "#" },
    { id: "s4", name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", link: "#" },
    { id: "s5", name: "Distributed Systems & Cloud", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", link: "#" },
    { id: "s6", name: "System Architecture & Research", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", link: "#" }
  ],
  projects: [
    {
      id: "p1",
      title: "Real-time Document Sync Architecture",
      description: "Engineered a low-latency state synchronization pipeline with optimistic updates and distributed storage.",
      service: "Distributed Systems",
      link: "#"
    },
    {
      id: "p2",
      title: "Full-Stack Portfolio & Content Platform",
      description: "Designed a clean, responsive web application with embedded in-place CMS and direct MongoDB persistence.",
      service: "Full-Stack Development",
      link: "#"
    }
  ],
  research: [
    {
      id: "r1",
      title: "Optimizing Information Architecture in Scalable Web Systems",
      conferenceOrJournal: "International Journal of Human-Computer Interaction",
      year: "2024",
      description: "An empirical investigation into structured knowledge bases, workspace hierarchy, and relational databases for modern asynchronous knowledge workers.",
      tags: ["HCI", "Knowledge Systems", "Web Architecture"],
      link: "https://example.com/research-paper-1"
    },
    {
      id: "r2",
      title: "Scalable Data Modeling with MongoDB and Distributed Web Applications",
      conferenceOrJournal: "ACM Computing Surveys (CSUR)",
      year: "2023",
      description: "Examining low-latency document-store syncing, schema flexibility, and instant reactive state management across serverless frontend deployments.",
      tags: ["Distributed Systems", "MongoDB", "Serverless"],
      link: "https://example.com/research-paper-2"
    }
  ],
  services: [
    {
      name: "Technical Consultation",
      description: "In-depth architecture reviews, database modeling, and performance optimization.",
      pricing: "Custom engagement",
      features: [
        "Architecture review & optimization",
        "Database schema design",
        "Tech stack evaluation & roadmap"
      ]
    },
    {
      name: "Full-Stack Engineering",
      description: "End-to-end web application development with responsive modern UI and robust cloud backends.",
      pricing: "Project-based",
      features: [
        "Custom frontend & API development",
        "Database integration & deployment",
        "Performance & security audit"
      ]
    }
  ],
  contactText: "Interested in discussing research, project collaborations, or engineering opportunities? Feel free to reach out via the contact form or email.",
  contactLink: "https://tally.so/r/wargXn",
  contactButtonText: "Get in Touch",
  faqs: [
    {
      id: "faq1",
      question: "How is this portfolio updated?",
      steps: [
        { text: "Click on the floating pen circle at the bottom-left corner." },
        { text: "Enter your admin password to unlock the editor modal." },
        { text: "Make any edits to research, skills, projects, or text, or upload an image from your PC." },
        { text: "Click Save & Sync to Live to immediately persist updates to MongoDB." }
      ]
    },
    {
      id: "faq2",
      question: "What technology stack is used?",
      steps: [
        { text: "Frontend built with React 19, Next.js App Router, and Tailwind CSS." },
        { text: "Database powered by MongoDB Atlas with serverless connection pooling." },
        { text: "Optimized for lightning-fast zero-latency deployment on Vercel." }
      ]
    }
  ]
};
