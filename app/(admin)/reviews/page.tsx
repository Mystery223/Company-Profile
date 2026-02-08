import { Card } from '../../../components/ui/card'
import { FiStar } from 'react-icons/fi'

const reviews = [
  { id: 'REV-001', project: 'Landing Page Redesign', client: 'John Doe', rating: 5, status: 'Published', date: '2026-02-01', },
  { id: 'REV-002', project: 'E-commerce Platform', client: 'Acme Corp', rating: 4, status: 'Pending', date: '2026-02-03', },
  { id: 'REV-003', project: 'Dashboard Analytics', client: 'Jane Doe', rating: 5, status: 'Published', date: '2026-01-30', },
]

const statusColors: { [key: string]: string } = {
  'Published': 'bg-green-100 text-green-700',
  'Pending': 'bg-yellow-100 text-yellow-700',
}

export default function AdminReviewsPage() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Reviews Management</h1>
      <Card className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Project</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {reviews.map((review) => (
              <tr key={review.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{review.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{review.project}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{review.client}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600 font-bold">
                  {[...Array(review.rating)].map((_, i) => (
                    <FiStar key={i} className="inline-block w-4 h-4 text-yellow-500" />
                  ))}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[review.status]}`}>{review.status}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{review.date}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 mr-2">View</button>
                  <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700 mr-2">Approve</button>
                  <button className="px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}