'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiDollarSign, FiStar, FiBriefcase, FiTrendingUp } from 'react-icons/fi'
import { availableProjects, myProjects } from '@/lib/mock/freelancer-projects'

export default function FreelancerDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Freelancer Dashboard</h1>
          <p className="text-gray-600">Temukan proyek terbaik dan tingkatkan karir Anda</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: FiDollarSign, label: 'Earnings This Month', value: '$2,450', color: 'bg-green-500' },
            { icon: FiBriefcase, label: 'Active Projects', value: '3', color: 'bg-blue-500' },
            { icon: FiStar, label: 'Average Rating', value: '4.8★', color: 'bg-yellow-500' },
            { icon: FiTrendingUp, label: 'Job Success Rate', value: '98%', color: 'bg-purple-500' },
          ].map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`${stat.color} text-white rounded-xl p-6`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-100 text-sm mb-2">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <Icon className="w-12 h-12 opacity-20" />
                </div>
              </motion.div>
            )}
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Projects</h2>

          <div className="space-y-4">
            {availableProjects.map((project) => (
              <div key={project.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                    <p className="text-blue-600 font-semibold text-sm">{project.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">{project.budgetRange}</p>
                    <p className="text-sm text-gray-600">{project.bidCount} bids</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600">Deadline: {project.deadline}</p>
                  <Link
                    href={`/freelancer/projects/${project.id}`}
                    className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
                  >
                    Place Bid
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Active Projects</h2>
            <div className="space-y-4">
              {myProjects.map((proj) => (
                <div key={proj.id} className="pb-4 border-b border-gray-200 last:border-0">
                  <p className="font-semibold text-gray-900">{proj.title}</p>
                  <p className="text-sm text-gray-600 mb-2">{proj.client}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: `${proj.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Earnings Summary</h2>
            <div className="space-y-4">
              <div className="pb-4 border-b border-gray-200">
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-3xl font-bold text-green-600">$2,450</p>
              </div>
              <div className="pb-4 border-b border-gray-200">
                <p className="text-sm text-gray-600">Pending Payment</p>
                <p className="text-2xl font-bold text-yellow-600">$800</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Earned</p>
                <p className="text-2xl font-bold text-blue-600">$12,345</p>
              </div>
            </div>
            <Link
              href="/freelancer/withdrawal"
              className="w-full mt-6 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition text-center"
            >
              Request Withdrawal
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
