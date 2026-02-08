import ReviewCard from '@/components/cards/review-card'

const reviews = [
  {
    name: 'Ahmad Rizki',
    company: 'Tech Startup Indonesia',
    rating: 5,
    text: 'Tim AG PROJECT sangat profesional dan responsif. Hasil akhirnya melebihi ekspektasi saya!',
  },
  {
    name: 'Siti Nurhaliza',
    company: 'Fashion Brand',
    rating: 5,
    text: 'Pelayanan purna jual sangat baik. Sangat merekomendasikan AG PROJECT!',
  },
  {
    name: 'Budi Santoso',
    company: 'Digital Agency',
    rating: 5,
    text: 'Kualitas kode mereka sangat baik dan mudah untuk di-maintain.',
  },
]

export default function ReviewsPage() {
  return (
    <main className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Client Reviews</h1>
          <p className="text-gray-600">Ulasan dari klien yang sudah bekerja sama dengan freelancer kami</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </div>
      </div>
    </main>
  )
}
