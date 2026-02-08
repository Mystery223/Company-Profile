import FreelancerApplicationForm from '@/components/forms/freelancer/application-form'

export default function FreelancerApplyPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Apply as Freelancer</h1>
        <p className="text-gray-600 mb-6">Complete your profile to start receiving projects.</p>
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <FreelancerApplicationForm />
        </div>
      </div>
    </div>
  )
}
