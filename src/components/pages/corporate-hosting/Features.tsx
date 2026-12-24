import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Image from "next/image";
import React from "react";
import cf from "@/assets/corporate-hosting/cf.png";
import ChooiseCard from "@/components/shared/ChooiseCard";

import ch1 from "@/assets/corporate-hosting/ch1.png";
import ch2 from "@/assets/corporate-hosting/ch2.png";
import ch3 from "@/assets/corporate-hosting/ch3.png";
import ch4 from "@/assets/corporate-hosting/ch4.png";

export interface CorporateHostingFeature {
 id: number;
  title?: string | null;
  description?: string | null;
  image?: string | null;
  icon?: string | null;
}

export default function Features({ features }: { features?: CorporateHostingFeature[] }) {
  const fallbackData: CorporateHostingFeature[] = [
    {
      id: 1,
      title: "Blazing Fast Speeds for Optimal Performance",
      description:
        "Host Orbis delivers high-speed web hosting for faster load times, better Google rankings, and a smoother user experience across all devices.",
      icon: "/storage/uploads/corporateHosting/1797228095_6b1f863fd8327.png",
    },
    {
      id: 2,
      title: "Customer-Centric Support, Available 24/7",
      description:
        "Host Orbis provides 24/7 expert support, helping you with setup, troubleshooting, and technical issues whenever you need assistance.",
      icon: "/storage/uploads/corporateHosting/1797228135_6b1f86677176e.png",
    },
    {
      id: 3,
      title: "Uncompromised Security",
      description:
        "Host Orbis offers secure web hosting with firewalls, DDoS protection, malware scanning, and SSL certificates to keep your website and data safe.",
      icon: "/storage/uploads/corporateHosting/1797228158_6b1f867eefde0.png",
    },
    {
      id: 4,
      title: "Flexible and Affordable Hosting Plans",
      description:
        "Host Orbis offers affordable, flexible hosting plans for blogs, businesses, and everything in between—delivering great value at every level.",
      icon: "/storage/uploads/corporateHosting/1797228180_6b1f8694e1c38.png",
    },
    {
      id: 5,
      title: "Reliable Uptime - We Keep You Online",
      description:
        "Host Orbis ensures reliable uptime with robust server infrastructure, keeping your website online and accessible without interruptions.",
      icon: "/storage/uploads/corporateHosting/1797228199_6b1f86a712e6b.png",
    },
    {
      id: 6,
      title: "Discover the Difference with HostOrbis",
      description:
        "Host Orbis is your trusted hosting partner, providing reliable, secure, and high-performance solutions backed by local expertise and global standards.",
      icon: "/storage/uploads/corporateHosting/1797228220_6b1f86bcc32c2.png",
    },
  ];

  const featureItems =
    features && features.length > 0
      ? features.map((item) => ({
          id: item.id,
          title: item.title ?? "",
          description: item.description ?? "",
           icon: item.image
            ? `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${item.image}`
            : fallbackData[0]?.icon,
        }))
      : fallbackData;
 
  return (
    <Container className="lg:flex py-12 gap-5">
      <div className="lg:w-1/2 hidden lg:block">
        <Image width={856} alt="features" src={cf} />
      </div>
      <div className="lg:w-1/2">
        <div className="max-w-2xl text-center mx-auto">
          <SectionHeading className="mb-4">
            Our Corporate Hosting Features
          </SectionHeading>
          <SectionSubHeading>
            Enjoy unlimited storage and unmetered bandwidth with our unbeatable
            hosting solutions. We've got everything you need to grow your
            website, plus a free domain for the first year—on us!
          </SectionSubHeading>
        </div>

        <div className="mt-6 flex justify-center lg:hidden">
          <Image
            width={550}
            alt="features"
            src={cf}
            className="max-w-full h-auto"
          />
        </div>

        <div
          className="
    mt-10
    grid
    grid-cols-1
    md:grid-cols-2
    lg:flex
    lg:flex-col
    gap-4
    lg:h-[30vh]
    xl:h-[40vh]
    2xl:h-[60vh]
    overflow-y-auto
    scrollbar-hide
    cursor-pointer
  "
        >
          {featureItems.map((ch, indx) => {
            return (
              <div
                key={ch.id}
                className={`
          w-full
          md:w-full
          lg:w-fit
          lg:max-w-3/4
          ${indx % 2 === 0 ? "lg:self-start" : "lg:self-end"}
        `}
              >
                <ChooiseCard
                  choice={ch}
                  className="w-full shadow-none border border-border bg-background"
                />
              </div>
            );
          })}
        </div>
      </div>
    </Container>
  );
}
