'use client'

import { useState } from 'react'

export default function FreelancerProfileForm() {
  const [form, setForm] = useState({
    bio: '',
    skills: '',
    hourlyRate: '',
    portfolioUrl: '',
    githubUrl: '',
    linkedinUrl: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    try {
      const res = await fetch('/api/freelancer/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
          hourlyRate: form.hourlyRate ? Number(form.hourlyRate) : null,
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data?.error || 'Failed to update profile')
      }
      setMessage('Profile updated successfully')
    } catch (err: any) {
      setMessage(err.message || 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {message && (
        <div className="text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
          {message}
        </div>
      )}
      <div>
        <label className="text-sm font-medium text-gray-700">Bio</label>
        <textarea
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3"
          rows={4}
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Skills (comma separated)</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.skills}
          onChange={(e) => setForm({ ...form, skills: e.target.value })}
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Hourly Rate</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.hourlyRate}
          onChange={(e) => setForm({ ...form, hourlyRate: e.target.value })}
          placeholder="25"
        />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700">Portfolio URL</label>
          <input
            className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
            value={form.portfolioUrl}
            onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">GitHub URL</label>
          <input
            className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
            value={form.githubUrl}
            onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">LinkedIn URL</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.linkedinUrl}
          onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700"
      >
        {loading ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  )
}
