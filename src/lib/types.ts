export interface SkillItem {
  id: string;
  name: string;
  category?: string;
  icon?: string;
  link?: string;
}

export interface ProjectItem {
  id: string;
  period?: string;
  role?: string;
  title: string;
  description: string;
  service: string;
  link?: string;
  image?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  conferenceOrJournal: string;
  year: string;
  description: string;
  link?: string;
  tags?: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  gpa?: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  highlights: string[];
}

export interface PatentItem {
  id: string;
  date: string;
  title: string;
  details: string;
}

export interface LeadershipItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  highlights: string[];
}

export interface ServiceFeature {
  title: string;
  items: string[];
}

export interface ServicePlan {
  name: string;
  description: string;
  pricing: string;
  features: string[];
}

export interface FaqStep {
  text: string;
  image?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  steps: FaqStep[];
}

export interface PortfolioData {
  _id?: string;
  title: string;
  heading: string;
  introLines: string[];
  researchInterests?: string;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  cvUrl?: string;
  avatarImage: string;
  education?: EducationItem[];
  experience?: ExperienceItem[];
  research: ResearchItem[];
  patents?: PatentItem[];
  projects: ProjectItem[];
  leadership?: LeadershipItem[];
  skills: SkillItem[];
  certifications?: string[];
  honors?: string[];
  languages?: string[];
  services: ServicePlan[];
  contactText: string;
  contactLink: string;
  contactButtonText: string;
  faqs: FaqItem[];
  updatedAt?: string;
}
