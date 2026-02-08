'use client'

import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa'

const portfolioProjects = [
  {
    id: 1,
    title: 'E-Commerce Platform Redesign',
    category: 'Web Design',
    description: 'Modern responsive e-commerce platform with advanced filtering and checkout',
    image: '🛒',
    tags: ['React', 'UX Design', 'Responsive'],
    client: 'TechShop Co',
    results: '45% increase in conversion',
  },
  {
    id: 2,
    title: 'SaaS Dashboard Overhaul',
    category: 'Dashboard Development',
    description: 'Complex data visualization dashboard with real-time analytics and reporting',
    image: '📊',
    tags: ['Next.js', 'TypeScript', 'Analytics'],
    client: 'DataFlow Inc',
    results: '60% faster load times',
  },
  {
    id: 3,
    title: 'Mobile App Prototype',
    category: 'Mobile Development',
    description: 'iOS and Android app prototype with intuitive UI and smooth animations',
    image: '📱',
    tags: ['React Native', 'Mobile UI', 'Animation'],
    client: 'StartupLabs',
    results: '85% user satisfaction',
  },
  {
    id: 4,
    title: 'Brand Identity System',
    category: 'Branding',
    description: 'Complete design system with components, icons, and brand guidelines',
    image: '🎨',
    tags: ['Design System', 'Branding', 'Components'],
    client: 'Creative Minds',
    results: '100+ components created',
  },
]

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Featured Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our latest projects and see the work we{`'`}ve done for our clients
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-200 hover:border-purple-400"
            >
              {/* Portfolio Image */}
              <div className="relative h-48 bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center overflow-hidden">
                <div className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Portfolio Info */}
              <div className="p-6 space-y-4">
                {/* Category Badge */}
                <div className="flex items-center gap-2">
                  <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Client & Results */}
                <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500 font-semibold">CLIENT</p>
                    <p className="text-sm font-semibold text-gray-900">{project.client}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-semibold">RESULTS</p>
                    <p className="text-sm font-semibold text-green-600">{project.results}</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold text-sm group/link"
                >
                  View Project
                  <FaArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="mt-16 text-center">
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-105 transition-all font-semibold text-lg"
          >
            View All Projects
            <FaArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
