import React from "react";
import chooselight from "@/assets/bdix/chooselightbg.png";
import choosedark from "@/assets/bdix/choosedarkbg.png";

import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

import ch1 from "@/assets/home/ch2.png";
import ch2 from "@/assets/home/ch1.png";
import ch3 from "@/assets/home/ch5.png";
import ChooiseCard from "@/components/shared/ChooiseCard";

export interface ChoosePerfectHostingItem {
  id: number;
  title?: string | null;
  description?: string | null;
  image?: string | null;
}

export default function WhyChoose({
  items,
}: {
  items?: ChoosePerfectHostingItem[];
}) {
  const fallbackData = [
    {
      title: "24x7 Dedicated Technical Support",
      subtitle:
        "Get reliable assistance anytime with our dedicated team, ready to help with technical issues, server management, and troubleshooting around the clock.",
      icon: ch1,
      id: 1,
    },
    {
      title: "Lightning-Fast Speed",
      subtitle:
        "Enjoy up to 200x faster website loading speeds for Bangladeshi visitors with our locally connected BDIX network, ensuring a smoother and faster browsing experience.",
      icon: ch2,
      id: 2,
    },
    {
      title: "99.9% uptime guarantee",
      subtitle:
        "Keep your website online and accessible with our reliable hosting backed by a 99.9% uptime guarantee.",
      icon: ch3,
      id: 3,
    },
  ];

  const data =
    items && items.length > 0
      ? items.map((item) => ({
          id: item.id,
          title: item.title ?? "",
          subtitle: item.description ?? "",
          icon: item.image
            ? `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${item.image}`
            : undefined,
        }))
      : fallbackData;
  return (
    <div
      className="2xl:py-24 xl:py-18 lg:py-16 py-12  min-h-auto w-full bg-cover bg-no-repeat bg-[image:var(--hero-bg)] dark:bg-[image:var(--hero-bg-dark)]"
         style={
        {
          "--hero-bg": `url(${chooselight.src})`,
          "--hero-bg-dark": `url(${choosedark.src})`,
        } as React.CSSProperties
      }
    >
      <Container className="space-y-6 lg:space-y-10">
        <div className="text-center">
          <SectionHeading className="max-w-4xl mx-auto">
            Choose the perfect Hosting that fits your business
          </SectionHeading>
          <SectionSubHeading className="max-w-5xl mx-auto mt-4">
            we understand that choosing the right web hosting solution is
            crucial for your online success. Shared web hosting is an excellent
            option for individuals and small businesses looking to establish a
            strong online presence without breaking the bank.
          </SectionSubHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {data.map((ch, indx) => (
            <ChooiseCard choice={ch} key={indx}   className="
    border
    border-border
    bg-background
    dark:shadow-none
    shadow-indigo-200/60
    shadow-[0_12px_30px_rgba(79,70,229,0.15)]
  "/>
          ))}
        </div>
      </Container>
    </div>
  );
}
