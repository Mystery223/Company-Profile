import Link from 'next/link'
import { FaCheckCircle, FaArrowRight, FaStar } from 'react-icons/fa'

const serviceDetails = {
  'web-development': {
    title: 'Web Development',
    description: 'Build powerful, scalable web applications using modern technologies and best practices.',
    price: '$2,000 - $15,000',
    timeline: '2-8 weeks',
    color: 'from-purple-600 to-purple-700',
    hero: 'Custom websites and web applications',
    features: [
      'Responsive design for all devices',
      'Fast loading and optimized performance',
      'Secure and maintainable code',
      'Integration with third-party APIs',
      'Database design and optimization',
      'SEO-friendly architecture',
      'Mobile app support',
      'Real-time features',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'GraphQL', 'Docker'],
    process: [
      { step: 1, title: 'Requirements & Discovery', desc: 'We understand your needs and goals' },
      { step: 2, title: 'Design & Architecture', desc: 'Plan the technical structure' },
      { step: 3, title: 'Development', desc: 'Build with clean, scalable code' },
      { step: 4, title: 'Testing & QA', desc: 'Rigorous testing for quality' },
      { step: 5, title: 'Deployment', desc: 'Launch to production' },
    ],
    stats: [
      { label: 'Projects Completed', value: '250+' },
      { label: 'Avg Team Size', value: '3-5' },
      { label: 'Avg Satisfaction', value: '98%' },
      { label: 'Avg Timeline', value: '4.5 weeks' },
    ],
    caseStudies: [
      {
        title: 'SaaS Dashboard Rebuild',
        client: 'Tech Startup',
        result: '40% faster performance',
        tags: ['React', 'Next.js', 'PostgreSQL'],
      },
      {
        title: 'E-Commerce Platform',
        client: 'Fashion Brand',
        result: '$500K annual revenue increase',
        tags: ['Next.js', 'Stripe', 'MongoDB'],
      },
    ],
  },
  'ui-ux-design': {
    title: 'UI/UX Design',
    description: 'Create stunning user experiences that convert visitors into customers.',
    price: '$1,500 - $10,000',
    timeline: '3-6 weeks',
    color: 'from-red-600 to-red-700',
    hero: 'Beautiful and intuitive user interfaces',
    features: [
      'User research and persona development',
      'Wireframing and prototyping',
      'Visual design and branding',
      'Interaction design',
      'Usability testing',
      'A/B testing and optimization',
      'Design systems',
      'Accessibility compliance',
    ],
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping Tools', 'User Testing', 'Design Systems', 'Analytics'],
    process: [
      { step: 1, title: 'User Research', desc: 'Understand your audience' },
      { step: 2, title: 'Wireframing', desc: 'Plan user flows and layouts' },
      { step: 3, title: 'Visual Design', desc: 'Create beautiful mockups' },
      { step: 4, title: 'Prototyping', desc: 'Interactive prototypes for testing' },
      { step: 5, title: 'Handoff', desc: 'Design specs for development' },
    ],
    stats: [
      { label: 'Designs Created', value: '400+' },
      { label: 'Users Tested', value: '10,000+' },
      { label: 'Conversion Lift', value: '25% avg' },
      { label: 'Design Tools', value: '5+' },
    ],
    caseStudies: [
      {
        title: 'B2B Platform Redesign',
        client: 'Enterprise SaaS',
        result: '35% improvement in user engagement',
        tags: ['Figma', 'User Testing', 'Design System'],
      },
      {
        title: 'Mobile App Design',
        client: 'Fintech Startup',
        result: '4.8 star app store rating',
        tags: ['Prototyping', 'Interaction Design', 'iOS/Android'],
      },
    ],
  },
  ecommerce: {
    title: 'E-Commerce Solutions',
    description: 'Launch and scale your online business with our comprehensive e-commerce solutions.',
    price: '$3,000 - $20,000',
    timeline: '4-10 weeks',
    color: 'from-blue-600 to-blue-700',
    hero: 'Complete online store setup and management',
    features: [
      'Store design and setup',
      'Product catalog management',
      'Payment gateway integration',
      'Inventory management',
      'Order tracking system',
      'Marketing automation',
      'Analytics and reporting',
      'Shipping integration',
    ],
    technologies: ['Shopify', 'WooCommerce', 'Magento', 'Custom Builds', 'Stripe', 'PayPal', 'Analytics'],
    process: [
      { step: 1, title: 'Store Planning', desc: 'Define products and strategy' },
      { step: 2, title: 'Setup & Customization', desc: 'Configure store and theme' },
      { step: 3, title: 'Integration', desc: 'Connect payment and shipping' },
      { step: 4, title: 'Content & Launch', desc: 'Upload products and go live' },
      { step: 5, title: 'Optimization', desc: 'Improve sales and conversion' },
    ],
    stats: [
      { label: 'Stores Launched', value: '180+' },
      { label: 'Avg Revenue/Year', value: '$500K' },
      { label: 'Uptime Guarantee', value: '99.9%' },
      { label: 'Integration Options', value: '20+' },
    ],
    caseStudies: [
      {
        title: 'Multi-Vendor Marketplace',
        client: 'E-Commerce Network',
        result: '$2M+ annual GMV',
        tags: ['Custom Build', 'Multi-vendor', 'Analytics'],
      },
      {
        title: 'Product Store Migration',
        client: 'Lifestyle Brand',
        result: '3x inventory turnover',
        tags: ['Shopify', 'Inventory', 'Marketing Automation'],
      },
    ],
  },
  'custom-development': {
    title: 'Custom Development',
    description: 'Get bespoke software engineered specifically for your business requirements.',
    price: '$5,000 - $50,000+',
    timeline: '6-16 weeks',
    color: 'from-amber-600 to-amber-700',
    hero: 'Tailored solutions for unique needs',
    features: [
      'Architecture design',
      'Full-stack development',
      'Cloud infrastructure',
      'DevOps and deployment',
      'Performance optimization',
      'Security hardening',
      'Scalability planning',
      'Maintenance and support',
    ],
    technologies: ['AWS', 'Docker', 'Kubernetes', 'GraphQL', 'Microservices', 'MongoDB', 'PostgreSQL', 'Redis'],
    process: [
      { step: 1, title: 'Discovery & Analysis', desc: 'Deep dive into requirements' },
      { step: 2, title: 'Architecture Design', desc: 'Plan scalable systems' },
      { step: 3, title: 'Development', desc: 'Build with enterprise standards' },
      { step: 4, title: 'Infrastructure', desc: 'Deploy to cloud' },
      { step: 5, title: 'Support', desc: 'Ongoing maintenance' },
    ],
    stats: [
      { label: 'Complex Projects', value: '95+' },
      { label: 'Team Size', value: '5-10' },
      { label: 'System Uptime', value: '99.99%' },
      { label: 'Tech Stack', value: '15+' },
    ],
    caseStudies: [
      {
        title: 'Real-time Analytics Platform',
        client: 'Data Analytics Co',
        result: 'Processes 1M events/day',
        tags: ['Microservices', 'Real-time', 'Big Data'],
      },
      {
        title: 'Distributed System Rebuild',
        client: 'Enterprise Corp',
        result: '70% cost reduction',
        tags: ['Kubernetes', 'DevOps', 'Optimization'],
      },
    ],
  },
}

// Get service by ID - in production, this would validate the ID
function getService(id: string) {
  return serviceDetails[id as keyof typeof serviceDetails] || serviceDetails['web-development']
}

export default function ServiceDetailPage({ params }: { params: { serviceId: string } }) {
  const service = getService(params.serviceId)

  return (
    <>
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className={`relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br ${service.color} text-white overflow-hidden`}>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -ml-48 -mb-48"></div>
          </div>
          <div className="max-w-7xl mx-auto relative z-10 space-y-6">
            <Link href="/services" className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors">
              <FaArrowRight className="w-4 h-4 rotate-180" />
              Back to Services
            </Link>
            <h1 className="text-5xl sm:text-6xl font-bold">{service.title}</h1>
            <p className="text-2xl text-white/90 max-w-3xl">{service.description}</p>
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <div>
                <p className="text-white/80 text-sm">Starting Price</p>
                <p className="text-3xl font-bold">{service.price}</p>
              </div>
              <div>
                <p className="text-white/80 text-sm">Typical Timeline</p>
                <p className="text-3xl font-bold">{service.timeline}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Bar */}
        <section className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between flex-wrap gap-4">
            <h3 className="text-lg font-semibold text-gray-900">Ready to get started?</h3>
            <Link
              href="/register?role=client"
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all font-semibold"
            >
              Hire an Expert
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">What{`'`}s Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-lg border border-gray-200">
                  <FaCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {service.process.map((p, i) => (
                <div key={i} className="relative">
                  <div className="bg-white border-2 border-purple-600 rounded-lg p-6 text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                      {p.step}
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{p.title}</h3>
                    <p className="text-gray-600 text-sm">{p.desc}</p>
                  </div>
                  {i < service.process.length - 1 && (
                    <div className="hidden md:block absolute top-12 -right-6 w-12 h-1 bg-gradient-to-r from-purple-600 to-blue-600"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-blue-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Track Record</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {service.stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </p>
                  <p className="text-gray-700 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Case Studies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.caseStudies.map((study, i) => (
                <div key={i} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-2 mb-4 text-yellow-500">
                    {[...Array(5)].map((_, j) => (
                      <FaStar key={j} className="w-4 h-4" />
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{study.title}</h3>
                  <p className="text-gray-600 mb-4">Client: {study.client}</p>
                  <p className="text-lg font-semibold text-green-600 mb-4">Result: {study.result}</p>
                  <div className="flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-white text-gray-700 rounded-full text-xs font-medium border border-gray-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Technologies We Use</h2>
            <div className="flex flex-wrap gap-3">
              {service.technologies.map((tech) => (
                <div
                  key={tech}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:border-purple-600 hover:text-purple-600 transition-colors"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold">Ready to Transform Your Project?</h2>
            <p className="text-xl text-white/90">
              Get started with one of our expert freelancers today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register?role=client"
                className="px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg"
              >
                Hire Now
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors font-semibold text-lg"
              >
                Back to Services
              </Link>
            </div>
          </div>
        </section>
      </main>

    </>
  )
}
