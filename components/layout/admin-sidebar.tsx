'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import {
  FiHome,
  FiFileText,
  FiUsers,
  FiDollarSign,
  FiMessageSquare,
  FiSettings,
  FiLogOut,
  FiBarChart3,
} from 'react-icons/fi'
import { cn } from '@/lib/utils'

const adminMenuItems = [
  {
    title: 'Dashboard',
    icon: FiHome,
    href: '/admin/dashboard',
  },
  {
    title: 'Projects',
    icon: FiFileText,
    href: '/admin/projects',
  },
  {
    title: 'Freelancers',
    icon: FiUsers,
    href: '/admin/freelancers',
    submenu: [
      { title: 'All Freelancers', href: '/admin/freelancers' },
      { title: 'Applications', href: '/admin/freelancers/applications' },
    ],
  },
  {
    title: 'Clients',
    icon: FiUsers,
    href: '/admin/clients',
  },
  {
    title: 'Reviews',
    icon: FiMessageSquare,
    href: '/admin/reviews',
  },
  {
    title: 'Payments',
    icon: FiDollarSign,
    href: '/admin/payments',
    submenu: [
      { title: 'Invoices', href: '/admin/payments/invoices' },
      { title: 'Withdrawals', href: '/admin/payments/withdrawals' },
    ],
  },
  {
    title: 'Analytics',
    icon: FiBarChart3,
    href: '/admin/analytics',
  },
  {
    title: 'Settings',
    icon: FiSettings,
    href: '/admin/settings',
  },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()

  return (
    <aside className="w-64 flex flex-col bg-white border-r border-gray-200 overflow-y-auto">
      {/* Logo / Branding */}
      <div className="flex items-center gap-3 p-6 border-b border-gray-200">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-600">
          <span className="text-white font-bold text-lg">AG</span>
        </div>
        <div>
          <h1 className="text-base font-bold text-gray-900">AG PROJECT</h1>
          <p className="text-xs text-gray-500">Admin Panel</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {adminMenuItems.map((item) => {
          const IconComponent = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')

          return (
            <div key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                )}
              >
                <IconComponent className="w-5 h-5" />
                <span>{item.title}</span>
              </Link>

              {/* Submenu */}
              {item.submenu && isActive && (
                <div className="ml-8 mt-2 space-y-1">
                  {item.submenu.map((subitem) => (
                    <Link
                      key={subitem.href}
                      href={subitem.href}
                      className={cn(
                        'block px-4 py-2 rounded-lg text-sm transition-colors',
                        pathname === subitem.href
                          ? 'bg-blue-50 text-blue-600 font-semibold'
                          : 'text-gray-600 hover:bg-gray-50'
                      )}
                    >
                      {subitem.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-gray-200 p-4 space-y-4">
        <div className="flex items-center gap-3 px-4 py-2">
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              {session?.user?.name?.charAt(0) || 'A'}
            </span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">
              {session?.user?.name || 'Admin'}
            </p>
            <p className="text-xs text-gray-500">{session?.user?.email}</p>
          </div>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
        >
          <FiLogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}
