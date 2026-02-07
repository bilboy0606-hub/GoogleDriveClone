'use client'

import { create } from 'zustand'

export interface File {
  id: string
  name: string
  size: number
  mimeType: string
  createdAt: Date
  updatedAt: Date
  folder: string
}

export interface Folder {
  id: string
  name: string
  parentPath: string
  createdAt: Date
}

export interface User {
  id: string
  username: string
  email: string
  folderName: string
  usedSpace: number
  totalSpace: number
}

interface DriveStore {
  user: User | null
  files: File[]
  folders: Folder[]
  currentPath: string
  loading: boolean
  setUser: (user: User | null) => void
  setFiles: (files: File[]) => void
  setFolders: (folders: Folder[]) => void
  setCurrentPath: (path: string) => void
  setLoading: (loading: boolean) => void
}

export const useDriveStore = create<DriveStore>((set) => ({
  user: null,
  files: [],
  folders: [],
  currentPath: '/',
  loading: false,
  setUser: (user) => set({ user }),
  setFiles: (files) => set({ files }),
  setFolders: (folders) => set({ folders }),
  setCurrentPath: (currentPath) => set({ currentPath }),
  setLoading: (loading) => set({ loading }),
}))
