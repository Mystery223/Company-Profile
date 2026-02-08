'use client'

import { useState } from 'react'

export default function BidForm({ projectId }: { projectId: string }) {
  const [form, setForm] = useState({
    proposedPrice: '',
    estimatedDays: '',
    coverLetter: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    try {
      const res = await fetch('/api/freelancer/bids', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId,
          proposedPrice: Number(form.proposedPrice),
          estimatedDays: Number(form.estimatedDays),
          coverLetter: form.coverLetter,
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data?.error || 'Failed to submit bid')
      }
      setMessage('Bid submitted successfully')
      setForm({ proposedPrice: '', estimatedDays: '', coverLetter: '' })
    } catch (err: any) {
      setMessage(err.message || 'Failed to submit bid')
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
        <label className="text-sm font-medium text-gray-700">Proposed Price</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.proposedPrice}
          onChange={(e) => setForm({ ...form, proposedPrice: e.target.value })}
          placeholder="1500"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Estimated Days</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.estimatedDays}
          onChange={(e) => setForm({ ...form, estimatedDays: e.target.value })}
          placeholder="21"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Cover Letter</label>
        <textarea
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-3"
          rows={4}
          value={form.coverLetter}
          onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
          required
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
      >
        {loading ? 'Submitting...' : 'Submit Bid'}
      </button>
    </form>
  )
}
