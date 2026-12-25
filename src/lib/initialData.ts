import { PortfolioData } from "./types";

export const initialPortfolioData: PortfolioData = {
  title: "Sai Nikhil Vukka",
  heading: "Undergraduate Researcher in Speech Technology, Machine Learning and Data Science",
  introLines: [
    "I am a dual-degree undergraduate pursuing a B.S. in Data Science and Applications at the Indian Institute of Technology Madras and a B.Tech in Computer Science and Engineering (Honors through Research) at KL University, where I hold a GPA of 9.61. My research applies machine learning to real clinical and assistive problems, especially in speech and voice.",
    "At the Speech Research Group, KL University, I work on dysarthric voice classification and on a smartphone-based system for speech-based stroke severity classification and clinical referral, for which an invention disclosure has been submitted to ICMR’s Patent Mitra. I also pursue research on string matching algorithms, spectral graph theory, and the data-driven analysis of regulation, and I have one published research output on Zenodo and a second paper in preparation."
  ],
  researchInterests:
    "Speech-based clinical AI (dysarthric voice classification, stroke severity assessment); text-to-speech, automatic speech recognition and assistive communication technologies; biosignal-driven communication (EMG) and voice synthesis; string matching, cosine similarity and spectral graph theory; regulatory and policy data analysis.",
  email: "25f2005507@ds.study.iitm.ac.in",
  phone: "+91 9381480420",
  linkedinUrl: "https://www.linkedin.com/in/sai-nikhil-vukka-iitm",
  githubUrl: "https://github.com/Sai0Nikhil",
  cvUrl: "/Sai_Nikhil_Vukka_Academic_CV.pdf",
  avatarImage: "/Portfolio/easlo-laptop.svg",
  education: [
    {
      id: "edu1",
      period: "2025 – 2029",
      degree: "Bachelor of Science in Data Science and Applications",
      institution: "Indian Institute of Technology Madras, Chennai, India",
      highlights: [
        "Completed the Foundation level of the IIT Madras BS degree programme.",
        "Selected as Best Position Paper Writer at IIT Madras Diplomacia; rewarded by PANIIT for academic performance."
      ]
    },
    {
      id: "edu2",
      period: "2025 – 2029",
      degree: "B.Tech in Computer Science and Engineering (Honors through Research)",
      institution: "KL University, Vijayawada, India",
      gpa: "GPA: 9.61",
      highlights: [
        "Honors track with a research component; research carried out in the Speech Research Group and with faculty on string matching algorithms."
      ]
    }
  ],
  experience: [
    {
      id: "exp1",
      period: "May 2026 – Present",
      role: "Research Intern, Speech Research Group",
      organization: "KL University, Vijayawada, India",
      highlights: [
        "Developed “An AI-Enabled Smartphone Application for Speech-Based Stroke Severity Classification and Clinical Referral” and submitted an invention disclosure to ICMR’s Medical Innovations – Patent Mitra (see Patents).",
        "Working on dysarthric speech (voice) classification, including a speech screening and research data platform developed in collaboration with the clinical guidance framework of AIIMS Mangalagiri.",
        "Benchmarking multilingual and Indic ASR foundation models on Telugu and pediatric speech for developmental screening.",
        "Assisted in research documentation and version updates."
      ]
    },
    {
      id: "exp2",
      period: "Present",
      role: "Research Collaborator, String Matching Algorithms",
      organization: "KL University, with Prof. Suryakant V. Ganga Shetty",
      highlights: [
        "Researching string matching algorithms and relating them to speech and core speech technology.",
        "Working on a paper at the intersection of algorithms and cosine similarity."
      ]
    },
    {
      id: "exp3",
      period: "Feb 2026 – Present",
      role: "Research Assistant",
      organization: "Interdisciplinary Systems Research Lab (iSRL), Remote",
      highlights: [
        "Contributing to the IFID (Ingredient Function Identity Database) project, which builds a dietary classification system for Indian food ingredients under the Essence-Morphology-Function (EMF) framework.",
        "Designed and revised taxonomy documentation aligned with FSSAI regulations, including enforcement provisions and real-world case studies.",
        "Authored a comparative regulatory analysis published on Zenodo as part of the lab’s research output."
      ]
    },
    {
      id: "exp4",
      period: "Oct 2025 – Present",
      role: "Research Coordinator",
      organization: "RaSoR – Ramanujan Society of Research, Remote",
      highlights: [
        "Participate in algorithmic and mathematical research discussions at IIT Madras, including spectral graph theory analysis correlating graph energy with structural properties such as path length and Hamiltonicity.",
        "Prepare structured technical reports and research summaries on multidisciplinary research topics.",
        "Take part in research events such as Paradox at IIT Madras."
      ]
    }
  ],
  research: [
    {
      id: "r1",
      title: "[1] S. N. Vukka. Regulatory Delta of Food Labelling Laws in India.",
      conferenceOrJournal: "Interdisciplinary Systems Research Lab (iSRL). Zenodo. DOI: 10.5281/zenodo.18719394",
      year: "2026",
      description:
        "Comparative analysis of the FSSAI 2011 and 2020 food labelling regulations, focusing on allergen declarations, regulatory changes, and digital ingredient identity systems.",
      tags: ["FSSAI", "Regulatory Analysis", "IFID", "Zenodo"],
      link: "https://doi.org/10.5281/zenodo.18719394"
    },
    {
      id: "r2",
      title: "[2] S. N. Vukka and D. Bej. AI-Assisted Urban Animal Rescue: A Coordination Framework.",
      conferenceOrJournal: "KL University",
      year: "In preparation",
      description:
        "Research paper on AI-assisted coordination systems for urban animal rescue. My contributions include citation auditing, abstract drafting, and graphical abstract design.",
      tags: ["AI Coordination", "In Preparation", "KL University"],
      link: "#"
    }
  ],
  patents: [
    {
      id: "pat1",
      date: "Nov 2026",
      title: "An AI-Enabled Smartphone Application for Speech-Based Stroke Severity Classification and Clinical Referral",
      details:
        "Invention disclosure submitted to Medical Innovations – Patent Mitra (ICMR). Reference no. PM-PF-EM-2026-Nov-608. Status: under review. Speech Research Group, KL University."
    }
  ],
  projects: [
    {
      id: "p1",
      period: "2026 – Present",
      role: "Developer, Speech Research Group, KL University",
      title: "Dysarthria Speech Screening & Research Data Platform",
      description:
        "Platform for screening and collecting research data on dysarthric speech, developed in collaboration with the clinical guidance framework of AIIMS Mangalagiri.",
      service: "Clinical Speech AI",
      link: "#"
    },
    {
      id: "p2",
      period: "2025 – Present",
      role: "Founder, Startup Initiative",
      title: "Nurve2Voice – IoT-Based Solution for Mute Individuals",
      description:
        "Wearable, IoT-based communication device paired with synthesized voice. Uses TTS models and assistive technologies, exploring EMG-based communication systems and AI-driven voice synthesis end to end from literature review to concept design.",
      service: "Assistive Tech & IoT",
      link: "#"
    },
    {
      id: "p3",
      period: "2025 – Present",
      role: "Developer, Personal Project",
      title: "Attendance Tracking Application using Face Recognition",
      description:
        "AI-based attendance system capturing and recognizing student faces using eigenvalues and eigenvectors (eigenface approach), with Render backend deployment and PostgreSQL data management.",
      service: "Computer Vision",
      link: "#"
    }
  ],
  leadership: [
    {
      id: "lead1",
      period: "Nov 2025 – Present",
      role: "Associate Director – Research & Discovery",
      organization: "KL-VEDA, KL University, Vijayawada",
      highlights: [
        "Lead student research initiatives and mentor collaborative research teams across technical domains.",
        "Coordinate technical activities, innovation discussions, and organizational research events.",
        "Encourage peers to take up research and guide teams on structuring research ideas."
      ]
    },
    {
      id: "lead2",
      period: "Member",
      role: "Google Developer Groups (GDG)",
      organization: "KL University",
      highlights: [
        "Take part in developer community activities, workshops, and peer learning."
      ]
    }
  ],
  skills: [
    {
      id: "s1",
      category: "Programming",
      name: "Python, Java, JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      link: "#"
    },
    {
      id: "s2",
      category: "Web and databases",
      name: "HTML, CSS, React (fundamentals), PostgreSQL, MongoDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      link: "#"
    },
    {
      id: "s3",
      category: "Tools and platforms",
      name: "AWS, Git, Postman, LaTeX, Quarto, MS Office, university high-performance computing (HPC)",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      link: "#"
    },
    {
      id: "s4",
      category: "Research areas",
      name: "Machine Learning, Deep Learning, LLMs, Natural Language Processing, Speech/TTS/ASR, Assistive Technology, regulatory data analysis",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
      link: "#"
    }
  ],
  certifications: [
    "Foundation Level, IIT Madras BS Degree",
    "Commonwealth Bank – Introduction to Data Science (Job Simulation)",
    "NPTEL Elite Certification – Data Structures and Algorithms Design"
  ],
  honors: [
    "Selected as Best Position Paper Writer, IIT Madras Diplomacia",
    "Rewarded by PANIIT for academic performance",
    "CEFR B2 English Proficiency, Cambridge University Press & Assessment Linguaskill (speaking, listening, reading and writing)"
  ],
  languages: [
    "Telugu (native)",
    "English (CEFR B2)",
    "German (A1)"
  ],
  services: [],
  contactText:
    "Open to research collaborations, speech & clinical AI discussions, and academic or engineering opportunities. References are available on request.",
  contactLink: "mailto:25f2005507@ds.study.iitm.ac.in",
  contactButtonText: "25f2005507@ds.study.iitm.ac.in",
  faqs: []
};
