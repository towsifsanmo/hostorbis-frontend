import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Image from "next/image";
import cloud from "@/assets/bdix-reseller/cloud.png"
import clouddark from "@/assets/bdix-reseller/clouddark.png"

interface BdixResellerCloud {
  reliable_bdix_reseller_title?: string | null;
  reliable_bdix_reseller_subtitle?: string | null;
  reliable_bdix_reseller_image?: string | null;
}

const getImageUrl = (image?: string | null) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function CloudTechnology({ data }: { data?: BdixResellerCloud }) {
  const cloudImage = data?.reliable_bdix_reseller_image
    ? getImageUrl(data.reliable_bdix_reseller_image)
    : null;
  return (
    <Container className="pb-6 md:pb-12 pt-8 md:pt-10 lg:pb-20 2xl:pt-36 px-0">
      {cloudImage ? (
        <Image
          src={cloudImage}
          alt={data?.reliable_bdix_reseller_title || "cloud-technology"}
          width={1000}
          height={500}
          className="lg:w-[70%] mx-auto"
        />
      ) : (
        <>
          <Image src={cloud} alt="cloud-technology" width={1000} height={500} className="lg:w-[70%] mx-auto block dark:hidden" />
          <Image src={clouddark} alt="cloud-technology" width={1000} height={500} className="lg:w-[70%] mx-auto hidden dark:block" />
        </>
      )}
      <SectionHeading className="text-center mt-10 md:mt-24 lg:mt-3 xl:mt-0 2xl:mt-9 leading-[1.2] mb-4">
        {data?.reliable_bdix_reseller_title ||
          "Reliable BDIX Reseller Hosting Backed by Cloud Technology"}
      </SectionHeading>
      {/* <p className="text-center text-sm md:text-[28px] lg:text-[13px] xl:text-base 2xl:text-2xl mt-2 md:mt-4 lg:mt-3 xl:mt-4 2xl:mt-8 w-[90%] lg:w-[85%] mx-auto leading-[1.15]">
        Our BDIX Reseller Hosting uses CloudLinux and LiteSpeed servers for speed, security, and uptime. Each account runs in its own isolated environment with
        CageFS, ensuring top-notch stability. With SSD storage, free SSL, and malware protection, your clients enjoy a secure and fast hosting experience —
        fully optimized for the Bangladeshi market.
      </p> */}
      <SectionSubHeading className="w-[85%] lg:w-[80%] mx-auto text-center">
        {data?.reliable_bdix_reseller_subtitle ||
          "Our BDIX Reseller Hosting uses CloudLinux and LiteSpeed servers for speed, security, and uptime. Each account runs in its own isolated environment with CageFS, ensuring top-notch stability. With SSD storage, free SSL, and malware protection, your clients enjoy a secure and fast hosting experience — fully optimized for the Bangladeshi market."}
      </SectionSubHeading>
    </Container>
  );
}
