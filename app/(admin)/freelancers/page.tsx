import { Card } from '../../../components/ui/card'

const freelancers = [
  { id: 'FRL-001', name: 'Jane Smith', status: 'Active', rating: 4.8, projects: 21, skills: ['React', 'Node'], },
  { id: 'FRL-002', name: 'Alex Lee', status: 'Pending', rating: 4.5, projects: 7, skills: ['Design', 'Next.js'], },
  { id: 'FRL-003', name: 'John Doe', status: 'Suspended', rating: 4.2, projects: 12, skills: ['Dashboard', 'MongoDB'], },
]

const statusColors: { [key: string]: string } = {
  'Active': 'bg-green-100 text-green-700',
  'Pending': 'bg-yellow-100 text-yellow-700',
  'Suspended': 'bg-red-100 text-red-700',
}

export default function AdminFreelancersPage() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Freelancers Management</h1>
      <Card className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Projects</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Skills</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {freelancers.map((frl) => (
              <tr key={frl.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{frl.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{frl.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[frl.status]}`}>{frl.status}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600 font-bold">{frl.rating}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{frl.projects}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{frl.skills.join(', ')}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 mr-2">View</button>
                  <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700 mr-2">Approve</button>
                  <button className="px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700">Suspend</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}