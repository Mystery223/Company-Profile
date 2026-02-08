import { Card } from '../../../../components/ui/card'

const withdrawals = [
  { id: 'WD-001', freelancer: 'Jane Smith', amount: 1200, status: 'Completed', date: '2026-02-05', },
  { id: 'WD-002', freelancer: 'Alex Lee', amount: 800, status: 'Pending', date: '2026-02-07', },
  { id: 'WD-003', freelancer: 'John Doe', amount: 500, status: 'Rejected', date: '2026-02-01', },
]

const statusColors: { [key: string]: string } = {
  'Completed': 'bg-green-100 text-green-700',
  'Pending': 'bg-yellow-100 text-yellow-700',
  'Rejected': 'bg-red-100 text-red-700',
}

export default function AdminWithdrawalsPage() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Withdrawals Management</h1>
      <Card className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Freelancer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {withdrawals.map((wd) => (
              <tr key={wd.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{wd.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{wd.freelancer}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-bold">${wd.amount.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[wd.status]}`}>{wd.status}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{wd.date}</td>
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