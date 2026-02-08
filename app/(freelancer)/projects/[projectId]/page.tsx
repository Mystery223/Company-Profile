import BidForm from '@/components/forms/freelancer/bid-form'
import { availableProjects } from '@/lib/mock/freelancer-projects'

export default function FreelancerProjectDetail({ params }: { params: { projectId: string } }) {
  const project = availableProjects.find((p) => p.id === params.projectId) || availableProjects[0]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h1>
          <p className="text-sm text-blue-600 font-semibold">{project.category}</p>
          <p className="text-gray-600 mt-2">Budget: {project.budgetRange}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.skills.map((skill) => (
              <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Place a Bid</h2>
          <BidForm projectId={project.id} />
        </div>
      </div>
    </div>
  )
}
