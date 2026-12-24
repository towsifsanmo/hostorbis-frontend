"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Container from "@/components/layout/Container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import bgimg from "@/assets/cpanel/perfecthosting.png";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Button from "@/components/shared/Button";
import { FaWordpress } from "react-icons/fa";

interface PerfectHostingItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
}

interface HostingPlanCard {
  id: number | string;
  iconType: "wordpress" | "vps";
  title: string;
  description: string;
  image: string | null;
  buttonText: string;
  link: string;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const defaultHostingPlans: HostingPlanCard[] = [
  {
    id: "wordpress",
    iconType: "wordpress",
    title: "Hosting for WordPress",
    description:
      "Optimised for WordPress, this hosting makes your site faster and more secure with automatic updates, weekly backups. Perfect if you want great performance without dealing with technical setup.",
    image: null,
    buttonText: "See Plans",
    link: "#",
  },
  {
    id: "managed-wordpress",
    iconType: "wordpress",
    title: "Managed Hosting for WordPress",
    description:
      "This is the hands-off option. We handle all the technical maintenance like updates and security so you can focus on your business. It's perfect for anyone who wants performance without the hassle.",
    image: null,
    buttonText: "See Plans",
    link: "#",
  },
  {
    id: "vps",
    iconType: "vps",
    title: "VPS hosting",
    description:
      "Need more power and flexibility? VPS Hosting gives you dedicated resources, root access and the freedom to handle high-traffic sites or custom setups. It's built for developers and businesses ready to scale.",
    image: null,
    buttonText: "See Plans",
    link: "#",
  },
];

export default function CpanelPerfectHosting({
  perfectHostings,
}: {
  perfectHostings?: PerfectHostingItem[];
}) {
  const hostingPlans: HostingPlanCard[] = perfectHostings?.length
    ? perfectHostings.map((item) => ({
        id: item.id,
        iconType: "wordpress",
        title: item.title ?? "",
        description: item.subtitle ?? "",
        image: item.image ? getImageUrl(item.image) : null,
        buttonText: "See Plans",
        link: "#",
      }))
    : defaultHostingPlans;

  return (
    <section className="relative overflow-hidden bg-background py-10 sm:py-12 lg:py-16">
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat dark:hidden"
        style={{
          backgroundImage: bgimg?.src ? `url(${bgimg.src})` : undefined,
        }}
      />
      <Container className="relative my-0">
        <div className="text-center mb-6 sm:mb-8 lg:mb-10">
          <SectionHeading className="mb-0">Find the perfect hosting for you</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {hostingPlans.map((item) => (
            <Card
              key={item.id}
              className="w-full rounded-2xl bg-[#99B0F4]/35 dark:bg-background-secondary border border-border shadow-none p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <CardHeader className="p-0">
                  <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-black shadow-sm dark:bg-background dark:text-foreground dark:shadow-none mb-3 sm:mb-4 shrink-0 font-bold text-xs">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={44}
                        height={44}
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : item.iconType === "wordpress" ? (
                      <FaWordpress className="h-6 w-6 sm:h-7 sm:w-7" />
                    ) : (
                      <span className="font-extrabold tracking-wider">VPS</span>
                    )}
                  </div>

                  <CardTitle className="text-base sm:text-lg lg:text-xl font-bold urbanist leading-snug tracking-tight mb-2 text-foreground">
                    {item.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-0 mb-5">
                  <p className="text-xs sm:text-sm font-normal leading-relaxed text-foreground-secondary">
                    {item.description}
                  </p>
                </CardContent>
              </div>

              <div>
                <Button
                  size="sm"
                  className="rounded-lg gap-2"
                  onClick={() => {
                    if (item.link) window.location.href = item.link;
                  }}
                >
                  {item.buttonText}
                  <span className="flex items-center justify-center rounded bg-[#788DFF] p-1 shrink-0">
                    <ArrowRight className="h-3 w-3 text-white" />
                  </span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
