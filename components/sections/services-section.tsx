'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiFeather, FiShoppingCart, FiBarChart, FiZap } from 'react-icons/fi'

const services = [
  {
    icon: FiFeather,
    title: 'Landing Page',
    description: 'Website penyajian yang menarik untuk memperkenalkan bisnis Anda dengan desain modern dan responsif.',
    price: '$299 - $999',
    features: ['Responsive Design', 'SEO Optimized', '2-3 Minggu', 'Support 3 Bulan']
  },
  {
    icon: FiShoppingCart,
    title: 'E-commerce',
    description: 'Platform belanja online lengkap dengan payment gateway, inventory management, dan analytics dashboard.',
    price: '$999 - $3000',
    features: ['Product Management', 'Payment Gateway', 'Inventory System', 'Analytics']
  },
  {
    icon: FiBarChart,
    title: 'Dashboard',
    description: 'Sistem manajemen data real-time dengan visualisasi analytics dan reporting yang comprehensive.',
    price: '$1500 - $4000',
    features: ['Real-time Data', 'Custom Charts', 'User Management', '24/7 Support']
  },
  {
    icon: FiZap,
    title: 'Custom Project',
    description: 'Solusi custom sesuai kebutuhan spesifik bisnis Anda dengan tim developer berpengalaman.',
    price: 'Konsultasi',
    features: ['Tailored Solution', 'Project Management', 'Scaling Ready', 'Training Included']
  }
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Layanan Kami
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan bisnis Anda atau konsultasi dengan tim kami untuk solusi custom.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition duration-300"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>

                <div className="mb-6 py-4 border-y border-gray-200">
                  <p className="text-lg font-bold text-blue-600">{service.price}</p>
                </div>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition text-center"
                >
                  Get Started
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
