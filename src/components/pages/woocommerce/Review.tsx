import ReviewCard, { Testimonial } from "@/components/shared/ReviewCard";
import background from "@/assets/home/background2.png";
import SectionHeading from "@/components/shared/typography/SectionHeading";

export interface WoocommerceReview {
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
  review:
    "Easy setup, stable uptime, and excellent speed. This BDIX hosting service has been a great choice for our growing website.",
}));

export default function Review({ reviews }: { reviews?: WoocommerceReview[] }) {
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
    <section
      className={`relative w-full overflow-hidden bg-background bg-(image:--bg-image) bg-center bg-cover bg-no-repeat dark:bg-none py-12 md:py-20`}
      style={{ "--bg-image": `url(${background.src})` } as React.CSSProperties}
    >
      <SectionHeading className="text-center">
        What our customers have to say
      </SectionHeading>

      <div className="relative mt-8 flex flex-col gap-4 overflow-hidden sm:mt-12 sm:gap-6">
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
    </section>
  );
}
