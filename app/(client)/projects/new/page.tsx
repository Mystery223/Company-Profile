'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

type Step = 1 | 2 | 3 | 4 | 5

const steps = [
  { number: 1, title: 'Project Type' },
  { number: 2, title: 'Details' },
  { number: 3, title: 'Requirements' },
  { number: 4, title: 'Timeline' },
  { number: 5, title: 'Review' }
]

export default function CreateProjectPage() {
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    serviceType: '',
    package: 'STANDARD',
    budget: '',
    deadline: '',
    requirements: [] as string[]
  })

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep((currentStep + 1) as Step)
  }

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep((currentStep - 1) as Step)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link href="/client/dashboard" className="text-blue-600 hover:text-blue-700 font-medium mb-4 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Create New Project</h1>
          <p className="text-gray-600">Jelaskan proyek Anda dan temukan freelancer terbaik</p>
        </motion.div>

        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex justify-between mb-8">
            {steps.map((step, idx) => (
              <div key={step.number} className="flex-1">
                <div className="flex items-center" style={{ position: 'relative' }}>
                  <motion.div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                      currentStep >= step.number
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-300 text-gray-700'
                    }`}
                    animate={{ scale: currentStep === step.number ? 1.1 : 1 }}
                  >
                    {step.number}
                  </motion.div>
                  {idx < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-2 transition-all ${
                        currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>
                <p className="text-sm text-gray-600 mt-2 text-center">{step.title}</p>
              </div>
            ))}
          </div>

          {/* Form Content */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Pilih Tipe Proyek</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { value: 'LANDING_PAGE', label: 'Landing Page', description: 'Website penyajian bisnis' },
                    { value: 'ECOMMERCE', label: 'E-commerce', description: 'Platform belanja online' },
                    { value: 'DASHBOARD', label: 'Dashboard', description: 'Sistem manajemen data' },
                    { value: 'CUSTOM', label: 'Custom Project', description: 'Proyek khusus' }
                  ].map((type) => (
                    <label
                      key={type.value}
                      className={`p-6 border-2 rounded-lg cursor-pointer transition ${
                        formData.serviceType === type.value
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="serviceType"
                        value={type.value}
                        checked={formData.serviceType === type.value}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-4 h-4"
                      />
                      <p className="font-bold text-gray-900 mt-2">{type.label}</p>
                      <p className="text-sm text-gray-600">{type.description}</p>
                    </label>
                  ))}
                </div>

                {/* Package Selection */}
                <div className="mt-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Pilih Package</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { value: 'BASIC', label: 'Basic', price: '$300 - $999' },
                      { value: 'STANDARD', label: 'Standard', price: '$1000 - $3000' },
                      { value: 'PREMIUM', label: 'Premium', price: '$3000+' }
                    ].map((pkg) => (
                      <label
                        key={pkg.value}
                        className={`p-6 border-2 rounded-lg cursor-pointer transition text-center ${
                          formData.package === pkg.value
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="package"
                          value={pkg.value}
                          checked={formData.package === pkg.value}
                          onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                          className="w-4 h-4"
                        />
                        <p className="font-bold text-gray-900 mt-2">{pkg.label}</p>
                        <p className="text-sm text-gray-600">{pkg.price}</p>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Details</h2>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Project Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. E-commerce Platform Development"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Project Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Jelaskan detail proyek Anda..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
                <div className="p-6 border-2 border-dashed border-gray-300 rounded-lg text-center">
                  <p className="text-gray-600 mb-2">📄 Upload berkas (PDF, DOCX, ZIP)</p>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Choose File
                  </button>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Timeline & Budget</h2>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Range</label>
                  <input
                    type="text"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="e.g. $2000 - $5000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Expected Deadline</label>
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Review & Submit</h2>
                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                  <div className="pb-4 border-b border-gray-200">
                    <p className="text-sm text-gray-600">Project Title</p>
                    <p className="font-bold text-gray-900">{formData.title || '—'}</p>
                  </div>
                  <div className="pb-4 border-b border-gray-200">
                    <p className="text-sm text-gray-600">Service Type</p>
                    <p className="font-bold text-gray-900">{formData.serviceType || '—'}</p>
                  </div>
                  <div className="pb-4 border-b border-gray-200">
                    <p className="text-sm text-gray-600">Budget</p>
                    <p className="font-bold text-gray-900">{formData.budget || '—'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Deadline</p>
                    <p className="font-bold text-gray-900">{formData.deadline || '—'}</p>
                  </div>
                </div>
                <label className="flex items-center">
                  <input type="checkbox" className="w-4 h-4" />
                  <span className="ml-2 text-gray-700">Saya setuju dengan Terms & Conditions</span>
                </label>
              </div>
            )}
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrev}
              disabled={currentStep === 1}
              className="px-6 py-3 border border-gray-300 text-gray-700 font-bold rounded-lg hover:border-gray-400 transition disabled:opacity-50"
            >
              Previous
            </button>
            {currentStep === 5 ? (
              <button className="px-6 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition">
                Submit Project
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
