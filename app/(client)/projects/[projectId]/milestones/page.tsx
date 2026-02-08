'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { FaArrowLeft, FaClock, FaCheckCircle } from 'react-icons/fa'
import { clientProjects } from '@/lib/mock/client-projects'
import ProjectTabs from '@/components/client/project-tabs'

export default function ProjectMilestonesPage({ params }: { params: { projectId: string } }) {
  const project = useMemo(
    () => clientProjects.find((p) => p.id === params.projectId) || clientProjects[0],
    [params.projectId]
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/client/projects"
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
          >
            <FaArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProjectTabs projectId={project.id} active="milestones" />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mt-8">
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
    </div>
  )
}
