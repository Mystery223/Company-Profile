'use client'

import { useState } from 'react'

export default function WithdrawalForm() {
  const [form, setForm] = useState({
    amount: '',
    bankName: '',
    accountNumber: '',
    accountName: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    try {
      const res = await fetch('/api/freelancer/withdrawal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          amount: Number(form.amount),
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data?.error || 'Failed to request withdrawal')
      }
      setMessage('Withdrawal request submitted')
      setForm({ amount: '', bankName: '', accountNumber: '', accountName: '' })
    } catch (err: any) {
      setMessage(err.message || 'Failed to request withdrawal')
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
        <label className="text-sm font-medium text-gray-700">Amount</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          placeholder="250"
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Bank Name</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.bankName}
          onChange={(e) => setForm({ ...form, bankName: e.target.value })}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Account Number</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.accountNumber}
          onChange={(e) => setForm({ ...form, accountNumber: e.target.value })}
          required
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700">Account Name</label>
        <input
          className="mt-2 w-full border border-gray-300 rounded-lg px-4 py-2"
          value={form.accountName}
          onChange={(e) => setForm({ ...form, accountName: e.target.value })}
          required
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
      >
        {loading ? 'Submitting...' : 'Request Withdrawal'}
      </button>
    </form>
  )
}
