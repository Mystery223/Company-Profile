'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { FaArrowLeft, FaClock, FaEllipsisH, FaStar, FaCheckCircle } from 'react-icons/fa'
import { clientProjects } from '@/lib/mock/client-projects'
import ProjectTabs from '@/components/client/project-tabs'

export default function ProjectDetail({ params }: { params: { projectId: string } }) {
  const project = useMemo(
    () => clientProjects.find((p) => p.id === params.projectId) || clientProjects[0],
    [params.projectId]
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            href="/client/projects"
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
          >
            <FaArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <FaEllipsisH className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProjectTabs projectId={project.id} active="overview" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.title}</h1>
                  <p className="text-gray-600">{project.description}</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
                  <FaClock className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-700">{project.status.replace('_', ' ')}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.skills.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Project Milestones</h2>
              <div className="space-y-4">
                {project.milestones.length === 0 && (
                  <p className="text-sm text-gray-500">No milestones yet.</p>
                )}
                {project.milestones.map((milestone, index) => (
                  <div key={milestone.id} className="flex items-start gap-4">
                    {milestone.status === 'Completed' && (
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <FaCheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                    )}
                    {milestone.status === 'In Progress' && (
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <FaClock className="w-5 h-5 text-blue-600" />
                      </div>
                    )}
                    {milestone.status === 'Pending' && (
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1 text-gray-400">
                        {index + 1}
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900">{milestone.title}</h3>
                        <span
                          className={`text-sm font-semibold px-3 py-1 rounded-full ${
                            milestone.status === 'Completed'
                              ? 'bg-green-50 text-green-700'
                              : milestone.status === 'In Progress'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-gray-50 text-gray-700'
                          }`}
                        >
                          {milestone.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">{milestone.amount}</span>
                        <span>{milestone.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Project Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Budget</p>
                  <p className="text-2xl font-bold text-gray-900">${project.budget.toLocaleString()}</p>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-500">Spent</p>
                  <p className="text-lg font-bold text-gray-900">${project.spent.toLocaleString()}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                      style={{ width: `${Math.min((project.spent / project.budget) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-500">Deadline</p>
                  <p className="text-lg font-bold text-gray-900">{project.deadline}</p>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-500">Proposals</p>
                  <p className="text-lg font-bold text-gray-900">{project.proposals}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Your Freelancer</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-xl">👩‍💻</div>
                  <div>
                    <p className="font-semibold text-gray-900">Sarah Chen</p>
                    <p className="text-sm text-gray-500">Senior Web Designer</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={`w-4 h-4 ${i < 5 ? 'text-yellow-400' : 'text-gray-300'}`} />
                  ))}
                  <span className="text-sm font-semibold text-gray-700 ml-2">4.9 (120 reviews)</span>
                </div>

                <button className="w-full px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 transition-colors font-semibold">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
