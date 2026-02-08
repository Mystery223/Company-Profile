'use client'

import { useState } from 'react'

export default function FreelancerWorkPage({ params }: { params: { projectId: string } }) {
  const [note, setNote] = useState('')

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Workspace</h1>
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-4">
          <p className="text-sm text-gray-600">Project ID: {params.projectId}</p>
          <div>
            <label className="text-sm font-medium text-gray-700">Progress update</label>
            <textarea
              className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Share your progress with the client..."
            />
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold">
            Send Update
          </button>
        </div>
      </div>
    </div>
  )
}
