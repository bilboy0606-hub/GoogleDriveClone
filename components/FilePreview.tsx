'use client'

import { useState } from 'react'

interface FileInfo {
  name: string
  size: number
  type: string
}

interface FilePreviewProps {
  file: FileInfo
}

export default function FilePreview({ file }: FilePreviewProps) {
  const getPreview = () => {
    if (file.type.startsWith('image/')) {
      return (
        <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center">
          <img
            src={URL.createObjectURL(new File([new ArrayBuffer(0)], file.name))}
            alt={file.name}
            className="max-w-full max-h-full"
          />
        </div>
      )
    }

    if (file.type === 'application/pdf') {
      return (
        <div className="w-20 h-20 bg-red-100 rounded flex items-center justify-center text-red-600 font-bold">
          PDF
        </div>
      )
    }

    if (file.type.startsWith('video/')) {
      return (
        <div className="w-20 h-20 bg-purple-100 rounded flex items-center justify-center text-purple-600">
          🎬
        </div>
      )
    }

    return (
      <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center">
        📄
      </div>
    )
  }

  return <div className="flex flex-col items-center gap-2">{getPreview()}</div>
}
