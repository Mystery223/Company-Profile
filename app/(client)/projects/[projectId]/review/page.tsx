import ReviewForm from '@/components/forms/client/review-form'

export default function ProjectReviewPage({ params }: { params: { projectId: string } }) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Submit Review</h1>
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <ReviewForm projectId={params.projectId} />
        </div>
      </div>
    </div>
  )
}
