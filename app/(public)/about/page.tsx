import Link from 'next/link'
import { FaCheckCircle, FaUsers, FaLightbulb, FaGlobeAmericas } from 'react-icons/fa'

const values = [
  {
    icon: FaCheckCircle,
    title: 'Quality First',
    description: 'We ensure every project meets the highest standards of excellence and professionalism.',
  },
  {
    icon: FaUsers,
    title: 'Community Driven',
    description: 'Our platform thrives on the collaboration and support of our global community.',
  },
  {
    icon: FaLightbulb,
    title: 'Innovation',
    description: 'We constantly improve and introduce new features to serve our users better.',
  },
  {
    icon: FaGlobeAmericas,
    title: 'Global Reach',
    description: 'Connect with talent and opportunities from anywhere in the world.',
  },
]

const team = [
  {
    name: 'Alex Johnson',
    role: 'Founder & CEO',
    image: '👨‍💼',
    bio: 'Visionary leader with 15+ years in tech and freelance industry',
  },
  {
    name: 'Sarah Chen',
    role: 'CTO',
    image: '👩‍💻',
    bio: 'Full-stack engineer passionate about scalable solutions',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Head of Community',
    image: '👨‍🤝‍👨',
    bio: 'Community builder committed to user success and satisfaction',
  },
  {
    name: 'Emma Williams',
    role: 'Lead Designer',
    image: '👩‍🎨',
    bio: 'UX/UI expert creating beautiful and intuitive experiences',
  },
]

export default function AboutPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-white to-blue-50">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                About AG PROJECT
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl">
                We{`'`}re building the world{`'`}s most trusted platform for connecting businesses with talented freelancers.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    To empower millions of freelancers and businesses worldwide by creating a transparent, secure, and innovative platform that bridges talent with opportunity. We believe that great work should be accessible to everyone, regardless of geographic boundaries.
                  </p>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    A world where organizations easily find highly skilled professionals for their projects, and talented individuals have unlimited opportunities to build thriving careers doing meaningful work they love.
                  </p>
                </div>
              </div>
              <div className="relative hidden md:block">
                <div className="w-full aspect-square bg-gradient-to-br from-purple-300/30 to-blue-300/30 rounded-2xl flex items-center justify-center text-9xl">
                  🎯
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl font-bold text-gray-900">Our Core Values</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                These principles guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow space-y-4"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl font-bold text-gray-900">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Passionate professionals dedicated to your success
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="h-48 bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center text-6xl">
                    {member.image}
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                    <p className="text-sm font-semibold text-purple-600">{member.role}</p>
                    <p className="text-sm text-gray-600">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Stats */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-white">
              <div className="space-y-2">
                <p className="text-4xl font-bold">2019</p>
                <p className="text-lg">Founded</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold">150+</p>
                <p className="text-lg">Team Members</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-bold">50+</p>
                <p className="text-lg">Countries Served</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-gray-900">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl text-gray-600">
              Whether you{`'`}re a business looking for talent or a freelancer ready to showcase your skills, AG PROJECT is the platform for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register?role=client"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all font-semibold text-lg"
              >
                Hire Talent
              </Link>
              <Link
                href="/register?role=freelancer"
                className="px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-lg hover:border-purple-600 hover:text-purple-600 transition-colors font-semibold text-lg"
              >
                Find Work
              </Link>
            </div>
          </div>
        </section>
      </main>

    </>
  )
}
