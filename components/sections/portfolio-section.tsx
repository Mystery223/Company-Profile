'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const portfolioItems = [
  {
    id: 1,
    title: 'E-commerce Platform',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1460925895917-abesda938c28?w=500&h=300&fit=crop',
    client: 'Tech Startup',
  },
  {
    id: 2,
    title: 'SaaS Dashboard',
    category: 'Dashboard',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
    client: 'Analytics Inc',
  },
  {
    id: 3,
    title: 'Corporate Website',
    category: 'Landing Page',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
    client: 'Fortune 500',
  },
  {
    id: 4,
    title: 'Mobile App',
    category: 'Custom Project',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop',
    client: 'Fintech Corp',
  },
  {
    id: 5,
    title: 'Market Place',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1563013544-dbb5fb4767d3?w=500&h=300&fit=crop',
    client: 'Online Seller',
  },
  {
    id: 6,
    title: 'CMS Platform',
    category: 'Dashboard',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    client: 'Media Company',
  },
]

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Portfolio Kami
          </h2>
          <p className="text-xl text-gray-600">
            Lihat berbagai proyek yang telah kami selesaikan dengan sukses
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl shadow-lg"
            >
              <div className="relative h-64 bg-gray-200">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6 text-white">
                <p className="text-sm text-blue-300 font-bold mb-2">{item.category}</p>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.client}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="/portfolio"
            className="inline-flex px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
          >
            Lihat Semua Portfolio
          </a>
        </motion.div>
      </div>
    </section>
  )
}
