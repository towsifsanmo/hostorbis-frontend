import Container from "@/components/layout/Container";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface GrowthToolsData {
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function GrowthTools({ data }: { data?: GrowthToolsData }) {
  const title = data?.title || "Want your website to do more?";
  const subtitle =
    data?.subtitle ||
    "We’re talking real growth tools baked in. SEO that actually works, analytics that make sense, e-commerce that’s ready to roll. No setup, no tech headaches, just a smarter site that does the heavy lifting for you.";
  const image = data?.image
    ? getImageUrl(data.image)
    : "/site-builder/Frame 214722696sada1.png";

  return (
    <Container className="mt-20 xs:mt-26 sm:mt-30 md:mt-36 lg:mt-30 xl:mt-35 2xl:mt-54">
      <div className="grid lg:grid-cols-[48%_44.5%] justify-between items-center">
        <Image
          src={image}
          alt={title}
          width={1000}
          height={1000}
          className="mt-8 xs:mt-8 sm:mt-12 md:mt-16 lg:mt-0 order-2 lg:order-1"
        />
        <div className="order-1 lg:order-2 lg:max-w-full md:max-w-xl">
          {/* <BannerTitle className='text-start leading-[1.1] xs:text-4xl sm:text-5xl md:text-[57px] lg:text-[40px] 2xl:text-6xl 3xl:text-[75px] mb-3 xs:mb-5 sm:mb-7 md:mb-6 lg:mb-6 xl:mb-8 2xl:mb-10'>
                        Want your website to
                        <br />
                        do more?
                    </BannerTitle>
                    <Subtitle
                        className='xs:text-base sm:text-sm lg:text-[15.5px] xl:text-[19px] 2xl:text-[28px]'
                    >
                        We’re talking real growth tools baked in. SEO that actually works, analytics that make sense, e-commerce that’s ready to roll. No setup, no tech headaches, just a smarter site that does the heavy lifting for you.
                    </Subtitle> */}

          <SectionHeading className="mb-4">{title}</SectionHeading>

          <SectionSubHeading>{subtitle}</SectionSubHeading>
        </div>
      </div>
    </Container>
  );
}
