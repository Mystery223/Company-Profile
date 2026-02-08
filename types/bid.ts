export type BidStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED'

export interface Bid {
  id: string
  projectId: string
  freelancerId: string
  proposedPrice: number
  estimatedDays: number
  coverLetter: string
  status: BidStatus
  createdAt: string
}
