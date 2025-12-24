import { Metadata } from "next"
import { listPrescriptions } from "@lib/data/prescriptions"
import PrescriptionOverview from "@modules/account/components/prescription-overview"

export const metadata: Metadata = {
  title: "My Prescriptions",
  description: "View and track your uploaded medical prescriptions.",
}

export default async function Prescriptions() {
  const prescriptions = await listPrescriptions().catch(() => [])

  return (
    <div className="w-full" data-testid="prescriptions-page-wrapper">
      <div className="mb-8 flex flex-col gap-y-4">
        <h1 className="text-2xl-semi">My Prescriptions</h1>
        <p className="text-base-regular">
          View the status of your uploaded prescriptions.
        </p>
      </div>
      <div>
        <PrescriptionOverview prescriptions={prescriptions || []} />
      </div>
    </div>
  )
}
