import Container from "@/components/layout/Container";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface EverythingYouNeedData {
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function Overview({ data }: { data?: EverythingYouNeedData }) {
  const title = data?.title || "Everything you need. Nothing you don’t.";
  const subtitle =
    data?.subtitle ||
    "Our AI website builder comes packed with smart tools to help you create a professional, high-performing site, with no tech experience needed. From polished templates to powerful business features, it’s all built in and ready to go.";
  const image = data?.image
    ? getImageUrl(data.image)
    : "/site-builder/Frame 2147226961.png";

  return (
    <Container className="mt-16 xs:mt-20 sm:mt-28 md:mt-36 lg:mt-30 xl:mt-35 2xl:mt-54">
      <div className="grid lg:grid-cols-[41%_48%] justify-between items-center">
        <div className="lg:max-w-full md:max-w-xl">
          <SectionHeading className="mb-4">{title}</SectionHeading>
          <SectionSubHeading>{subtitle}</SectionSubHeading>
        </div>
        <Image
          src={image}
          alt={title}
          width={1000}
          height={1000}
          className="mt-8 xs:mt-8 sm:mt-12 md:mt-16 lg:mt-0"
        />
      </div>
    </Container>
  );
}
