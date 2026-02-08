'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { FaPlus, FaSearch, FaChevronDown, FaClock, FaCheckCircle, FaArchive } from 'react-icons/fa'
import { clientProjects } from '@/lib/mock/client-projects'

export default function ClientProjects() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const statusOptions = ['all', 'OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']

  const filteredProjects = useMemo(() => {
    let items = clientProjects
    if (selectedStatus !== 'all') {
      items = items.filter((p) => p.status === selectedStatus)
    }
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      items = items.filter(
        (p) => p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
      )
    }
    return items
  }, [searchTerm, selectedStatus])

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
      OPEN: { bg: 'bg-blue-100', text: 'text-blue-700', icon: <FaChevronDown /> },
      IN_PROGRESS: { bg: 'bg-purple-100', text: 'text-purple-700', icon: <FaClock /> },
      COMPLETED: { bg: 'bg-green-100', text: 'text-green-700', icon: <FaCheckCircle /> },
      CANCELLED: { bg: 'bg-gray-100', text: 'text-gray-700', icon: <FaArchive /> },
    }
    const config = statusMap[status] || statusMap.OPEN
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
        {config.icon}
        {status.replace('_', ' ')}
      </span>
    )
  }

  const formatDate = (deadline: string) => {
    const date = new Date(deadline)
    const today = new Date()
    const daysLeft = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    if (daysLeft < 0) return 'Overdue'
    if (daysLeft === 0) return 'Today'
    if (daysLeft === 1) return 'Tomorrow'
    return `${daysLeft} days left`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">My Projects</h1>
            <Link
              href="/client/projects/new"
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-colors"
            >
              <FaPlus className="w-4 h-4" />
              Post New Project
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="relative md:col-span-2">
            <FaSearch className="absolute left-4 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status === 'all' ? 'All Status' : status.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/client/projects/${project.id}`}
                className="block bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-purple-300 transition-all"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{project.title}</h3>
                      {getStatusBadge(project.status)}
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.skills.slice(0, 5).map((skill) => (
                        <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {skill}
                        </span>
                      ))}
                      {project.skills.length > 5 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          +{project.skills.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-semibold">Budget</p>
                      <p className="text-lg font-bold text-gray-900">${project.budget.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-semibold">Spent</p>
                      <p className="text-lg font-bold text-purple-600">${project.spent.toLocaleString()}</p>
                      <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{ width: `${Math.min((project.spent / project.budget) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="border-t border-gray-200 pt-3">
                      <p className="text-xs text-gray-500 uppercase font-semibold">Deadline</p>
                      <p className="text-sm font-semibold text-gray-700">{formatDate(project.deadline)}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <p className="text-gray-500 mb-4">No projects found</p>
            <Link
              href="/client/projects/new"
              className="inline-flex items-center gap-2 px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700"
            >
              <FaPlus className="w-4 h-4" />
              Post Your First Project
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
