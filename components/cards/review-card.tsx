import { FiStar } from 'react-icons/fi'

export default function ReviewCard({
  name,
  company,
  rating,
  text,
}: {
  name: string
  company?: string
  rating: number
  text: string
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <FiStar key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-200'}`} />
        ))}
      </div>
      <p className="text-gray-700 mb-4">{text}</p>
      <div>
        <p className="font-semibold text-gray-900">{name}</p>
        {company && <p className="text-sm text-gray-500">{company}</p>}
      </div>
    </div>
  )
}
