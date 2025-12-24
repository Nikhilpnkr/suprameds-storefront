import { Metadata } from "next"

import ProfilePhone from "@modules/account//components/profile-phone"
import ProfileBillingAddress from "@modules/account/components/profile-billing-address"
import ProfileEmail from "@modules/account/components/profile-email"
import ProfileName from "@modules/account/components/profile-name"
import ProfilePassword from "@modules/account/components/profile-password"

import { notFound } from "next/navigation"
import { listRegions } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"

export const metadata: Metadata = {
  title: "Profile",
  description: "View and edit your Medusa Store profile.",
}

export default async function Profile() {
  const customer = await retrieveCustomer()
  const regions = await listRegions()

  if (!customer || !regions) {
    notFound()
  }

  return (
    <div className="w-full" data-testid="profile-page-wrapper">
      <div className="mb-8 flex flex-col gap-y-4">
        <h1 className="text-3xl font-outfit font-bold text-[#2AB1AF]">
          Welcome back, {customer.first_name}
        </h1>
        <p className="text-base-regular text-gray-500 max-w-lg">
          Manage your personal information, security preferences, and addresses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
        {/* Personal Info Column */}
        <div className="flex flex-col gap-y-8">
            <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100">
                <h2 className="text-lg font-outfit font-semibold mb-4 text-gray-900 border-b pb-2">Personal Details</h2>
                <div className="flex flex-col gap-y-6">
                    <ProfileName customer={customer} />
                    <ProfileEmail customer={customer} />
                    <ProfilePhone customer={customer} />
                </div>
            </div>
        </div>

        {/* Security & Billing Column */}
        <div className="flex flex-col gap-y-8">
            <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100">
                 <h2 className="text-lg font-outfit font-semibold mb-4 text-gray-900 border-b pb-2">Security</h2>
                 {/* <ProfilePassword customer={customer} /> */}
            </div>

             <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100">
                <h2 className="text-lg font-outfit font-semibold mb-4 text-gray-900 border-b pb-2">Billing Address</h2>
                <ProfileBillingAddress customer={customer} regions={regions} />
            </div>
        </div>
      </div>
    </div>
  )
}
;``
