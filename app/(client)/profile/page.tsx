'use client'

import { useState } from 'react'

export default function ClientProfilePage() {
  const [form, setForm] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    company: 'Acme Inc',
    phone: '+62 812 3456 7890',
  })

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Profile</h1>

        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Full Name</label>
            <input
              className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Email</label>
            <input
              className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Company</label>
            <input
              className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Phone</label>
            <input
              className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <button className="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
