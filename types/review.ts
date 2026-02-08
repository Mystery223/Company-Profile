export interface Review {
  id: string
  projectId: string
  clientId: string
  freelancerId?: string | null
  overallRating: number
  communicationRating: number
  qualityRating: number
  timelinessRating: number
  testimonial: string
  wouldRecommend: boolean
  isPublished: boolean
  isFeatured: boolean
  createdAt: string
}
