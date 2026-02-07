'use client'

import { useEffect, useState } from 'react'
import { ChevronRight, File, Folder, MoreVertical, Plus, Search, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { useDriveStore } from '@/lib/store'
import { formatBytes, formatDate } from '@/lib/utils'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import FileUploadArea from '@/components/FileUploadArea'
import CreateFolderDialog from '@/components/CreateFolderDialog'

export default function DrivePage() {
  const { files, folders, currentPath, loading, setLoading } = useDriveStore()
  const [showUpload, setShowUpload] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [usedSpace, setUsedSpace] = useState(0)
  const [totalSpace] = useState(15 * 1024 * 1024 * 1024) // 15GB

  useEffect(() => {
    // Fetch initial data
    loadDriveContent()
  }, [currentPath])

  const loadDriveContent = async () => {
    setLoading(true)
    try {
      // API calls would go here
      await new Promise((resolve) => setTimeout(resolve, 500))
    } catch (error) {
      console.error('Error loading drive content:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  )
  const filteredFolders = folders.filter((folder) =>
    folder.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const percentageUsed = (usedSpace / totalSpace) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <div className="flex h-[calc(100vh-64px)]">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto p-6">
            {/* Top Bar */}
            <div className="mb-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>My Drive</span>
                  {currentPath !== '/' && (
                    <>
                      <ChevronRight className="w-4 h-4" />
                      <span>{currentPath}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  onClick={() => setShowUpload(!showUpload)}
                  className="gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload Files
                </Button>
                <CreateFolderDialog />
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search in Drive"
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Storage Info */}
              <div className="bg-white rounded-lg p-4 border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Storage: {formatBytes(usedSpace)} of {formatBytes(totalSpace)} used</span>
                  <span className="text-sm text-gray-500">{Math.round(percentageUsed)}%</span>
                </div>
                <Progress value={percentageUsed} />
              </div>
            </div>

            {/* File Upload Area */}
            {showUpload && <FileUploadArea />}

            {/* Content Area */}
            <div className="space-y-4">
              {/* Folders Grid */}
              {filteredFolders.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Folders</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredFolders.map((folder) => (
                      <div
                        key={folder.id}
                        className="bg-white rounded-lg border hover:shadow-md transition-shadow p-4 cursor-pointer group"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <Folder className="w-8 h-8 text-blue-500" />
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="opacity-0 group-hover:opacity-100"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Rename</DropdownMenuItem>
                              <DropdownMenuItem>Share</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <p className="font-medium text-sm truncate">{folder.name}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatDate(folder.createdAt)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Files List */}
              {filteredFiles.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Files</h3>
                  <div className="space-y-2">
                    {filteredFiles.map((file) => (
                      <div
                        key={file.id}
                        className="bg-white rounded-lg border hover:bg-gray-50 transition-colors p-4 flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                          <File className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-sm truncate">{file.name}</p>
                            <p className="text-xs text-gray-500">
                              {formatBytes(file.size)} • {formatDate(file.updatedAt)}
                            </p>
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="opacity-0 group-hover:opacity-100"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Download</DropdownMenuItem>
                            <DropdownMenuItem>Share</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty State */}
              {filteredFiles.length === 0 && filteredFolders.length === 0 && (
                <div className="text-center py-12">
                  <File className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No files or folders here</p>
                  <p className="text-sm text-gray-400">
                    {searchQuery ? 'Try a different search' : 'Upload or create a file to get started'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
