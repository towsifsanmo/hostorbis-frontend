import Banner from '@/components/shared/DomainBanner'
import Help from '@/components/shared/DomainHelpSection'
import PopularDomain from '@/components/shared/PopularDomainSection'
import SmartChoice from '@/components/pages/domain-registration/SmartChoice'
import Faq from '@/components/shared/Faq'
import { getApi } from '@/lib/apiHandler'
import React from 'react'

export default async function page() {


  
    const res = await getApi("/domain-registration");
    const data = res?.data?.data;


  return (
    <>
      <Banner datas={data?.banner} domainPrices={data?.domain_prices ?? []}/>
      <PopularDomain domains={data?.popolar_domains ?? []}/>
      <Help/>
      <SmartChoice items={data?.smart_choice_domains ?? []}/>
      <Faq/>
    </>
  )
}
