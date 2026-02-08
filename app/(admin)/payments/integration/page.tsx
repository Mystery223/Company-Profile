import { Card } from '../../../../components/ui/card'

const paymentGateways = [
  { id: 'PG-001', name: 'Midtrans', status: 'Active', integration: 'API', lastChecked: '2026-02-08', },
  { id: 'PG-002', name: 'Xendit', status: 'Active', integration: 'API', lastChecked: '2026-02-08', },
]

const statusColors: { [key: string]: string } = {
  'Active': 'bg-green-100 text-green-700',
  'Inactive': 'bg-gray-100 text-gray-700',
}

export default function AdminPaymentIntegrationPage() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Payment Integration</h1>
      <Card className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Gateway</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Integration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Checked</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paymentGateways.map((pg) => (
              <tr key={pg.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{pg.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{pg.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[pg.status]}`}>{pg.status}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{pg.integration}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{pg.lastChecked}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 mr-2">View Docs</button>
                  <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700 mr-2">Test</button>
                  <button className="px-3 py-1 bg-gray-600 text-white rounded-lg text-xs font-semibold hover:bg-gray-700">Deactivate</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}