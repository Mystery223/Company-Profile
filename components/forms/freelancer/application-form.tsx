'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function FreelancerApplicationForm() {
  const router = useRouter()
  const [form, setForm] = useState({
    bio: '',
    skills: '',
    hourlyRate: '',
    availability: 'FULL_TIME',
    portfolioUrl: '',
    yearsExperience: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/freelancer/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
          hourlyRate: form.hourlyRate ? Number(form.hourlyRate) : null,
          yearsExperience: form.yearsExperience ? Number(form.yearsExperience) : null,
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data?.error || 'Failed to submit application')
      }
      router.push('/freelancer/apply/success')
    } catch (err: any) {
      setError(err.message || 'Failed to submit')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {error && (
        <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </div>
      )}
      <div>
        <label className="text-sm font-medium text-gray-700">Bio</label>
        <textarea
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3"
          rows={4}
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Skills (comma separated)</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.skills}
          onChange={(e) => setForm({ ...form, skills: e.target.value })}
          placeholder="React, Next.js, Node.js"
          required
        />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700">Hourly Rate</label>
          <input
            className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
            value={form.hourlyRate}
            onChange={(e) => setForm({ ...form, hourlyRate: e.target.value })}
            placeholder="25"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Availability</label>
          <select
            className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
            value={form.availability}
            onChange={(e) => setForm({ ...form, availability: e.target.value })}
          >
            <option value="FULL_TIME">Full-time</option>
            <option value="PART_TIME">Part-time</option>
            <option value="CONTRACT">Contract</option>
          </select>
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Portfolio URL</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.portfolioUrl}
          onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
          placeholder="https://your-portfolio.com"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Years of Experience</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.yearsExperience}
          onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
          placeholder="3"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700"
      >
        {loading ? 'Submitting...' : 'Submit Application'}
      </button>
    </form>
  )
}
