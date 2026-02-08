'use client'

import Link from 'next/link'
import { FaArrowRight, FaBolt } from 'react-icons/fa'

export default function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-50 via-blue-50 to-purple-50 -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10" />

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
          <FaBolt className="w-4 h-4" />
          Limited Time Offer
        </div>

        {/* Heading */}
        <div className="space-y-4">
          <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight">
            Start Your Journey Today
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Whether you&apos;re a business looking for talent or a freelancer ready to showcase your skills, AG PROJECT is the perfect platform for you.
          </p>
        </div>

        {/* Two CTA options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
          {/* Client CTA */}
          <div className="p-8 bg-white rounded-xl border-2 border-purple-600 shadow-xl hover:shadow-2xl transition-shadow group">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="text-3xl">💼</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">For Clients</h3>
            <p className="text-gray-600 mb-6">
              Find expert freelancers for your next project
            </p>
            <ul className="space-y-2 mb-8 text-left text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-600 rounded-full" />
                Access to vetted professionals
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-600 rounded-full" />
                Secure payment protection
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-600 rounded-full" />
                24/7 customer support
              </li>
            </ul>
            <Link
              href="/register?role=client"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all font-semibold group/btn"
            >
              Hire Now
              <FaArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Freelancer CTA */}
          <div className="p-8 bg-white rounded-xl border-2 border-blue-600 shadow-xl hover:shadow-2xl transition-shadow group">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="text-3xl">🚀</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">For Freelancers</h3>
            <p className="text-gray-600 mb-6">
              Grow your career with quality projects
            </p>
            <ul className="space-y-2 mb-8 text-left text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full" />
                Steady stream of projects
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full" />
                Build your professional profile
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full" />
                Grow your earning potential
              </li>
            </ul>
            <Link
              href="/register?role=freelancer"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all font-semibold group/btn"
            >
              Start Freelancing
              <FaArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="pt-12 space-y-4">
          <p className="text-gray-600 font-medium">Trusted by thousands of professionals</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {['✅ Secure Payments', '✅ Verified Users', '✅ 24/7 Support', '✅ 100% Money Back'].map((item) => (
              <span key={item} className="text-sm text-gray-600 font-medium">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
