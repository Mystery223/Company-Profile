'use client'

import Link from 'next/link'
import { myProjects } from '@/lib/mock/freelancer-projects'

export default function FreelancerProjectsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">My Projects</h1>
        <div className="space-y-4">
          {myProjects.map((project) => (
            <div key={project.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                  <p className="text-sm text-gray-600">Client: {project.client}</p>
                </div>
                <Link
                  href={`/freelancer/projects/${project.id}/work`}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold"
                >
                  Open Workspace
                </Link>
              </div>
              <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${project.progress}%` }} />
              </div>
              <p className="text-xs text-gray-500 mt-2">Progress: {project.progress}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
