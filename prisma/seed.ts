import 'dotenv/config'
import { Client } from 'pg'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'

// Ensure DATABASE_URL is available
if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL environment variable is not set')
  console.log('Make sure .env.local or .env file contains DATABASE_URL')
  process.exit(1)
}

// Create PostgreSQL client and adapter
const client = new Client({
  connectionString: process.env.DATABASE_URL,
})
const adapter = new PrismaPg(client)

// Create Prisma Client with adapter
const prisma = new PrismaClient({ adapter })

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@example.com'
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'password123'

  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } })
  if (!existingAdmin) {
    const hashed = await bcrypt.hash(adminPassword, 10)
    const admin = await prisma.user.create({
      data: {
        name: 'Admin',
        email: adminEmail,
        password: hashed,
        role: 'ADMIN',
        status: 'ACTIVE',
      },
    })
    console.log('Created admin user:', admin.email)
  }

  const demoClientEmail = 'client@demo.com'
  const demoClient = await prisma.user.upsert({
    where: { email: demoClientEmail },
    update: {},
    create: {
      name: 'Demo Client',
      email: demoClientEmail,
      password: await bcrypt.hash('client123', 10),
      role: 'CLIENT',
      status: 'ACTIVE',
    },
  })

  const demoFreelancerEmail = 'freelancer@demo.com'
  const demoFreelancer = await prisma.user.upsert({
    where: { email: demoFreelancerEmail },
    update: {},
    create: {
      name: 'Demo Freelancer',
      email: demoFreelancerEmail,
      password: await bcrypt.hash('freelancer123', 10),
      role: 'FREELANCER',
      status: 'ACTIVE',
      freelancerProfile: {
        create: {
          bio: 'Full-stack developer with 6+ years experience.',
          skills: ['React', 'Next.js', 'Node.js'],
          hourlyRate: 25,
          availability: 'FULL_TIME',
          portfolioUrl: 'https://example.com',
          yearsExperience: 6,
          status: 'APPROVED',
        },
      },
    },
  })

  const project = await prisma.project.upsert({
    where: { id: 'demo-project-1' },
    update: {},
    create: {
      id: 'demo-project-1',
      title: 'Demo E-commerce Platform',
      description: 'Demo project for preview environment.',
      serviceType: 'ECOMMERCE',
      package: 'STANDARD',
      budget: 2500,
      status: 'IN_PROGRESS',
      priority: 'NORMAL',
      expectedStartDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      clientId: demoClient.id,
      freelancerId: demoFreelancer.id,
      milestones: {
        create: [
          {
            title: 'UI/UX Design',
            description: 'Design mockups and user flow.',
            amount: 800,
            status: 'IN_PROGRESS',
            dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
          },
          {
            title: 'Frontend Development',
            description: 'Implement core UI screens.',
            amount: 900,
            status: 'PENDING',
            dueDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000),
          },
        ],
      },
    },
  })

  console.log('Demo project ready:', project.id)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
