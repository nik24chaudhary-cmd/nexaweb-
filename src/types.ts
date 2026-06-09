export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  color: string;
  technologies: string[];
  metrics: { label: string; value: string };
  liveUrl?: string;
  githubUrl?: string;
  stats?: { label: string; value: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  badge?: string;
  features: string[];
  color: string;
  rotationOffset: string; // CSS custom rotation for 3D layout
}
