import {
  FaReact, FaNodeJs, FaGitAlt, FaGithub, FaHtml5, FaCss3Alt,
  FaCode, FaLayerGroup, FaCloud, FaDatabase,
} from 'react-icons/fa';
import {
  SiJavascript, SiTailwindcss, SiFirebase, SiExpress,
  SiSocketdotio, SiMysql,
} from 'react-icons/si';
import {
  MdDesignServices, MdApi, MdStorage,
} from 'react-icons/md';
import { HiSparkles } from 'react-icons/hi';
import { TbBrandSocketIo } from 'react-icons/tb';

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  { name: 'React', icon: FaReact, color: '#61DAFB', category: 'Frontend', level: 88 },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', category: 'Frontend', level: 85 },
  { name: 'HTML5', icon: FaHtml5, color: '#E34F26', category: 'Frontend', level: 95 },
  { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', category: 'Frontend', level: 90 },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', category: 'Frontend', level: 92 },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28', category: 'Backend', level: 82 },
  { name: 'Node.js', icon: FaNodeJs, color: '#339933', category: 'Backend', level: 78 },
  { name: 'Express.js', icon: SiExpress, color: '#FFFFFF', category: 'Backend', level: 75 },
  { name: 'Socket.io', icon: SiSocketdotio, color: '#FFFFFF', category: 'Backend', level: 72 },
  { name: 'SQL', icon: SiMysql, color: '#4479A1', category: 'Database', level: 70 },
  { name: 'Git', icon: FaGitAlt, color: '#F05032', category: 'Tools', level: 88 },
  { name: 'GitHub', icon: FaGithub, color: '#FFFFFF', category: 'Tools', level: 90 },
  { name: 'REST APIs', icon: MdApi, color: '#6366F1', category: 'Backend', level: 83 },
  { name: 'UI/UX Design', icon: MdDesignServices, color: '#EC4899', category: 'Design', level: 80 },
];

export const marqueeSkills = [
  { name: 'React', icon: FaReact, color: '#61DAFB' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Express', icon: SiExpress, color: '#FFFFFF' },
  { name: 'Socket.io', icon: SiSocketdotio, color: '#FFFFFF' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
  { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
  { name: 'Git', icon: FaGitAlt, color: '#F05032' },
  { name: 'GitHub', icon: FaGithub, color: '#FFFFFF' },
];

export const projects = [
  {
    id: 1,
    title: 'ChatKr — Real-Time Chat App',
    description:
      'A real-time messaging web application with user authentication, persistent chat history stored in MySQL, and instant Socket.io-powered messaging. Users can search, add contacts, and chat privately.',
    tech: ['Node.js', 'Socket.io', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/mhasanishtiaq/ChatKr-ChatApp',
    live: '#',
    gradient: 'from-teal-500/20 to-emerald-600/20',
    accentColor: '#14b8a6',
    icon: '💬',
    screenshots: [
      '/img/chatkr/messages.png',
      '/img/chatkr/chat-interface.png',
      '/img/chatkr/login.png',
    ],
    features: ['Real-Time Messaging', 'User Auth & Sessions', 'MySQL Persistence', 'User Search', 'Private Chats'],
    category: 'Full Stack',
    isMobile: false,
  },
  {
    id: 2,
    title: 'Student Management SaaS',
    description:
      'Multi-tenant SaaS platform built for schools — each institution gets its own dashboard with fee management, attendance tracking, student records, and real-time reporting.',
    tech: ['React', 'Firebase', 'Node.js', 'Tailwind CSS'],
    github: 'https://github.com/mhasanishtiaq',
    live: '#',
    gradient: 'from-indigo-500/20 to-violet-600/20',
    accentColor: '#6366f1',
    icon: '🎓',
    screenshots: [
      '/img/saas/img1.png',
      '/img/saas/img2.png',
      '/img/saas/img3.png',
      '/img/saas/img4.png',
    ],
    features: ['Multi-School Architecture', 'Fee Management', 'Attendance System', 'Admin Dashboard', 'Real-Time Reports'],
    category: 'SaaS',
    isMobile: false,
  },
  {
    id: 3,
    title: 'MediQuick — Medicine Order App',
    description:
      'Flutter mobile app for medical sales reps to manage store orders efficiently. Features a searchable medicine catalog, cart system, daily order tracking with sales totals, and real-time calculations.',
    tech: ['Flutter', 'Dart', 'Provider', 'Material 3', 'Google Fonts'],
    github: 'https://github.com/mhasanishtiaq/mediquick',
    live: '#',
    gradient: 'from-blue-500/20 to-sky-600/20',
    accentColor: '#3b82f6',
    icon: '💊',
    screenshots: [
      '/img/mediquick/img1.jpeg',
      '/img/mediquick/img2.jpeg',
      '/img/mediquick/img3.jpeg',
      '/img/mediquick/img4.jpeg',
      '/img/mediquick/img5.jpeg',
    ],
    features: ['Medicine Catalog', 'Cart & Orders', 'Daily Sales Tracking', 'Auth System', 'Real-Time Totals'],
    category: 'Mobile App',
    isMobile: true,
  },
];

export const services = [
  {
    id: 1,
    title: 'Frontend Development',
    description: 'Pixel-perfect, responsive UIs with React, Tailwind CSS, and modern animations that delight users.',
    icon: FaCode,
    color: '#06b6d4',
    gradient: 'from-cyan-500/10 to-blue-500/10',
  },
  {
    id: 2,
    title: 'Full Stack Development',
    description: 'End-to-end web applications from database design to polished frontend, built to scale.',
    icon: FaLayerGroup,
    color: '#8b5cf6',
    gradient: 'from-violet-500/10 to-purple-500/10',
  },
  {
    id: 3,
    title: 'Firebase Integration',
    description: 'Real-time databases, authentication, cloud functions, and hosting — Firebase done right.',
    icon: SiFirebase,
    color: '#FFCA28',
    gradient: 'from-yellow-500/10 to-orange-500/10',
  },
  {
    id: 4,
    title: 'Real-Time Applications',
    description: 'Live collaborative apps and chat systems using Socket.io and Firebase Realtime Database.',
    icon: HiSparkles,
    color: '#6366f1',
    gradient: 'from-indigo-500/10 to-violet-500/10',
  },
  {
    id: 5,
    title: 'SaaS Development',
    description: 'Multi-tenant SaaS platforms with authentication, billing, dashboards, and role-based access.',
    icon: FaCloud,
    color: '#3b82f6',
    gradient: 'from-blue-500/10 to-cyan-500/10',
  },
  {
    id: 6,
    title: 'UI/UX Design',
    description: 'Modern, intuitive interfaces with premium aesthetics, smooth animations, and great UX.',
    icon: MdDesignServices,
    color: '#ec4899',
    gradient: 'from-pink-500/10 to-fuchsia-500/10',
  },
];

export const experience = [
  {
    id: 1,
    year: '2022',
    title: 'The Beginning',
    subtitle: 'First Lines of Code',
    description: 'Discovered programming through HTML & CSS. Built first static websites and fell in love with the idea of creating things on the web.',
    tech: ['HTML', 'CSS'],
    icon: '🚀',
    color: '#06b6d4',
  },
  {
    id: 2,
    year: '2023',
    title: 'JavaScript Mastery',
    subtitle: 'Logic & Interactivity',
    description: 'Dived deep into JavaScript, DOM manipulation, ES6+ features, async/await, and started building interactive web applications.',
    tech: ['JavaScript', 'DOM', 'ES6+'],
    icon: '⚡',
    color: '#F7DF1E',
  },
  {
    id: 3,
    year: '2023',
    title: 'React & Modern Frontend',
    subtitle: 'Component-Based Architecture',
    description: 'Embraced the React ecosystem — hooks, state management, context API, React Router, and Tailwind CSS for modern UI development.',
    tech: ['React', 'Tailwind CSS', 'React Router'],
    icon: '⚛️',
    color: '#61DAFB',
  },
  {
    id: 4,
    year: '2024',
    title: 'Backend & Firebase',
    subtitle: 'Full Stack Journey',
    description: 'Expanded into Node.js, Express.js, REST APIs, and Firebase. Built first real-time chat app and gained backend confidence.',
    tech: ['Node.js', 'Firebase', 'Socket.io', 'REST APIs'],
    icon: '🔥',
    color: '#FFCA28',
  },
  {
    id: 5,
    year: '2024',
    title: 'SaaS & Real Projects',
    subtitle: 'Production-Level Development',
    description: 'Built the Student Management SaaS and Medicine Order Manager — multi-tenant architecture, real-world problem solving, production deployments.',
    tech: ['SaaS', 'Multi-tenant', 'Stripe', 'Admin Dashboards'],
    icon: '💼',
    color: '#8b5cf6',
  },
  {
    id: 6,
    year: '2025',
    title: 'Internship Ready',
    subtitle: 'Seeking Opportunities',
    description: 'Actively seeking internship opportunities in frontend or full stack roles. Focused on building impactful products and growing with a great team.',
    tech: ['Open to Work', 'Internships', 'Full Stack', 'React'],
    icon: '🎯',
    color: '#ec4899',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Ahmed S.',
    role: 'Senior Software Developer',
    company: 'Tech Solutions Ltd',
    content:
      'Working with Hasan was exceptional. His attention to detail in frontend development and his ability to grasp complex backend concepts quickly is truly impressive for someone at his stage. The chat application he built had production-level quality.',
    avatar: 'AS',
    rating: 5,
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    id: 2,
    name: 'Prof. Tariq M.',
    role: 'University Lecturer',
    company: 'Computer Science Dept.',
    content:
      'Hasan consistently demonstrates a growth mindset and strong problem-solving ability. He approaches challenges methodically and his projects reflect a level of craftsmanship that goes beyond academic requirements.',
    avatar: 'TM',
    rating: 5,
    gradient: 'from-violet-500/20 to-purple-500/20',
  },
  {
    id: 3,
    name: 'Sarah K.',
    role: 'Frontend Developer',
    company: 'Digital Agency',
    content:
      'Hasan\'s UI/UX sensibilities are outstanding. He has a natural eye for design and translates it perfectly into clean, maintainable React code. The SaaS dashboard he built was beautiful and fully functional.',
    avatar: 'SK',
    rating: 5,
    gradient: 'from-pink-500/20 to-fuchsia-500/20',
  },
  {
    id: 4,
    name: 'Omar J.',
    role: 'Project Manager',
    company: 'StartupHub',
    content:
      'What impressed me most was Hasan\'s ability to communicate technical concepts clearly and deliver on time. The medicine order management app exceeded our expectations in both functionality and design.',
    avatar: 'OJ',
    rating: 5,
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
];

export const stats = [
  { value: 10, suffix: '+', label: 'Projects Built' },
  { value: 3, suffix: '+', label: 'Tech Stacks' },
  { value: 2, suffix: '+', label: 'Years Learning' },
  { value: 100, suffix: '%', label: 'Passion' },
];
