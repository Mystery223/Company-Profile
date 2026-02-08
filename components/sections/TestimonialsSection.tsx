'use client'

import { FaStar } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Startup Founder',
    company: 'TechStart Inc',
    image: '👩‍💼',
    rating: 5,
    text: 'AG PROJECT helped us find the perfect developer for our MVP. The quality and professionalism exceeded our expectations. We\'ve already hired 3 more freelancers from the platform!',
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager',
    company: 'Digital Solutions Co',
    image: '👨‍💼',
    rating: 5,
    text: 'The platform is incredibly user-friendly. Finding, vetting, and collaborating with freelancers has never been easier. Great value for money and excellent customer support.',
  },
  {
    name: 'Emma Williams',
    role: 'Freelance Designer',
    company: 'Independent',
    image: '👩‍🎨',
    rating: 5,
    text: 'As a freelancer, AG PROJECT has been transformative for my business. I get quality leads consistently, the payment system is secure, and the platform takes care of all the admin work.',
  },
  {
    name: 'David Martinez',
    role: 'E-Commerce Manager',
    company: 'Online Retail Plus',
    image: '👨‍💻',
    rating: 5,
    text: 'We\'ve completed 15+ successful projects through AG PROJECT. The milestone-based payment system gives us peace of mind, and the freelancers take their work seriously.',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Loved by Clients & Freelancers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what our community says about their experience with AG PROJECT
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-200 hover:border-purple-400"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                &quot;{testimonial.text}&quot;
              </p>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { value: '4.9/5', label: 'Average Rating' },
            { value: '2500+', label: 'Completed Projects' },
            { value: '98%', label: 'Client Satisfaction' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 text-center border border-gray-200 hover:border-purple-400 transition-colors"
            >
              <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
