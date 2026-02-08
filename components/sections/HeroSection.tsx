'use client'

import Link from 'next/link'
import { FaArrowRight, FaBolt } from 'react-icons/fa'

export default function HeroSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-blue-50 -z-10" />
      <div className="absolute top-40 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                <FaBolt className="w-4 h-4" />
                Launching Soon
              </div>
              
              <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                Connect with Expert Freelancers
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Discover top-tier talent for your projects. AG PROJECT connects businesses with skilled freelancers ready to deliver exceptional results.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-3xl font-bold text-purple-600">500+</p>
                <p className="text-gray-600 text-sm">Freelancers</p>
              </div>
              <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-3xl font-bold text-blue-600">1200+</p>
                <p className="text-gray-600 text-sm">Projects</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/register?role=client"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-105 transition-all font-semibold text-lg"
              >
                Hire Now
                <FaArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/register?role=freelancer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 border-2 border-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-lg"
              >
                Start Freelancing
              </Link>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative hidden md:block">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Floating cards */}
              <div className="absolute top-12 left-0 bg-white rounded-lg shadow-2xl p-6 border border-gray-200 w-56 animate-slide-up">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-xl">💼</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Web Developer</p>
                    <p className="text-sm text-gray-500">React Expert</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-12 right-0 bg-white rounded-lg shadow-2xl p-6 border border-gray-200 w-56 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xl">🎨</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">UI Designer</p>
                    <p className="text-sm text-gray-500">Award Winner</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
              </div>

              {/* Center circle decoration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-gradient-to-br from-purple-300/30 to-blue-300/30 rounded-full blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
