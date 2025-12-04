import { Project, TeamMember } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Urban Rhythm',
    category: 'Documentary',
    image: 'https://picsum.photos/seed/urban/800/600',
    description: 'Capturing the unseen pulse of the city through its people.',
  },
  {
    id: '2',
    title: 'The Craftsman',
    category: 'Brand Story',
    image: 'https://picsum.photos/seed/craft/800/600',
    description: 'A deep dive into the art of furniture making.',
  },
  {
    id: '3',
    title: 'Neon Nights',
    category: 'Music Video',
    image: 'https://picsum.photos/seed/neon/800/600',
    description: 'Visualizing soundscapes with experimental lighting.',
  },
];

export const TEAM: TeamMember[] = [
  {
    id: 'milo',
    name: 'MILO HART',
    role: 'FURNITURE DESIGNER', // Matches the prompt image context
    quote: "Exploring form through imperfection and flow - crafting pieces that find their natural rhythm in everyday life.",
    image: 'https://picsum.photos/seed/milo/400/500',
    tags: ['INSTAGRAM', 'EMAIL']
  },
  {
    id: 'tyler',
    name: 'TYLER GRANT',
    role: 'DIRECTOR',
    quote: "This is not just a show. It's an experience that takes you behind the lens, inside the story, and into the soul of filmmaking.",
    image: 'https://picsum.photos/seed/tyler/400/500',
    tags: ['IMDB', 'CONTACT']
  }
];

export const NAV_LINKS = [
  { name: 'WORK', href: '#work' },
  { name: 'CULTURE', href: '#team' },
  { name: 'AI LAB', href: '#ai-lab' },
  { name: 'CONTACT', href: '#contact' },
];