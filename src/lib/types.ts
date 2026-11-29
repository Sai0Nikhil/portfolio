export interface SkillItem {
  id: string;
  name: string;
  icon?: string;
  link?: string;
}

export interface ProjectItem {
  id: string;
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
  avatarImage: string;
  skills: SkillItem[];
  projects: ProjectItem[];
  research: ResearchItem[];
  services: ServicePlan[];
  contactText: string;
  contactLink: string;
  contactButtonText: string;
  faqs: FaqItem[];
  updatedAt?: string;
}
