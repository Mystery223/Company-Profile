import Link from 'next/link'
import { FaArrowRight, FaCheckCircle, FaCode, FaPalette, FaChartBar, FaBolt } from 'react-icons/fa'

const services = [
  {
    id: 'web-development',
    title: 'Web Development',
    shortDesc: 'Custom websites and web applications',
    icon: FaCode,
    description: 'Build powerful, scalable web applications using modern technologies and best practices.',
    features: [
      'Responsive design for all devices',
      'Fast loading and optimized performance',
      'Secure and maintainable code',
      'Integration with third-party APIs',
      'Database design and optimization',
      'SEO-friendly architecture',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB'],
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDesc: 'Beautiful and intuitive user interfaces',
    icon: FaPalette,
    description: 'Create stunning user experiences that convert visitors into customers.',
    features: [
      'User research and persona development',
      'Wireframing and prototyping',
      'Visual design and branding',
      'Interaction design',
      'Usability testing',
      'A/B testing and optimization',
    ],
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Testing', 'Design Systems'],
    color: 'from-red-500 to-red-600',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Solutions',
    shortDesc: 'Complete online store setup',
    icon: FaChartBar,
    description: 'Launch and scale your online business with our comprehensive e-commerce solutions.',
    features: [
      'Store design and setup',
      'Product catalog management',
      'Payment gateway integration',
      'Inventory management',
      'Order tracking system',
      'Marketing automation',
    ],
    technologies: ['Shopify', 'WooCommerce', 'Magento', 'Custom Builds', 'Payment APIs', 'Analytics'],
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'custom-development',
    title: 'Custom Development',
    shortDesc: 'Tailored solutions for unique needs',
    icon: FaBolt,
    description: 'Get bespoke software engineered specifically for your business requirements.',
    features: [
      'Architecture design',
      'Full-stack development',
      'Cloud infrastructure',
      'DevOps and deployment',
      'Performance optimization',
      'Security hardening',
    ],
    technologies: ['AWS', 'Docker', 'Kubernetes', 'GraphQL', 'Microservices', 'Complex Systems'],
    color: 'from-amber-500 to-amber-600',
  },
]

export default function ServicesPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-white to-blue-50">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Our Services
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl">
                Industry-leading solutions across all service categories
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-200 hover:border-purple-400 transition-all duration-300 cursor-pointer block"
                  >
                    {/* Header */}
                    <div className={`bg-gradient-to-r ${service.color} p-8 text-white`}>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Icon className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-bold">{service.title}</h2>
                      </div>
                      <p className="text-white/90">{service.description}</p>
                    </div>

                    {/* Content */}
                    <div className="p-8 space-y-6">
                      {/* Features */}
                      <div>
                        <h3 className="font-bold text-gray-900 mb-3">Key Features</h3>
                        <ul className="space-y-2">
                          {service.features.slice(0, 3).map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-gray-600">
                              <FaCheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h3 className="font-bold text-gray-900 mb-3">Technologies</h3>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                          {service.technologies.length > 3 && (
                            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                              +{service.technologies.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="flex items-center gap-2 text-purple-600 font-semibold group-hover:gap-3 transition-all">
                        Learn More
                        <FaArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* FAQ / Contact CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-50 to-blue-50">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-gray-900">
              Need a Custom Service?
            </h2>
            <p className="text-xl text-gray-600">
              We{`'`}re flexible and can tailor our services to match your unique requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register?role=client"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all font-semibold text-lg"
              >
                Start a Project
              </Link>
              <Link
                href="#"
                className="px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-lg hover:border-purple-600 hover:text-purple-600 transition-colors font-semibold text-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>

    </>
  )
}
