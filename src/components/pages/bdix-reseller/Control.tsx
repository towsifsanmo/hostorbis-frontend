import Container from "@/components/layout/Container";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Image from "next/image";
import control from "@/assets/bdix-reseller/control.png"
import controldark from "@/assets/bdix-reseller/controldark.png"
import React from "react";

interface BdixResellerControl {
  total_control_cPanel_title?: string | null;
  total_control_cPanel_subtitle?: string | null;
  total_control_cPanel_image?: string | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const Control = ({ data }: { data?: BdixResellerControl }) => {
  const controlImage = data?.total_control_cPanel_image
    ? getImageUrl(data.total_control_cPanel_image)
    : null;
  return (
    <BackgroundContainer className="mt-6 lg:mt-10">
      <Container className="flex flex-col lg:flex-row lg:items- gap-8 md:gap-12 justify-between items-center py-12 md:py-20 lg:px-2">
        <div className=" lg:w-[45%]">
          <SectionHeading className="mb-2">
            {data?.total_control_cPanel_title || "Total Control with Free cPanel & WHM"}
          </SectionHeading>
          {/* <p className="text-[13.5px] md:text-[29px] lg:text-[15px] xl:text-[20px] 2xl:text-[29px] mt-3 md:mt-6 lg:mt-10 xl:mt-12 2xl:mt-17 leading-[1.15]">
            With HostOrbis BDIX Reseller Hosting, you get free access to cPanel and WHM — the industry’s leading hosting control panels. WHM allows you to
            create and manage multiple client accounts, while each client gets their own cPanel for complete website management. From email setup and file
            management to resource monitoring, everything is simple and easy to use. Manage your reseller hosting business efficiently with powerful tools and
            full control.
          </p> */}
          <SectionSubHeading>
            {data?.total_control_cPanel_subtitle ||
              "With HostOrbis BDIX Reseller Hosting, you get free access to cPanel and WHM — the industry’s leading hosting control panels. WHM allows you to create and manage multiple client accounts, while each client gets their own cPanel for complete website management. From email setup and file management to resource monitoring, everything is simple and easy to use. Manage your reseller hosting business efficiently with powerful tools and full control."}
          </SectionSubHeading>
        </div>
        {controlImage ? (
          <Image
            src={controlImage}
            alt={data?.total_control_cPanel_title || "control"}
            width={1000}
            height={500}
            className="lg:w-[52%]"
          />
        ) : (
          <>
            <Image src={control} alt="control" width={1000} height={500} className="lg:w-[52%] block dark:hidden" />
            <Image src={controldark} alt="control" width={1000} height={500} className="lg:w-[52%] hidden dark:block" />
          </>
        )}
      </Container>
    </BackgroundContainer>
  );
};

export default Control;
