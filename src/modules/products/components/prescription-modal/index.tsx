"use client"

import { Button, Heading, Text, Input, Label } from "@medusajs/ui"
import { useState } from "react"

type PrescriptionModalProps = {
  isOpen: boolean
  close: () => void
  onUploadComplete: (id: string) => void
}

const PrescriptionModal = ({
  isOpen,
  close,
  onUploadComplete,
}: PrescriptionModalProps) => {
  const [file, setFile] = useState<File | null>(null)
  const [doctorName, setDoctorName] = useState("")
  const [patientName, setPatientName] = useState("")
  const [uploading, setUploading] = useState(false)

  if (!isOpen) return null

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    
    // In a real app, we'd upload the file to a storage provider (S3/MinIO) first 
    // and get a URL. Here we simulate it or send base64 if small. 
    // For this demo, we'll send a dummy URL.
    const dummyImageUrl = `https://example.com/${file.name}`

    try {
      const baseUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"
      const res = await fetch(`${baseUrl}/store/prescriptions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image_url: dummyImageUrl,
          doctor_name: doctorName,
          patient_name: patientName,
        }),
      })

      const data = await res.json()
      
      if (data.prescription) {
          onUploadComplete(data.prescription.id)
          close()
      }
    } catch (e) {
      console.error(e)
      alert("Failed to upload prescription")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <Heading level="h2" className="mb-2">Upload Prescription</Heading>
        <Text className="mb-4 text-ui-fg-subtle">
          This product requires a valid doctor's prescription.
        </Text>

        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
                <Label>Prescription Image</Label>
                <input 
                    type="file" 
                    accept="image/*,.pdf"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="border p-2 rounded"
                />
            </div>
            
            <div className="flex flex-col gap-2">
                <Label>Doctor Name</Label>
                <Input 
                    placeholder="Dr. Name" 
                    value={doctorName} 
                    onChange={(e) => setDoctorName(e.target.value)}
                />
            </div>

             <div className="flex flex-col gap-2">
                <Label>Patient Name</Label>
                <Input 
                    placeholder="Patient Name" 
                    value={patientName} 
                    onChange={(e) => setPatientName(e.target.value)}
                />
            </div>

            <div className="flex justify-end gap-2 mt-4">
                <Button variant="secondary" onClick={close} disabled={uploading}>
                    Cancel
                </Button>
                <Button onClick={handleUpload} isLoading={uploading} disabled={!file}>
                    Upload & Continue
                </Button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default PrescriptionModal
