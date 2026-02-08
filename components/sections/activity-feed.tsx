import { Card } from '@/components/ui/card'
import { FiCheckCircle, FiUser, FiDollarSign, FiMessageSquare } from 'react-icons/fi'

const activityFeed = [
  {
    icon: <FiCheckCircle className="text-green-500 w-5 h-5" />,
    title: 'New project submitted',
    description: 'Project #PRJ-001 by John Doe',
    time: '5 minutes ago',
  },
  {
    icon: <FiUser className="text-blue-500 w-5 h-5" />,
    title: 'Freelancer application received',
    description: 'Jane Smith applied as React Developer',
    time: '1 hour ago',
  },
  {
    icon: <FiDollarSign className="text-yellow-500 w-5 h-5" />,
    title: 'Payment received',
    description: 'Invoice #INV-002 paid by Client',
    time: '2 hours ago',
  },
  {
    icon: <FiMessageSquare className="text-purple-500 w-5 h-5" />,
    title: 'New review submitted',
    description: '5★ review by Client for Project #PRJ-001',
    time: 'Today',
  },
]

export default function ActivityFeed() {
  return (
    <Card className="p-6 h-full">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <p className="text-sm text-gray-500">Latest platform events</p>
      </div>
      <ul className="space-y-4">
        {activityFeed.map((item, idx) => (
          <li key={idx} className="flex items-start gap-4">
            <div className="mt-1">{item.icon}</div>
            <div>
              <p className="font-medium text-gray-900 text-sm">{item.title}</p>
              <p className="text-xs text-gray-500">{item.description}</p>
              <span className="text-xs text-gray-400">{item.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
