'use client'

import { FaCode, FaPalette, FaChartBar, FaBolt } from 'react-icons/fa'

const services = [
  {
    icon: FaCode,
    title: 'Web Development',
    description: 'Custom websites, web apps, and full-stack solutions built with modern technologies.',
    features: ['React & Next.js', 'Node.js Backend', 'Database Design', 'API Development'],
  },
  {
    icon: FaPalette,
    title: 'UI/UX Design',
    description: 'Beautiful, user-centered design that converts visitors into customers.',
    features: ['Web Design', 'Mobile App UI', 'Prototyping', 'User Research'],
  },
  {
    icon: FaChartBar,
    title: 'E-Commerce Solutions',
    description: 'Full-featured online stores with payment integration and inventory management.',
    features: ['Shop Setup', 'Payment Gateway', 'Analytics', 'SEO Optimization'],
  },
  {
    icon: FaBolt,
    title: 'Custom Development',
    description: 'Tailored solutions for unique business needs and complex technical challenges.',
    features: ['Architecture Design', 'Integration', 'Performance', 'Security'],
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Services We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Industry-leading solutions across all service categories
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-200 hover:border-purple-400"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
