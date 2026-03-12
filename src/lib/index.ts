export const ROUTE_PATHS = {
  HOME: '/',
  ABOUT: '/about',
  PROJECTS: '/projects',
  CONTACT: '/contact',
} as const;

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  category: 'web' | 'mobile' | 'design' | 'other';
}

export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'design';
  level: number;
  icon?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce platform built with React and Node.js featuring real-time inventory management, secure payment processing, and responsive design.',
    image: 'https://images.unsplash.com/photo-1759984782050-981de6a25d55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDU5NTF8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3RzfGVufDB8MHx8fDE3NzMzMTQ2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: 'https://example.com',
    codeUrl: 'https://github.com/mohammad/ecommerce',
    category: 'web',
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Collaborative task management application with real-time updates, drag-and-drop interface, and team collaboration features.',
    image: 'https://images.unsplash.com/photo-1760237877084-189a676623ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDU5NTF8MHwxfHNlYXJjaHwzfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3RzfGVufDB8MHx8fDE3NzMzMTQ2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['TypeScript', 'React', 'Firebase', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    codeUrl: 'https://github.com/mohammad/taskapp',
    category: 'web',
  },
  {
    id: '3',
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for social media management with data visualization, scheduling features, and multi-platform integration.',
    image: 'https://images.unsplash.com/photo-1692699203597-b5a4464f3f9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDU5NTF8MHwxfHNlYXJjaHw0fHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3RzfGVufDB8MHx8fDE3NzMzMTQ2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Vue.js', 'Express', 'PostgreSQL', 'Chart.js'],
    liveUrl: 'https://example.com',
    codeUrl: 'https://github.com/mohammad/dashboard',
    category: 'web',
  },
  {
    id: '4',
    title: 'Mobile Fitness Tracker',
    description: 'Cross-platform mobile app for fitness tracking with workout plans, progress monitoring, and health insights.',
    image: 'https://images.unsplash.com/photo-1763568258752-fe55f4ab7267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDU5NTF8MHwxfHNlYXJjaHw1fHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3RzfGVufDB8MHx8fDE3NzMzMTQ2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React Native', 'Redux', 'Firebase', 'HealthKit'],
    liveUrl: 'https://example.com',
    category: 'mobile',
  },
  {
    id: '5',
    title: 'Portfolio Website',
    description: 'Modern portfolio website with interactive animations, project showcases, and contact form integration.',
    image: 'https://images.unsplash.com/photo-1517309561013-16f6e4020305?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDU5NTF8MHwxfHNlYXJjaHw2fHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3RzfGVufDB8MHx8fDE3NzMzMTQ2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://example.com',
    codeUrl: 'https://github.com/mohammad/portfolio',
    category: 'web',
  },
  {
    id: '6',
    title: 'Weather Forecast App',
    description: 'Real-time weather application with location-based forecasts, interactive maps, and weather alerts.',
    image: 'https://images.unsplash.com/photo-1554306274-f23873d9a26c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDU5NTF8MHwxfHNlYXJjaHw3fHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3RzfGVufDB8MHx8fDE3NzMzMTQ2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['JavaScript', 'OpenWeather API', 'Leaflet', 'CSS3'],
    liveUrl: 'https://example.com',
    codeUrl: 'https://github.com/mohammad/weather',
    category: 'web',
  },
];

export const skills: Skill[] = [
  {
    id: '1',
    name: 'HTML',
    category: 'frontend',
    level: 95,
  },
  {
    id: '2',
    name: 'CSS',
    category: 'frontend',
    level: 90,
  },
  {
    id: '3',
    name: 'JavaScript',
    category: 'frontend',
    level: 92,
  },
  {
    id: '4',
    name: 'TypeScript',
    category: 'frontend',
    level: 85,
  },
  {
    id: '5',
    name: 'React',
    category: 'frontend',
    level: 88,
  },
  {
    id: '6',
    name: 'Vue.js',
    category: 'frontend',
    level: 80,
  },
  {
    id: '7',
    name: 'Node.js',
    category: 'backend',
    level: 82,
  },
  {
    id: '8',
    name: 'Express',
    category: 'backend',
    level: 78,
  },
  {
    id: '9',
    name: 'MongoDB',
    category: 'backend',
    level: 75,
  },
  {
    id: '10',
    name: 'PostgreSQL',
    category: 'backend',
    level: 72,
  },
  {
    id: '11',
    name: 'Git',
    category: 'tools',
    level: 90,
  },
  {
    id: '12',
    name: 'Figma',
    category: 'design',
    level: 85,
  },
  {
    id: '13',
    name: 'Tailwind CSS',
    category: 'frontend',
    level: 88,
  },
  {
    id: '14',
    name: 'Framer Motion',
    category: 'frontend',
    level: 80,
  },
];
