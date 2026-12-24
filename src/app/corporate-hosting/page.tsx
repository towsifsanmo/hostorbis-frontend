import AdditionalCost from '@/components/pages/corporate-hosting/AdditionalCost'
import Banner from '@/components/pages/corporate-hosting/Banner'
import CorporatePricing from '@/components/pages/corporate-hosting/CorporatePricing'
import Features from '@/components/pages/corporate-hosting/Features'
import Faq from '@/components/shared/Faq'
import { getApi } from '@/lib/apiHandler'

import React from 'react'

export default async function page() {

  const res = await getApi("/corporate-hosting");
  const data = res?.data?.data;

  return (
    <>
      <Banner banner={data?.banner} />
      <CorporatePricing hostingPlans={data?.hostingPlans ?? []} />
      <AdditionalCost items={data?.get_faster_secure_hosting ?? []} />
      <Features features={data?.our_corporate_hosting_features ?? []} />
      <Faq/>
    </>
  )
}
