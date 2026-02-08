import { FiEye, FiEdit, FiUser, FiCheckCircle, FiXCircle } from 'react-icons/fi'

interface Project {
  id: string
  title: string
  client: string
  status: string
  freelancer?: string
  budget: number
  deadline?: string
}

interface ProjectsTableProps {
  projects: Project[]
  loading?: boolean
}

const statusColors: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  Completed: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
}

export default function ProjectsTable({ projects, loading }: ProjectsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">ID</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Title</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Client</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Status</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Freelancer</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Budget</th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600">Deadline</th>
            <th className="px-4 py-2 text-xs font-semibold text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={8} className="py-8 text-center text-gray-400">Loading projects...</td>
            </tr>
          ) : projects.length === 0 ? (
            <tr>
              <td colSpan={8} className="py-8 text-center text-gray-400">No projects found.</td>
            </tr>
          ) : (
            projects.map((project) => (
              <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-2 text-xs text-gray-500">{project.id}</td>
                <td className="px-4 py-2 font-medium text-gray-900">{project.title}</td>
                <td className="px-4 py-2 text-sm text-gray-700 flex items-center gap-2">
                  <FiUser className="w-4 h-4 text-gray-400" /> {project.client}
                </td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[project.status] || 'bg-gray-100 text-gray-700'}`}>{project.status}</span>
                </td>
                <td className="px-4 py-2 text-sm text-gray-700">{project.freelancer || '-'}</td>
                <td className="px-4 py-2 text-sm text-gray-700">${project.budget.toLocaleString()}</td>
                <td className="px-4 py-2 text-xs text-gray-500">{project.deadline || '-'}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button className="p-1 rounded hover:bg-blue-50" title="View">
                    <FiEye className="w-4 h-4 text-blue-600" />
                  </button>
                  <button className="p-1 rounded hover:bg-green-50" title="Assign">
                    <FiCheckCircle className="w-4 h-4 text-green-600" />
                  </button>
                  <button className="p-1 rounded hover:bg-yellow-50" title="Edit">
                    <FiEdit className="w-4 h-4 text-yellow-600" />
                  </button>
                  <button className="p-1 rounded hover:bg-red-50" title="Cancel">
                    <FiXCircle className="w-4 h-4 text-red-600" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
