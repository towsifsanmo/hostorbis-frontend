import Container from "@/components/layout/Container";
import ReviewCard, { Testimonial } from "@/components/shared/ReviewCard";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

export interface WordpressReview {
  id: number;
  name?: string | null;
  content?: string | null;
  rating?: number | null;
  publish_date?: string | null;
  status?: boolean;
}

const fallbackReviews: Testimonial[] = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  name: "Kit Graham",
  date: "08/06/2026",
  rating: 4.5,
  review: "Easy setup, stable uptime, and excellent speed. This BDIX hosting service has been a great choice for our growing website.",
}));

export default function Reviews({ reviews }: { reviews?: WordpressReview[] }) {
  const activeReviews = (reviews ?? []).filter((review) => review.status !== false);
  const reviewsData: Testimonial[] =
    activeReviews.length > 0
      ? activeReviews.map((review) => ({
          id: review.id,
          name: review.name ?? "",
          date: review.publish_date ?? "",
          rating: review.rating ?? 0,
          review: review.content ?? "",
        }))
      : fallbackReviews;
  const doubleReviews = [...reviewsData, ...reviewsData];
  return (
    <div className="mt-16 md:mt-32 lg:mt-40 xl:mt-50 2xl:mt-73">
      <Container className="">
        <div className="2xl:max-w-4xl lg:max-w-2xl max-w-xl  ">
          <SectionHeading className="mb-2">
            Trusted by those who trust
            <br />
            WordPress most
          </SectionHeading>
          <SectionSubHeading className="">
            Thousands of creators, agencies, and businesses rely on our platform every day for performance, security, and expert support. Here’s what they have
            to say.
          </SectionSubHeading>
        </div>
      </Container>
      <div className="relative mt-6 md:mt-12  lg:mt-17 xl:mt-22 2xl:mt-30 flex flex-col gap-4 overflow-hidden sm:gap-6">
        <div className="flex w-full overflow-hidden">
          <div className="animate-marquee-left flex gap-4 sm:gap-6">
            {doubleReviews.map((item, index) => (
              <ReviewCard key={`row1-${index}`} testimonial={item} />
            ))}
          </div>
        </div>
        <div className="flex w-full overflow-hidden">
          <div className="animate-marquee-right flex gap-4 sm:gap-6">
            {doubleReviews.map((item, index) => (
              <ReviewCard key={`row2-${index}`} testimonial={item} />
            ))}
          </div>
        </div>
        <div className="flex w-full overflow-hidden md:hidden">
          <div className="animate-marquee-left flex gap-4">
            {doubleReviews.map((item, index) => (
              <ReviewCard key={`row3-${index}`} testimonial={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
