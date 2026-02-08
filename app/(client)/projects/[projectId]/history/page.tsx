'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { FaArrowLeft } from 'react-icons/fa'
import { clientProjects } from '@/lib/mock/client-projects'
import ProjectTabs from '@/components/client/project-tabs'

export default function ProjectHistoryPage({ params }: { params: { projectId: string } }) {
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
        <ProjectTabs projectId={project.id} active="history" />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Project History</h2>

          {project.history.length === 0 ? (
            <p className="text-sm text-gray-500">No history yet.</p>
          ) : (
            <div className="space-y-4">
              {project.history.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-purple-600 mt-2" />
                  <div>
                    <p className="font-semibold text-gray-900">{item.event}</p>
                    <p className="text-xs text-gray-500">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
