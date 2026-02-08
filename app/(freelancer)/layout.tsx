'use client'

import React from 'react'
import Link from 'next/link'
import { FiHome, FiBriefcase, FiUser, FiLogOut, FiMenu, FiX, FiGrid, FiDollarSign, FiSend } from 'react-icons/fi'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface FreelancerLayoutProps {
  children: React.ReactNode
}

export default function FreelancerLayout({ children }: FreelancerLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menuItems = [
    { icon: FiHome, label: 'Dashboard', href: '/freelancer/dashboard' },
    { icon: FiGrid, label: 'Project Board', href: '/freelancer/board' },
    { icon: FiBriefcase, label: 'My Projects', href: '/freelancer/projects' },
    { icon: FiDollarSign, label: 'Earnings', href: '/freelancer/earnings' },
    { icon: FiSend, label: 'Withdrawals', href: '/freelancer/withdrawal' },
    { icon: FiUser, label: 'Profile', href: '/freelancer/profile' },
    { icon: FiUser, label: 'Apply', href: '/freelancer/apply' },
  ]

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <motion.div
        className={`fixed md:relative w-64 h-screen bg-gray-900 text-white z-50 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold">AG PROJECT</h1>
          <p className="text-gray-400 text-sm">Freelancer Portal</p>
        </div>

        <nav className="p-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition"
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition text-red-400">
            <FiLogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </motion.div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white shadow-sm p-6 flex items-center justify-between md:justify-end">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden text-gray-700"
          >
            {sidebarOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold text-gray-900">Jane Smith</p>
              <p className="text-sm text-gray-600">Freelancer</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-purple-600" />
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
