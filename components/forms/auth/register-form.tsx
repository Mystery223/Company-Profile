'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { FaEnvelope, FaLock, FaGoogle, FaUser, FaBriefcase, FaCheckCircle } from 'react-icons/fa'
import { signIn } from 'next-auth/react'

export default function RegisterForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [step, setStep] = useState<'role' | 'form'>(
    searchParams.get('role') === 'freelancer' || searchParams.get('role') === 'client'
      ? 'form'
      : 'role'
  )
  const [role, setRole] = useState<'client' | 'freelancer' | null>(
    searchParams.get('role') === 'freelancer'
      ? 'freelancer'
      : searchParams.get('role') === 'client'
        ? 'client'
        : null
  )
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleRoleSelect = (selectedRole: 'client' | 'freelancer') => {
    setRole(selectedRole)
    setStep('form')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Full name is required')
      return false
    }
    if (!formData.email.trim()) {
      setError('Email is required')
      return false
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters')
      return false
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!validateForm()) return

    setLoading(true)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: role?.toUpperCase(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Registration failed')
        return
      }

      setSuccess(true)
      setTimeout(() => {
        router.push(`/verify-email?email=${encodeURIComponent(formData.email)}`)
      }, 1500)
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setLoading(true)
    try {
      await signIn('google', { callbackUrl: '/client/dashboard' })
    } catch (err) {
      setError('Google sign-up failed')
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Buat Akun</h1>
        <p className="text-sm text-gray-600 mt-2">Mulai perjalanan Anda bersama AG PROJECT</p>
      </div>

      {step === 'role' && (
        <div className="space-y-6">
          <p className="text-sm text-gray-600 text-center">Pilih peran Anda</p>
          <div className="grid grid-cols-1 gap-4">
            <button
              onClick={() => handleRoleSelect('client')}
              className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-purple-600 transition"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                <FaBriefcase />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-gray-900">Saya Klien</h3>
                <p className="text-sm text-gray-600">Butuh freelancer untuk proyek saya</p>
              </div>
            </button>
            <button
              onClick={() => handleRoleSelect('freelancer')}
              className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-blue-600 transition"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                <FaUser />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-gray-900">Saya Freelancer</h3>
                <p className="text-sm text-gray-600">Mencari proyek dan klien</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {step === 'form' && (
        <div className="space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm flex items-center gap-2">
              <FaCheckCircle />
              Berhasil! Silakan verifikasi email Anda.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-900">Full Name</label>
              <div className="relative">
                <FaUser className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-900">Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-900">Password</label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="At least 8 characters"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-900">Confirm Password</label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <input
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your password"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg flex items-center justify-center gap-3 text-gray-700 hover:bg-gray-50 transition disabled:opacity-60"
          >
            <FaGoogle className="w-5 h-5 text-red-500" />
            Sign up with Google
          </button>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-purple-600 font-semibold">
              Sign in
            </Link>
          </p>
        </div>
      )}
    </div>
  )
}
