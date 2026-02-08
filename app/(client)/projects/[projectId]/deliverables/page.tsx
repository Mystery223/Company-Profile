'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { FaArrowLeft } from 'react-icons/fa'
import { clientProjects } from '@/lib/mock/client-projects'
import ProjectTabs from '@/components/client/project-tabs'

export default function ProjectDeliverablesPage({ params }: { params: { projectId: string } }) {
  const project = useMemo(
    () => clientProjects.find((p) => p.id === params.projectId) || clientProjects[0],
    [params.projectId]
  )
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const updateStatus = async (deliverableId: string, status: string) => {
    try {
      setLoadingId(deliverableId)
      setError('')
      const res = await fetch(`/api/projects/${project.id}/deliverables/${deliverableId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data?.error || 'Failed to update deliverable')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update deliverable')
    } finally {
      setLoadingId(null)
    }
  }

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
        <ProjectTabs projectId={project.id} active="deliverables" />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Deliverables</h2>

          {error && (
            <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          {project.deliverables.length === 0 ? (
            <p className="text-sm text-gray-500">No deliverables yet.</p>
          ) : (
            <div className="space-y-4">
              {project.deliverables.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-gray-900">{item.title}</p>
                    <p className="text-xs text-gray-500">Submitted: {item.submittedAt}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === 'Approved'
                          ? 'bg-green-50 text-green-700'
                          : item.status === 'Revisions Requested'
                            ? 'bg-yellow-50 text-yellow-700'
                            : 'bg-blue-50 text-blue-700'
                      }`}
                    >
                      {item.status}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        className="px-3 py-1 text-xs font-semibold rounded-md border border-gray-200 hover:bg-gray-50"
                        disabled={loadingId === item.id}
                        onClick={() => updateStatus(item.id, 'APPROVED')}
                      >
                        Approve
                      </button>
                      <button
                        className="px-3 py-1 text-xs font-semibold rounded-md border border-gray-200 hover:bg-gray-50"
                        disabled={loadingId === item.id}
                        onClick={() => updateStatus(item.id, 'REVISION_REQUESTED')}
                      >
                        Request Revision
                      </button>
                    </div>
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
