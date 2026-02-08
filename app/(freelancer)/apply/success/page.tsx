import Link from 'next/link'

export default function FreelancerApplySuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-lg bg-white border border-gray-200 rounded-xl p-8 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Application Submitted</h1>
        <p className="text-gray-600 mb-6">
          Your application is under review. We will notify you once approved.
        </p>
        <Link href="/freelancer/dashboard" className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold">
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}
