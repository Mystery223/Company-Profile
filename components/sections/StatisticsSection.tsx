'use client'

const statistics = [
  {
    value: '500+',
    label: 'Active Freelancers',
    description: 'Skilled professionals across all industries',
    icon: '👥',
  },
  {
    value: '2500+',
    label: 'Completed Projects',
    description: 'Successfully delivered projects worldwide',
    icon: '✅',
  },
  {
    value: '$5M+',
    label: 'Total Project Value',
    description: 'Transactions completed on our platform',
    icon: '💰',
  },
  {
    value: '98%',
    label: 'Client Satisfaction',
    description: 'Average rating from project completions',
    icon: '⭐',
  },
]

export default function StatisticsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            By The Numbers
          </h2>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Join thousands of successful clients and freelancers on AG PROJECT
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((stat, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card background with border */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl group-hover:border-white/40 group-hover:bg-white/15 transition-all duration-300" />

              {/* Card content */}
              <div className="relative p-8 text-center space-y-4">
                {/* Icon */}
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>

                {/* Value */}
                <div className="space-y-2">
                  <p className="text-4xl sm:text-5xl font-bold text-white">
                    {stat.value}
                  </p>
                </div>

                {/* Label */}
                <h3 className="text-lg font-bold text-white">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-sm text-purple-200 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-purple-200 mb-6">
            Ready to be part of this success story?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-purple-900 rounded-lg hover:bg-gray-100 transform hover:scale-105 transition-all font-semibold text-lg">
              Get Started Today
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all font-semibold text-lg">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
