import Link from 'next/link'

const tabs = [
  { label: 'Overview', href: '' },
  { label: 'Milestones', href: '/milestones' },
  { label: 'Messages', href: '/messages' },
  { label: 'Deliverables', href: '/deliverables' },
  { label: 'History', href: '/history' },
]

export default function ProjectTabs({ projectId, active }: { projectId: string; active: string }) {
  return (
    <div className="border-b border-gray-200">
      <div className="flex flex-wrap gap-4">
        {tabs.map((tab) => {
          const href = `/client/projects/${projectId}${tab.href}`
          const isActive = active === tab.label.toLowerCase()
          return (
            <Link
              key={tab.label}
              href={href}
              className={`px-2 pb-3 text-sm font-semibold border-b-2 transition-colors ${
                isActive
                  ? 'border-purple-600 text-purple-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
