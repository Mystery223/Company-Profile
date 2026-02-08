import { Card } from '../../../../components/ui/card'

const invoices = [
  { id: 'INV-001', project: 'Landing Page Redesign', client: 'John Doe', amount: 3200, status: 'Paid', due: '2026-02-20', },
  { id: 'INV-002', project: 'E-commerce Platform', client: 'Acme Corp', amount: 5400, status: 'Pending', due: '2026-03-01', },
  { id: 'INV-003', project: 'Dashboard Analytics', client: 'Jane Doe', amount: 2100, status: 'Paid', due: '2026-01-30', },
]

const statusColors: { [key: string]: string } = {
  'Paid': 'bg-green-100 text-green-700',
  'Pending': 'bg-yellow-100 text-yellow-700',
}

export default function AdminInvoicesPage() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Invoices Management</h1>
      <Card className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Project</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{inv.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{inv.project}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{inv.client}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-bold">${inv.amount.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[inv.status]}`}>{inv.status}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{inv.due}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 mr-2">View</button>
                  <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700 mr-2">Mark Paid</button>
                  <button className="px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700">Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}