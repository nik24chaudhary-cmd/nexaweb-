import { Project, Testimonial, Service } from "./types";

export const WHATSAPP_NUMBER = "8630230067";
export const WHATSAPP_LINK = `https://wa.me/918630230067?text=Hi%20Nexa%20Web%20Studios!%20I'd%20like%20to%20develop%20a%20website%20with%20you.`;

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Aura Finance",
    subtitle: "3D DeFi Asset Visualizer",
    category: "Fintech & Web3",
    description: "An interactive, glassmorphic asset analysis dashboard. Features custom glowing analytical charts, instant real-time data streaming, and 3D depth-arranged workspace components.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    color: "from-cyan-500 to-blue-600",
    technologies: ["React 19", "Vite", "Tailwind CSS", "Recharts", "Motion"],
    metrics: { label: "Transaction Speedup", value: "x4.2" },
    stats: [
      { label: "Portfolio Value Tracked", value: "$4.2B+" },
      { label: "Client Retainership", value: "99.8%" },
      { label: "User Satisfaction", value: "4.9/5" }
    ],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: "2",
    title: "Nova Fashion",
    subtitle: "Web3D Virtual Fitting Runway",
    category: "Immersive E-Commerce",
    description: "An elegant, minimalist 3D apparel catalog. Employs responsive CSS 3D perspective layers, custom interactive color shader preview panels, and an ultra-fluid check out experience.",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
    color: "from-purple-500 to-pink-600",
    technologies: ["React", "CSS 3D Transforms", "Motion", "Tailwind CSS"],
    metrics: { label: "Conversion Lift", value: "+32.5%" },
    stats: [
      { label: "Active Retail Partners", value: "140+" },
      { label: "Average Session Time", value: "8.4m" },
      { label: "Mobile Cart Conversion", value: "48%" }
    ],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: "3",
    title: "Solaria Monitor",
    subtitle: "Microgrid IoT Real-Time Console",
    category: "CleanTech & IoT",
    description: "A highly sophisticated control grid for global renewable energy hardware. Processes thousands of live ticks per second with zero browser lag, styled with high-contrast tactical mono overlays.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    color: "from-emerald-400 to-teal-600",
    technologies: ["TypeScript", "SVG Engine", "Vite", "D3.js", "Tailwind v4"],
    metrics: { label: "Energy Optimization", value: "18.4%" },
    stats: [
      { label: "Grid Points Connected", value: "1.2M+" },
      { label: "Carbon Offset (Tons)", value: "450k" },
      { label: "Hardware Query Latency", value: "<12ms" }
    ],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: "4",
    title: "Spectra Workspace",
    subtitle: "Asynchronous Brainstorming Engine",
    category: "AI SaaS & Productivity",
    description: "Multiuser collaborative platform designed for AI-driven rapid wireframing. Integrates real-time cursor presence, beautiful persistent whiteboard spaces, and 3D contextual prompt drawers.",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop",
    color: "from-amber-400 to-rose-500",
    technologies: ["React 19", "WebSockets", "Vite", "Motion API", "CSS 3D"],
    metrics: { label: "Workspace Productivity", value: "+150%" },
    stats: [
      { label: "Active Enterprise Teams", value: "850+" },
      { label: "Board Render Pipeline", value: "120fps" },
      { label: "Collaborator Capacity", value: "200/room" }
    ],
    liveUrl: "#",
    githubUrl: "#"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Jenkins",
    role: "Chief Technology Officer",
    company: "Aura Finance",
    content: "Nexa Web Studios took our legacy trading interface and completely revolutionized the user experience. The 3D perspective interactions and flawless 120fps physics performance led to our most successful Series A fundraising round yet. Absolutely brilliant engineering!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    featured: true
  },
  {
    id: "2",
    name: "Kenji Akimura",
    role: "Managing Director",
    company: "Nova Retail Group",
    content: "Their extreme attention to detail is outstanding. They engineered an experimental 3D fashion catalogue that loads instantly under 0.8 seconds on 3G connections. They are undisputed industry masters of modern web animation and creative code.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    featured: false
  },
  {
    id: "3",
    name: "Elena Rostova",
    role: "VP of Product Product",
    company: "Solaria Energy Corp",
    content: "A premier creative studio. The high-performance SVG IoT solar grid visualizer they delivered is a state-of-the-art masterpiece. It smoothly maps over 85,000 live streaming data points. Nexa represents the absolute pinnacle of high-end frontend agency design.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    featured: true
  },
  {
    id: "4",
    name: "David Chen",
    role: "Lead Growth Architect",
    company: "Spectra SaaS",
    content: "Working with Nexa doubled our landing card sign-ups in 14 days. Their micro-animations aren't just decorative; they are strategically guided to drive user attention right to our conversion buttons. Best agency in the business, hands down.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    featured: false
  }
];

export const SERVICES: Service[] = [
  {
    id: "immersive",
    title: "Immersive Frontends",
    description: "Crafting blazing-fast, gorgeous web apps using next-gen React, Vite, and tailwind. Optimized for Google Core Web Vitals, delivering unmatched performance and responsive screen adaptations.",
    icon: "Sparkles",
    badge: "Most Popular",
    features: ["100% Lighthouse Performance Scores", "Responsive Fluid Typography System", "Zero-Latency Client Node Switching"],
    color: "from-cyan-500/20 to-blue-500/10 hover:border-cyan-400/50",
    rotationOffset: "rotate-y-6"
  },
  {
    id: "design-3d",
    title: "Bespoke 3D & Audio Experience",
    description: "Creating premium digital spaces that stand out. We leverage CSS 3D perspectives, ambient canvas particle generators, cursor-matched coordinate vectors, and beautiful sound transitions.",
    icon: "Box",
    badge: "Signature Craft",
    features: ["Mouse Coordinate Dynamic Tilt Engine", "Pure CSS 3D Card Matrices", "Custom Particle Simulation Stage"],
    color: "from-purple-500/20 to-pink-500/10 hover:border-purple-400/50",
    rotationOffset: "-rotate-y-6"
  },
  {
    id: "apis",
    title: "Robust Core Backends",
    description: "Formulating enterprise-ready cloud nodes, secure authentication matrices, serverless database handlers, and custom API gateways. Ready to scale to millions of concurrent sessions under heavy traffic.",
    icon: "Cpu",
    badge: "Scalable Nodes",
    features: ["Ultra-Secure Endpoint Proxies", "Real-Time WebSocket Streams", "Sub-millisecond Server Response Profiles"],
    color: "from-amber-500/20 to-rose-500/10 hover:border-amber-400/50",
    rotationOffset: "rotate-x-6"
  }
];
