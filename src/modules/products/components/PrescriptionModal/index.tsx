"use client"

import React, { useState } from "react"
import { useDropzone } from "react-dropzone"

interface Props {
  productId: string
  onUpload?: (file: File) => void
}

export const PrescriptionModal: React.FC<Props> = ({ productId, onUpload }) => {
  const [isOpen, setIsOpen] = useState(false)
  const { getRootProps, getInputProps, acceptedFiles } = useDropzone({
    accept: { "application/pdf": [], "image/*": [] },
    maxSize: 5 * 1024 * 1024,
  })

  const handleUpload = () => {
    if (acceptedFiles[0]) {
      onUpload?.(acceptedFiles[0])
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* Trigger button – could be placed elsewhere */}
      <button
        className="px-4 py-2 bg-primary text-white rounded"
        onClick={() => setIsOpen(true)}
      >
        Upload Prescription
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold mb-4">Upload Prescription</h3>
            <div
              {...getRootProps()}
              className="border-2 border-dashed p-4 text-center cursor-pointer"
            >
              <input {...getInputProps()} />
              <p>Drag & drop PDF or image here, or click to select.</p>
            </div>
            {acceptedFiles.length > 0 && (
              <ul className="mt-2 text-sm">
                {acceptedFiles.map((f) => (
                  <li key={f.path}>{f.path} – {Math.round(f.size / 1024)} KB</li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex justify-end space-x-2">
              <button onClick={() => setIsOpen(false)} className="px-3 py-1">Cancel</button>
              <button onClick={handleUpload} className="px-3 py-1 bg-primary text-white rounded" disabled={!acceptedFiles.length}>Upload</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default PrescriptionModal
