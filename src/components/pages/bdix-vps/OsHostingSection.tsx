import React from "react";
import Image from "next/image";
import Container from "../../layout/Container";
import diagramImage from "@/assets/bdix-vps/operating-systems.png";
import SectionHeading from "../../shared/typography/SectionHeading";
import SectionSubHeading from "../../shared/typography/SectionSubHeading";
import Button from "../../shared/Button";

export interface BdixVpsOsData {
  operating_system_title?: string | null;
  operating_system_subtitle?: string | null;
  operating_system_image?: string | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function OsHostingSection({ data }: { data?: BdixVpsOsData }) {
  const title =
    data?.operating_system_title ||
    "Available Operating Systems for Your BDIX VPS Hosting Plan";
  const subtitle =
    data?.operating_system_subtitle ||
    "Choose the operating system that best fits your needs. HostOrbis offers a range of popular OS options, ensuring your BDIX VPS hosting plan runs smoothly and efficiently.";
  const osImage = data?.operating_system_image
    ? getImageUrl(data.operating_system_image)
    : diagramImage.src;
  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 2xl:py-20 overflow-hidden">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0">
        <div>
          <div className="text-center max-w-7xl mx-auto space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6">
            <SectionHeading className="mb-2">{title}</SectionHeading>
            <SectionSubHeading className="  mx-auto md:my-8 my-0">
              {subtitle}
            </SectionSubHeading>
          </div>

          <Button className="md:block hidden mx-auto" size="custom">
            Get Started
          </Button>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24 w-full max-w-full mx-auto relative">
          <Image
            src={osImage}
            alt={title}
            width={1756}
            height={900}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 95vw, 100vw"
            priority
            className="w-full h-auto object-contain block"
          />
        </div>
        <Button className="md:hidden block mx-auto w-full mt-10 py-2 text-md" size="custom">
          Get Started
        </Button>
      </Container>
    </section>
  );
}
