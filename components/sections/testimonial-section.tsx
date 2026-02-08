'use client'

import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'

const testimonials = [
  {
    name: 'Ahmad Rizki',
    company: 'Tech Startup Indonesia',
    text: 'Tim AG PROJECT sangat profesional dan responsif. Mereka berhasil mengubah visi saya menjadi platform e-commerce yang luar biasa dalam waktu singkat. Hasil akhirnya melebihi ekspektasi saya!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  },
  {
    name: 'Siti Nurhaliza',
    company: 'Fashion Brand',
    text: 'Pelayanan purna jual mereka sangat baik. Ketika ada kendala, mereka cepat merespons dan memberikan solusi terbaik. Sangat merekomendasikan AG PROJECT!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
  },
  {
    name: 'Budi Santoso',
    company: 'Digital Agency',
    text: 'Kualitas kode mereka sangat baik dan mudah untuk di-maintain. Dokumentasi yang lengkap membuat saya bisa melanjutkan pengembangan dengan mudah.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=100&h=100&fit=crop'
  },
]

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Apa Kata Klien Kami
          </h2>
          <p className="text-xl text-gray-400">
            Kepuasan klien adalah prioritas utama kami
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 rounded-xl p-8 border border-gray-700"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 mr-4 flex-shrink-0" />
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
