import Container from "@/components/layout/Container";
import React from "react";
import Image from "next/image";
import migrate from "@/assets/cpanel/migrate.png";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface CpanelMigrationData {
  migrate_sites_title?: string | null;
  migrate_sites_subtitle?: string | null;
  migrate_sites_image?: string | null;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function CpanelMigrate({ data }: { data?: CpanelMigrationData }) {
  const title = data?.migrate_sites_title || "We’ll migrate your sites for you";
  const subtitle =
    data?.migrate_sites_subtitle ||
    "Switching hosts shouldn’t be hard. Our in-house team is here 24/7 to move your websites, emails, and domains, free of charge. If you’re on cPanel, we can often migrate with a quick backup and restore. If not, we’ll do it manually and walk you through exactly what we need. We can also work to your schedule, whether that’s a one-off move or bulk, staggered migrations.";
  const image = data?.migrate_sites_image
    ? getImageUrl(data.migrate_sites_image)
    : migrate;

  return (
    <section className="w-full py-8 sm:py-10 md:py-12 lg:py-14 xl:py-16 2xl:py-20">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-16 2xl:gap-24 w-full">
          <div className="flex-1 flex flex-col items-start 2xl:space-y-8 xl:space-y-6 lg:space-y-5 md:space-y-4 space-y-4 w-full order-2 lg:order-1">
            <SectionHeading className="">{title}</SectionHeading>

            <SectionSubHeading className="">{subtitle}</SectionSubHeading>

            <Button className="lg:block hidden" size="custom">
              Get Started
            </Button>
          </div>

          <div className="flex-1 w-full flex justify-center order-1 lg:order-2">
            <Image
              src={image}
              alt={title}
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full object-cover "
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
