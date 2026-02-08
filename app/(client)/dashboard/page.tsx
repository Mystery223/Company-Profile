'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiPlus, FiFilter, FiSearch, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

const clientProjects = [
  { id: 1, title: 'E-commerce Platform', status: 'In Progress', budget: 3000, deadline: '2026-03-15', progress: 60 },
  { id: 2, title: 'Landing Page Redesign', status: 'Completed', budget: 1200, deadline: '2026-02-28', progress: 100 },
  { id: 3, title: 'Dashboard Analytics', status: 'Pending', budget: 2500, deadline: '2026-04-01', progress: 0 },
]

const statusConfig = {
  'In Progress': { color: 'bg-blue-100 text-blue-700', icon: FiClock },
  'Completed': { color: 'bg-green-100 text-green-700', icon: FiCheckCircle },
  'Pending': { color: 'bg-yellow-100 text-yellow-700', icon: FiAlertCircle }
}

export default function ClientDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Client</h1>
          <p className="text-gray-600">Kelola semua proyek Anda di satu tempat</p>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Projects', value: '1', color: 'bg-blue-500' },
            { label: 'Completed', value: '1', color: 'bg-green-500' },
            { label: 'Pending', value: '1', color: 'bg-yellow-500' },
            { label: 'Total Spent', value: '$6,700', color: 'bg-purple-500' }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`${stat.color} text-white rounded-xl p-6`}
            >
              <p className="text-gray-100 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          {/* Top Bar */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-900">My Projects</h2>
            <Link
              href="/client/projects/new"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
            >
              <FiPlus className="mr-2" /> New Project
            </Link>
          </div>

          {/* Filters */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 transition flex items-center gap-2">
              <FiFilter /> Filter
            </button>
          </div>

          {/* Projects Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Project</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Budget</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Deadline</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Progress</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {clientProjects.map((project) => {
                  const statusInfo = statusConfig[project.status as keyof typeof statusConfig]
                  const StatusIcon = statusInfo?.icon || FiAlertCircle
                  return (
                    <tr key={project.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">{project.title}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold gap-1 ${statusInfo?.color}`}>
                          <StatusIcon className="w-4 h-4" />
                          {project.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">${project.budget.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{project.deadline}</td>
                      <td className="px-6 py-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-600 mt-1">{project.progress}%</p>
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/client/projects/${project.id}`}
                          className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
