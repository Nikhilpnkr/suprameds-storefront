"use client"

import { Prescription } from "@lib/data/prescriptions"
import { Badge, Container, Text } from "@medusajs/ui"

const PrescriptionOverview = ({ prescriptions }: { prescriptions: Prescription[] }) => {
  if (!prescriptions || prescriptions.length === 0) {
    return (
      <div className="w-full flex flex-col items-center gap-y-4" data-testid="no-prescriptions">
        <h2 className="text-large-semi">No prescriptions found</h2>
        <p className="text-base-regular">
          You haven't uploaded any prescriptions yet.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-y-4 w-full">
      {prescriptions.map((p) => (
        <Container key={p.id} className="p-4 flex items-center justify-between">
          <div className="flex flex-col gap-y-1">
             <Text className="text-ui-fg-base font-semibold">
                Uploaded on {new Date(p.created_at).toLocaleDateString()}
             </Text>
             {p.doctor_name && <Text className="text-small-regular text-ui-fg-subtle">Doctor: {p.doctor_name}</Text>}
             {p.patient_name && <Text className="text-small-regular text-ui-fg-subtle">Patient: {p.patient_name}</Text>}
             <a href={p.image_url} target="_blank" rel="noreferrer" className="text-small-regular text-ui-fg-interactive underline mt-2">
                View Prescription
             </a>
          </div>
          <div className="flex items-center gap-x-2">
             <StatusBadge status={p.status} />
          </div>
        </Container>
      ))}
    </div>
  )
}

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case "APPROVED":
      return <Badge color="green">Approved</Badge>
    case "REJECTED":
      return <Badge color="red">Rejected</Badge>
    default:
      return <Badge color="orange">Pending</Badge>
  }
}

export default PrescriptionOverview
