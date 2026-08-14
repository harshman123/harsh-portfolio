export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'LeetCode', href: '#leetcode' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const profileLinks = {
  resume: '',
  github: 'https://github.com/harshman123',
  linkedin: 'https://www.linkedin.com/in/harsh-kumar-a4b7522ab',
  leetcode: 'https://leetcode.com/u/harshman_123/',
  email: 'mailto:keshari321harsh@gmail.com',
};

export const skillGroups = [
  { category: 'Languages', items: ['Java', 'Python', 'JavaScript', 'SQL'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Responsive Web Design', 'Angular', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'Spring Boot', 'HTTP/HTTPS'] },
  { category: 'Database', items: ['MongoDB', 'MySQL', 'Database Design', 'Data Modeling'] },
  { category: 'Software Engineering', items: ['OOP', 'SDLC', 'Agile', 'Debugging', 'Testing', 'CI/CD (Basics)'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Docker', 'AWS (Basics)', 'Postman', 'Cursor', 'GitHub Copilot', 'MS Office'] },
];

export const projects = [
  {
    title: 'Lead Management System',
    description: 'A full-stack CRM application for managing leads, users and lead pipelines.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    features: [
      'JWT authentication',
      'Admin and Member role-based access',
      'Lead creation',
      'Lead assignment',
      'Lead status tracking',
      'Dashboard',
      'Search/filter functionality',
    ],
    liveUrl: 'https://lead-management-system-client-5z7izoxpe.vercel.app/dashboard',
    githubUrl: 'https://github.com/harshman123/lead-management-system',
    accent: 'from-teal-400/20 to-cyan-400/10',
  },
  {
    title: 'Smart Parking Management System',
    description:
      'A full-stack parking management application that allows users to find and manage parking through a digital interface.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    features: [
      'Secure authentication',
      'REST API integration',
      'Frontend and backend integration',
      'Parking/slot management workflow',
      'Database operations',
      'MongoDB',
      'Modular application structure',
    ],
    liveUrl: 'https://vehicle-parking-96.vercel.app/',
    githubUrl: 'https://github.com/harshman123/vehicle-parking',
    accent: 'from-emerald-400/20 to-lime-400/10',
  },
  {
    title: 'Real-Time Chat Application',
    description: 'A real-time messaging application built with React, Node.js, Express.js and Socket.IO.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO'],
    features: [
      'Real-time messaging',
      'WebSocket communication using Socket.IO',
      'REST APIs',
      'Responsive React interface',
      'MongoDB data storage',
      'User authentication',
      'Deployment on Vercel/Render',
    ],
    liveUrl: 'https://lets-chat-roan.vercel.app/',
    githubUrl: 'https://github.com/harshman123/realtime-chat-app',
    accent: 'from-blue-400/20 to-indigo-400/10',
  },
];

export const achievements = ['Secured Global Rank 11,593 in TCS CodeVita Season 13.'];

export const certification = {
  title: 'Samsung Innovation Campus (SIC)',
  focus: 'Artificial Intelligence',
  issuer: 'Samsung Electronics & ESSCI',
  year: '2025',
};

export const responsibility = {
  role: 'Member – College Cultural Society',
  organization: 'University of Lucknow',
  description:
    'Organized and coordinated college cultural and technical events while collaborating with cross-functional teams.',
};
