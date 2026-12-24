import Container from "@/components/layout/Container";
import Button from "@/components/shared/Button";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface ThreeStepsData {
  title?: string | null;
  subtitle?: string | null;
  image?: string | null;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function Steps({ data }: { data?: ThreeStepsData }) {
  const title = data?.title || "Three steps. That's all it takes to get online.";
  const subtitle =
    data?.subtitle ||
    "With hosting.com's AI Sitebuilder, you can launch a custom site in minutes. No faffing around, no tech skills needed. Just follow these three steps and you’re live.";
  const image = data?.image
    ? getImageUrl(data.image)
    : "/site-builder/Frame 2147227143.png";


  return (
    <Container className="mt-20 md:mt-40 lg:mt-30 xl:mt-35 2xl:mt-54">
      <div className="grid lg:grid-cols-[48%_41%] justify-between items-center">
        <Image
          src={image}
          alt={title}
          width={1000}
          height={1000}
          className="mt-8 xs:mt-8 sm:mt-12 md:mt-16 lg:mt-0 order-2 lg:order-1"
        />
        <div className="order-1 lg:order-2">
          <SectionHeading className="mb-4">{title}</SectionHeading>

          <SectionSubHeading>{subtitle}</SectionSubHeading>

          <Button className="mt-9 md:mt-10 lg:mt-8 xl:mt-10 2xl:mt-15" size="custom" variant="primary">
            Get Started
          </Button>
        </div>
      </div>
    </Container>
  );
}
