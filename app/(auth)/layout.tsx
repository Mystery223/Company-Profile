import type { ReactNode } from 'react'
import Link from 'next/link'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center gap-2 justify-center mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">AG</span>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">AG PROJECT</p>
            <p className="text-xs text-gray-500">Freelance Hub</p>
          </div>
        </Link>
        <div className="bg-white shadow-xl rounded-2xl border border-gray-100 p-8">
          {children}
        </div>
      </div>
    </div>
  )
}
