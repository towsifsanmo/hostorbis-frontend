import React from "react";
import Image, { StaticImageData } from "next/image";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";

import referralsImg from "@/assets/agency/referrals.png";
import prioritySupportImg from "@/assets/agency/priority-support.png";
import migrationImg from "@/assets/agency/migration.png";
import managerImg from "@/assets/agency/manager.png";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface Benefit {
  title: string;
  description: string;
  image?: StaticImageData | string;
  second_title: string;
  second_des: string;
}

export interface AgencyBenefitItem {
  id: number;
  title_one?: string | null;
  title_two?: string | null;
  description_one?: string | null;
  description_two?: string | null;
  image?: string | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const benefits: Benefit[] = [
  {
    title: "Warm client referrals",
    description:
      "Our customers ask us every day for help building, migrating, securing and maintaining their sites. That's your work, sent your way, not marketplace leads.",
    image: referralsImg,
    second_title: "A directory listing",
    second_des:
      "Get listed so our customers can find you, and help shape how the directory works. Rolls out 2025.",
  },
  {
    title: "Priority support",
    description:
      "Starts where you left off, not from scratch after you've already done the troubleshooting.",
    image: prioritySupportImg,

    second_title: "The Agency Success community",
    second_des:
      "Weekly office hours, 4+ live streams a month, and a dedicated Slack. A real place to trade notes and get direct access to us.",
  },
  {
    title: "A migration team on call",
    description: "For your own moves, and for the clients you bring with you.",
    image: migrationImg,
    second_title: "A seat at the table",
    second_des:
      "How the program grows, what tools get built, what changes. You shape it, and we act on it visibly.",
  },

  {
    title: "Dedicated partnership manager",
    description:
      "A dedicated partnership manager to help you with any clients you have at hosting.com and assist.",
    image: managerImg,

    second_title: "Certified Partner status, to use as you like",
    second_des:
      "Once you're approved, you're a certified hosting.com partner. Show the badge on your own site and in your pitches if you wish. It tells clients their hosting is backed by a platform that has run websites for over 20 years.",
  },
];

export default function AgencyBenefits({
  items,
}: {
  items?: AgencyBenefitItem[];
}) {
  const benefitItems: (Benefit & { id: number })[] =
    items && items.length > 0
      ? items.map((item) => ({
          id: item.id,
          title: item.title_one ?? "",
          description: item.description_one ?? "",
          image: item.image ? getImageUrl(item.image) : undefined,
          second_title: item.title_two ?? "",
          second_des: item.description_two ?? "",
        }))
      : benefits.map((benefit, index) => ({ ...benefit, id: index }));
  return (
    <section className="w-full py-6 sm:py-4 md:py-4 lg:py-5 xl:py-8 2xl:py-10">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col space-y-8 sm:space-y-10 md:space-y-12 items-center ">
          <div className="space-y-3 sm:space-y-4 max-w-6xl text-center mx-auto sm:mx-0">
            <SectionHeading className="">
              Benefits for your agency
            </SectionHeading>
            <SectionSubHeading>
              You've seen partner programs that are really just discount tiers
              with homework. This isn't that. Here's what you actually get.
            </SectionSubHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {benefitItems.map((benefit, index) => (
              <div
                key={benefit.id}
                className="flex flex-col justify-between space-y-4"
              >
                {benefit.image ? (
                  <div className="w-full aspect-[16/10] rounded-xl overflow-hidden relative shadow-inner bg-slate-100">
                    <Image
                      src={benefit.image}
                      alt={benefit.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[16/10] rounded-xl bg-[#C4CDFA]/40 flex items-center justify-center p-4">
                    <span className="text-3xl sm:text-4xl font-bold text-primary opacity-60">
                      0{index + 1}
                    </span>
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-start space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-foreground-secondary leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug">
                    {benefit.second_title}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-foreground-secondary leading-relaxed">
                    {benefit.second_des}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
