import Link from 'next/link'
import Image from 'next/image'

const portfolioItems = [
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1460925895917-abesda938c28?w=800&h=500&fit=crop',
    client: 'Tech Startup',
    summary: 'Platform belanja online dengan fitur pembayaran aman dan dashboard admin.',
  },
  {
    id: 'saas-dashboard',
    title: 'SaaS Dashboard',
    category: 'Dashboard',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    client: 'Analytics Inc',
    summary: 'Dashboard analitik realtime untuk monitoring kinerja bisnis.',
  },
  {
    id: 'corporate-website',
    title: 'Corporate Website',
    category: 'Landing Page',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
    client: 'Fortune 500',
    summary: 'Website perusahaan modern dengan SEO dan performa tinggi.',
  },
  {
    id: 'mobile-app',
    title: 'Mobile App',
    category: 'Custom Project',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop',
    client: 'Fintech Corp',
    summary: 'Aplikasi mobile untuk layanan finansial dengan keamanan berlapis.',
  },
  {
    id: 'market-place',
    title: 'Market Place',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1563013544-dbb5fb4767d3?w=800&h=500&fit=crop',
    client: 'Online Seller',
    summary: 'Marketplace multi-vendor dengan sistem escrow.',
  },
  {
    id: 'cms-platform',
    title: 'CMS Platform',
    category: 'Dashboard',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop',
    client: 'Media Company',
    summary: 'CMS custom untuk editorial dengan workflow approval.',
  },
]

export default function PortfolioPage() {
  return (
    <main className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Portfolio</h1>
          <p className="text-lg text-gray-600">Kumpulan proyek terbaik yang telah kami selesaikan.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <Link
              key={item.id}
              href={`/portfolio/${item.id}`}
              className="group rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="relative h-56 bg-gray-200">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 space-y-2">
                <p className="text-sm font-semibold text-blue-600">{item.category}</p>
                <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.summary}</p>
                <p className="text-xs text-gray-500">Client: {item.client}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
