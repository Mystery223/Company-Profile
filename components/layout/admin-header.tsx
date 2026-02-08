'use client'

import { useSession } from 'next-auth/react'
import { FiBell, FiSearch, FiChevronDown } from 'react-icons/fi'
import { useState } from 'react'

export default function AdminHeader() {
  const { data: session } = useSession()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search projects, users, invoices..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6 ml-auto">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FiBell className="w-5 h-5" />
            {/* Notification Badge */}
            <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-10">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                <div className="p-4 hover:bg-gray-50 border-b border-gray-100 cursor-pointer">
                  <p className="text-sm font-semibold text-gray-900">New project submitted</p>
                  <p className="text-xs text-gray-500 mt-1">Project ID: PRJ-001 - 5 minutes ago</p>
                </div>
                <div className="p-4 hover:bg-gray-50 border-b border-gray-100 cursor-pointer">
                  <p className="text-sm font-semibold text-gray-900">Freelancer application received</p>
                  <p className="text-xs text-gray-500 mt-1">John Doe - 2 hours ago</p>
                </div>
                <div className="p-4 hover:bg-gray-50 cursor-pointer">
                  <p className="text-sm font-semibold text-gray-900">Payment received</p>
                  <p className="text-xs text-gray-500 mt-1">Invoice INV-001 - 1 day ago</p>
                </div>
              </div>
              <div className="p-3 border-t border-gray-200 text-center">
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
                  View All
                </a>
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="relative flex items-center gap-3 pl-6 border-l border-gray-200">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">
              {session?.user?.name || 'Admin'}
            </p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>

          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="ml-2 p-1 text-gray-400 hover:text-gray-600"
          >
            <FiChevronDown className="w-5 h-5" />
          </button>

          {/* User Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 mt-52 w-48 bg-white rounded-lg shadow-lg z-10">
              <div className="p-4 border-b border-gray-200">
                <p className="text-sm font-semibold text-gray-900">{session?.user?.email}</p>
              </div>
              <a
                href="/admin/settings"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                Settings
              </a>
              <a
                href="/admin/profile"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                Profile
              </a>
              <button
                onClick={() => {}}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
