'use client'

import { FileText, FolderOpen, Star, Clock, Trash2, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function Sidebar() {
  const menuItems = [
    { icon: FileText, label: 'My Drive', active: true },
    { icon: Star, label: 'Starred' },
    { icon: Clock, label: 'Recent' },
    { icon: Users, label: 'Shared with me' },
    { icon: Trash2, label: 'Trash' },
  ]

  return (
    <aside className="w-56 bg-white border-r border-gray-200 p-4 hidden md:block overflow-y-auto">
      <div className="space-y-2">
        {menuItems.map((item, index) => (
          <Button
            key={index}
            variant={item.active ? 'default' : 'ghost'}
            className="w-full justify-start gap-3"
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Button>
        ))}
      </div>

      <Separator className="my-6" />

      <div className="space-y-2">
        <p className="text-xs font-semibold text-gray-600 px-3">STORAGE</p>
        <div className="text-xs text-gray-600 px-3">
          <p className="mb-2">2.4 GB of 15 GB used</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: '16%' }}
            ></div>
          </div>
        </div>
        <Button variant="outline" className="w-full text-xs mt-4">
          Upgrade Storage
        </Button>
      </div>
    </aside>
  )
}
