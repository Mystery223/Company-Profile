'use client'

import { useEffect, useState } from 'react'

type Earnings = {
  totalEarned: number
  pending: number
  thisMonth: number
}

export default function FreelancerEarningsPage() {
  const [data, setData] = useState<Earnings | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/freelancer/earnings')
      const json = await res.json()
      setData(json)
    }
    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Earnings</h1>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <p className="text-sm text-gray-600">Total Earned</p>
            <p className="text-2xl font-bold text-green-600">${data?.totalEarned?.toLocaleString() || 0}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <p className="text-sm text-gray-600">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">${data?.pending?.toLocaleString() || 0}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <p className="text-sm text-gray-600">This Month</p>
            <p className="text-2xl font-bold text-blue-600">${data?.thisMonth?.toLocaleString() || 0}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
