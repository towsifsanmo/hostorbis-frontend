import ReviewCard, { Testimonial } from "@/components/shared/ReviewCard";
import background from "@/assets/home/background2.webp";
import SectionHeading from "@/components/shared/typography/SectionHeading";

interface Review {
  id: number;
  name: string;
  content: string;
  rating: number;
  publish_date: string;
  status: boolean;
}

interface TestimonialsSectionProps {
  reviews?: Review[];
}

export default function TestimonialsSection({
  reviews = [],
}: TestimonialsSectionProps) {
  const reviewsData: Testimonial[] = reviews
    .filter((review) => review.status)
    .map((review) => ({
      id: review.id,
      name: review.name,
      date: review.publish_date,
      rating: review.rating,
      review: review.content,
    }));
  const doubleReviews = [...reviewsData, ...reviewsData];

  return (
    <section
      className="relative w-full overflow-hidden bg-background bg-[image:var(--bg-image)] bg-center bg-cover bg-no-repeat dark:bg-none py-10 md:py-14 lg:py-16 xl:py-20"
      style={{ "--bg-image": `url(${background.src})` } as React.CSSProperties}
    >
      <SectionHeading className="text-center">
        Why Customers Choose Us
      </SectionHeading>

      <div className="relative mt-6 flex flex-col gap-3 overflow-hidden sm:mt-8 sm:gap-4">
        <div className="flex w-full overflow-hidden">
          <div className="animate-marquee-left flex gap-3 sm:gap-4">
            {doubleReviews.map((item, index) => (
              <ReviewCard key={`row1-${index}`} testimonial={item} />
            ))}
          </div>
        </div>
        <div className="flex w-full overflow-hidden">
          <div className="animate-marquee-right flex gap-3 sm:gap-4">
            {doubleReviews.map((item, index) => (
              <ReviewCard key={`row2-${index}`} testimonial={item} />
            ))}
          </div>
        </div>
        <div className="flex w-full overflow-hidden md:hidden">
          <div className="animate-marquee-left flex gap-3">
            {doubleReviews.map((item, index) => (
              <ReviewCard key={`row3-${index}`} testimonial={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
