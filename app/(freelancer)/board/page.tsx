'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { availableProjects } from '@/lib/mock/freelancer-projects'

export default function FreelancerBoardPage() {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search) return availableProjects
    const term = search.toLowerCase()
    return availableProjects.filter((p) => p.title.toLowerCase().includes(term))
  }, [search])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Project Board</h1>
          <input
            className="border border-gray-300 rounded-lg px-4 py-2"
            placeholder="Search project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <div key={project.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{project.title}</h3>
                  <p className="text-sm text-blue-600 font-semibold">{project.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-green-600 font-bold">{project.budgetRange}</p>
                  <p className="text-xs text-gray-500">{project.bidCount} bids</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between mt-6">
                <p className="text-sm text-gray-600">Deadline: {project.deadline}</p>
                <Link
                  href={`/freelancer/projects/${project.id}`}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold"
                >
                  View & Bid
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
