'use client'

import { FaCheckCircle, FaUsers, FaFile, FaDollarSign, FaTrophy } from 'react-icons/fa'

const steps = [
  {
    number: 1,
    icon: FaFile,
    title: 'Post Your Project',
    description: 'Describe your project requirements and budget clearly',
    role: 'Client',
  },
  {
    number: 2,
    icon: FaUsers,
    title: 'Receive Proposals',
    description: 'Get bids from top-rated freelancers within hours',
    role: 'Client',
  },
  {
    number: 3,
    icon: FaCheckCircle,
    title: 'Hire & Collaborate',
    description: 'Select your freelancer and start working together',
    role: 'Client',
  },
  {
    number: 4,
    icon: FaDollarSign,
    title: 'Pay Securely',
    description: 'Release payment when project milestones are met',
    role: 'Client',
  },
  {
    number: 5,
    icon: FaTrophy,
    title: 'Get Quality Results',
    description: 'Review deliverables and leave feedback',
    role: 'Client',
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, transparent process for clients to find and work with talented freelancers
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={index}
                  className="flex flex-col items-center space-y-4 group"
                >
                  {/* Circle background */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-20 h-20 bg-white rounded-full flex items-center justify-center border-4 border-purple-600 group-hover:scale-110 transition-transform shadow-lg">
                      <Icon className="w-8 h-8 text-purple-600" />
                    </div>
                  </div>

                  {/* Number badge */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="text-center space-y-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-12 border border-purple-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have found their perfect freelancer on AG PROJECT
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-105 transition-all font-semibold">
            Post Your First Project
          </button>
        </div>
      </div>
    </section>
  )
}
