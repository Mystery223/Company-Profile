'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { FaArrowLeft, FaComment } from 'react-icons/fa'
import { clientProjects } from '@/lib/mock/client-projects'
import ProjectTabs from '@/components/client/project-tabs'
import { usePusher } from '@/hooks/usePusher'

export default function ProjectMessagesPage({ params }: { params: { projectId: string } }) {
  const project = useMemo(
    () => clientProjects.find((p) => p.id === params.projectId) || clientProjects[0],
    [params.projectId]
  )
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState(project.messages)

  usePusher(`private-project-${project.id}`, 'new-message', (data: any) => {
    setMessages((prev) => [
      ...prev,
      {
        id: data.id,
        author: data.sender?.name || 'Unknown',
        avatar: '💬',
        content: data.content,
        timestamp: 'Just now',
      },
    ])
  })

  const sendMessage = async () => {
    if (!content.trim()) return
    try {
      setLoading(true)
      setError('')
      const res = await fetch(`/api/projects/${project.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data?.error || 'Failed to send message')
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `local-${Date.now()}`,
          author: 'You',
          avatar: '👨‍💼',
          content,
          timestamp: 'Just now',
        },
      ])
      setContent('')
    } catch (err: any) {
      setError(err.message || 'Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/client/projects"
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
          >
            <FaArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProjectTabs projectId={project.id} active="messages" />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <FaComment className="w-5 h-5" />
            Messages
          </h2>

          <div className="space-y-4 mb-6">
            {messages.length === 0 && (
              <p className="text-sm text-gray-500">No messages yet.</p>
            )}
            {messages.map((message) => (
              <div key={message.id} className="flex gap-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-lg flex-shrink-0">
                  {message.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{message.author}</span>
                    <span className="text-xs text-gray-500">{message.timestamp}</span>
                  </div>
                  <p className="text-gray-700 bg-gray-50 rounded-lg p-4">{message.content}</p>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <div className="border-t border-gray-200 pt-6">
            <textarea
              placeholder="Write a message..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent resize-none"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
            <button
              className="mt-3 px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
              disabled={loading || !content.trim()}
              onClick={sendMessage}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
