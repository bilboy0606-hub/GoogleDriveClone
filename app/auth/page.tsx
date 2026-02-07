'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import AuthDialog from '@/components/AuthDialog'

export default function Home() {
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <AuthDialog
        isOpen={authOpen}
        onOpenChange={setAuthOpen}
        mode={authMode}
        onModeChange={setAuthMode}
      />

      {/* Header */}
      <header className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
            D
          </div>
          <span className="text-2xl font-bold text-gray-800">Drive</span>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => {
              setAuthMode('login')
              setAuthOpen(true)
            }}
          >
            Sign In
          </Button>
          <Button
            onClick={() => {
              setAuthMode('register')
              setAuthOpen(true)
            }}
            className="gap-2"
          >
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Store, Sync & Share
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            All Your Files
          </span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          A modern, fast, and secure file management system. Upload, organize, and share your files with ease.
        </p>

        <div className="flex gap-4 justify-center mb-16">
          <Button
            size="lg"
            onClick={() => {
              setAuthMode('register')
              setAuthOpen(true)
            }}
            className="text-lg px-8"
          >
            Start Free
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8"
          >
            Learn More
          </Button>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: 'Fast Upload',
              description: 'Upload files quickly with drag and drop support',
              icon: '⚡',
            },
            {
              title: 'Organize',
              description: 'Create folders and organize your files efficiently',
              icon: '📁',
            },
            {
              title: 'Share',
              description: 'Share files and folders with your team',
              icon: '🔗',
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-600 mb-6">
            Create a free account and get 15GB of storage space.
          </p>
          <Button
            size="lg"
            onClick={() => {
              setAuthMode('register')
              setAuthOpen(true)
            }}
          >
            Create Free Account
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center">
        <p>&copy; 2024 Drive. All rights reserved.</p>
      </footer>
    </div>
  )
}
