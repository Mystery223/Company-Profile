export type ClientProject = {
  id: string
  title: string
  description: string
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  budget: number
  spent: number
  deadline: string
  skills: string[]
  proposals: number
  milestones: {
    id: string
    title: string
    amount: string
    status: 'Completed' | 'In Progress' | 'Pending'
    date: string
  }[]
  messages: {
    id: string
    author: string
    avatar: string
    content: string
    timestamp: string
  }[]
  deliverables: {
    id: string
    title: string
    status: 'Pending Review' | 'Approved' | 'Revisions Requested'
    submittedAt: string
  }[]
  history: {
    id: string
    event: string
    date: string
  }[]
}

export const clientProjects: ClientProject[] = [
  {
    id: 'proj-001',
    title: 'E-Commerce Platform',
    description:
      'Complete redesign of existing e-commerce platform with modern UI, better UX, and improved performance.',
    status: 'IN_PROGRESS',
    budget: 3000,
    spent: 1200,
    deadline: '2026-03-15',
    skills: ['Next.js', 'UI/UX', 'Stripe'],
    proposals: 4,
    milestones: [
      { id: 'm1', title: 'Design Mockups', amount: '$800', status: 'Completed', date: '2026-01-15' },
      { id: 'm2', title: 'Frontend Development', amount: '$1,000', status: 'In Progress', date: '2026-02-15' },
      { id: 'm3', title: 'Backend Integration', amount: '$700', status: 'Pending', date: '2026-03-01' },
    ],
    messages: [
      {
        id: 'msg1',
        author: 'Sarah Chen',
        avatar: '👩‍💻',
        content: "Great! I've completed the design mockups. Please review and let me know your feedback.",
        timestamp: '2 hours ago',
      },
      {
        id: 'msg2',
        author: 'You',
        avatar: '👨‍💼',
        content: "Looks amazing! I'd like to adjust the color scheme slightly.",
        timestamp: '1 hour ago',
      },
    ],
    deliverables: [
      { id: 'd1', title: 'Homepage UI Kit', status: 'Approved', submittedAt: '2026-02-01' },
      { id: 'd2', title: 'Product Listing Page', status: 'Pending Review', submittedAt: '2026-02-10' },
    ],
    history: [
      { id: 'h1', event: 'Project created', date: '2026-01-05' },
      { id: 'h2', event: 'Milestone 1 completed', date: '2026-01-15' },
      { id: 'h3', event: 'Revision requested', date: '2026-02-05' },
    ],
  },
  {
    id: 'proj-002',
    title: 'Landing Page Redesign',
    description: 'Single page marketing site with improved conversion and SEO.',
    status: 'COMPLETED',
    budget: 1200,
    spent: 1200,
    deadline: '2026-02-28',
    skills: ['Landing Page', 'SEO'],
    proposals: 2,
    milestones: [
      { id: 'm1', title: 'Copy & Wireframe', amount: '$300', status: 'Completed', date: '2026-02-05' },
      { id: 'm2', title: 'Build & Launch', amount: '$900', status: 'Completed', date: '2026-02-20' },
    ],
    messages: [],
    deliverables: [
      { id: 'd1', title: 'Final Landing Page', status: 'Approved', submittedAt: '2026-02-21' },
    ],
    history: [
      { id: 'h1', event: 'Project completed', date: '2026-02-22' },
    ],
  },
  {
    id: 'proj-003',
    title: 'Dashboard Analytics',
    description: 'Analytics dashboard with realtime charts and role-based access.',
    status: 'OPEN',
    budget: 2500,
    spent: 0,
    deadline: '2026-04-01',
    skills: ['Dashboard', 'Charts', 'Auth'],
    proposals: 6,
    milestones: [],
    messages: [],
    deliverables: [],
    history: [
      { id: 'h1', event: 'Project posted', date: '2026-02-01' },
    ],
  },
]
