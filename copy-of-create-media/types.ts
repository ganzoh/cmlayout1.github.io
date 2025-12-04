export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  tags: string[];
}

export enum Section {
  HERO = 'hero',
  WORK = 'work',
  TEAM = 'team',
  AI_LAB = 'ai-lab',
  CONTACT = 'contact',
}