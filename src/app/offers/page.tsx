import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import OffersList from "@/components/pages/offers/OffersList";
import { getApi } from "@/lib/apiHandler";
import type { OfferItem } from "@/types/offer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Special Offers & Promotions | HostOrbis",
  description:
    "Explore active hosting and domain discounts, promo codes, and seasonal offers from HostOrbis.",
};

export default async function OffersPage() {
  let pageOffers: OfferItem[] = [];

  try {
    const res = await getApi("/offers");
    pageOffers = res?.data?.data?.page_offers ?? [];
  } catch {
    pageOffers = [];
  }

  return (
    <main className="w-full min-h-[75vh] py-12 md:py-16 lg:py-20 bg-background">
      <Container className="my-0">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <SectionHeading className="mb-3">
            Active Offers &amp; Promotions
          </SectionHeading>
          <SectionSubHeading>
            Save on hosting plans and domain registrations with our current
            promotional deals
          </SectionSubHeading>
        </div>

        <OffersList offers={pageOffers} />
      </Container>
    </main>
  );
}
