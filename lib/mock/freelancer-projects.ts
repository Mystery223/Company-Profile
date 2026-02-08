export type FreelancerProject = {
  id: string
  title: string
  category: string
  budgetRange: string
  skills: string[]
  deadline: string
  bidCount: number
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED'
}

export const availableProjects: FreelancerProject[] = [
  {
    id: 'proj-001',
    title: 'E-commerce Website Development',
    category: 'E-commerce',
    budgetRange: '$1500 - $3000',
    skills: ['React', 'Node.js', 'PostgreSQL'],
    deadline: '2026-03-15',
    bidCount: 5,
    status: 'OPEN',
  },
  {
    id: 'proj-002',
    title: 'Mobile App UI/UX Design',
    category: 'Design',
    budgetRange: '$800 - $1500',
    skills: ['Figma', 'UI Design', 'Prototyping'],
    deadline: '2026-03-01',
    bidCount: 12,
    status: 'OPEN',
  },
  {
    id: 'proj-003',
    title: 'Dashboard Analytics System',
    category: 'Dashboard',
    budgetRange: '$2000 - $4000',
    skills: ['React', 'D3.js', 'Node.js'],
    deadline: '2026-04-01',
    bidCount: 3,
    status: 'OPEN',
  },
]

export const myProjects = [
  {
    id: 'work-001',
    title: 'Landing Page Design',
    client: 'Tech Startup',
    progress: 75,
    status: 'IN_PROGRESS',
  },
  {
    id: 'work-002',
    title: 'E-commerce API',
    client: 'Online Shop',
    progress: 50,
    status: 'IN_PROGRESS',
  },
  {
    id: 'work-003',
    title: 'Mobile App',
    client: 'SaaS Company',
    progress: 25,
    status: 'IN_PROGRESS',
  },
]
