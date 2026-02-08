import Image from 'next/image'
import Link from 'next/link'

const portfolioItems = [
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1460925895917-abesda938c28?w=1200&h=700&fit=crop',
    client: 'Tech Startup',
    description:
      'Platform belanja online lengkap dengan catalog, cart, payment gateway, dan dashboard admin untuk pengelolaan produk serta pesanan.',
    stack: ['Next.js', 'PostgreSQL', 'Stripe', 'Redis'],
    outcomes: ['+35% conversion', 'Checkout time -40%', '99.9% uptime'],
  },
  {
    id: 'saas-dashboard',
    title: 'SaaS Dashboard',
    category: 'Dashboard',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=700&fit=crop',
    client: 'Analytics Inc',
    description:
      'Dashboard analitik realtime dengan KPI utama, segmentasi pengguna, dan fitur export laporan.',
    stack: ['Next.js', 'Prisma', 'PostgreSQL', 'Chart.js'],
    outcomes: ['Reporting 5x lebih cepat', 'Adopsi user +60%'],
  },
  {
    id: 'corporate-website',
    title: 'Corporate Website',
    category: 'Landing Page',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=700&fit=crop',
    client: 'Fortune 500',
    description:
      'Website perusahaan dengan performa tinggi, SEO teroptimasi, dan CMS untuk tim marketing.',
    stack: ['Next.js', 'Headless CMS', 'Vercel'],
    outcomes: ['LCP < 2s', 'Organic traffic +48%'],
  },
  {
    id: 'mobile-app',
    title: 'Mobile App',
    category: 'Custom Project',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=700&fit=crop',
    client: 'Fintech Corp',
    description:
      'Aplikasi mobile untuk transaksi finansial dengan autentikasi multi-layer dan notifikasi realtime.',
    stack: ['React Native', 'Node.js', 'PostgreSQL'],
    outcomes: ['DAU +22%', 'Crash rate -70%'],
  },
  {
    id: 'market-place',
    title: 'Market Place',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1563013544-dbb5fb4767d3?w=1200&h=700&fit=crop',
    client: 'Online Seller',
    description:
      'Marketplace multi-vendor dengan escrow dan fitur dispute resolution untuk transaksi aman.',
    stack: ['Next.js', 'PostgreSQL', 'S3'],
    outcomes: ['GMV +30% QoQ'],
  },
  {
    id: 'cms-platform',
    title: 'CMS Platform',
    category: 'Dashboard',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=700&fit=crop',
    client: 'Media Company',
    description:
      'CMS custom dengan workflow editorial, approvals, dan multi-role access.',
    stack: ['Next.js', 'Prisma', 'PostgreSQL'],
    outcomes: ['Publishing time -50%'],
  },
]

export default function PortfolioDetailPage({ params }: { params: { projectId: string } }) {
  const project = portfolioItems.find((item) => item.id === params.projectId)

  if (!project) {
    return (
      <main className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Portfolio tidak ditemukan</h1>
          <p className="text-gray-600 mb-8">Silakan kembali ke daftar portfolio.</p>
          <Link
            href="/portfolio"
            className="inline-flex px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold"
          >
            Kembali ke Portfolio
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="py-16 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/portfolio" className="text-sm text-blue-600 font-semibold">
          ← Kembali ke Portfolio
        </Link>

        <div className="mt-6">
          <p className="text-sm uppercase tracking-widest text-gray-500">{project.category}</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2">{project.title}</h1>
          <p className="text-gray-600 mt-4">Client: {project.client}</p>
        </div>

        <div className="relative h-[420px] rounded-2xl overflow-hidden mt-8 bg-gray-200">
          <Image src={project.image} alt={project.title} fill className="object-cover" />
        </div>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Ringkasan Proyek</h2>
            <p className="text-gray-600 leading-relaxed">{project.description}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Teknologi</h2>
            <div className="flex flex-wrap gap-3">
              {project.stack.map((item) => (
                <span key={item} className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full">
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Hasil</h2>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
