import { Card } from '../../../components/ui/card'

const deployments = [
  { id: 'DEP-001', env: 'Production', status: 'Live', lastDeployed: '2026-02-08', url: 'https://company-profile.com', },
  { id: 'DEP-002', env: 'Staging', status: 'Live', lastDeployed: '2026-02-07', url: 'https://staging.company-profile.com', },
  { id: 'DEP-003', env: 'Development', status: 'Idle', lastDeployed: '2026-02-06', url: 'http://localhost:3000', },
]

const statusColors: { [key: string]: string } = {
  'Live': 'bg-green-100 text-green-700',
  'Idle': 'bg-gray-100 text-gray-700',
}

export default function AdminDeploymentPage() {
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Deployment & Environment</h1>
      <Card className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Environment</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Deployed</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">URL</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {deployments.map((dep) => (
              <tr key={dep.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{dep.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{dep.env}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[dep.status]}`}>{dep.status}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{dep.lastDeployed}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 underline"><a href={dep.url} target="_blank" rel="noopener noreferrer">{dep.url}</a></td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 mr-2">View Logs</button>
                  <button className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-semibold hover:bg-green-700 mr-2">Redeploy</button>
                  <button className="px-3 py-1 bg-gray-600 text-white rounded-lg text-xs font-semibold hover:bg-gray-700">Settings</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}