// import Container from "@/components/layout/Container";
// import ReviewCard from "@/components/shared/ReviewCard";
// import SectionHeading from "@/components/shared/typography/SectionHeading";

// export default function Testimonials() {
//     return (
//         <Container>
//             <SectionHeading className="text-center mb-8 md:mb-12 lg:mb-16 xl:mb-24">
//                 What our customers have to say
//             </SectionHeading>
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 2xl:gap-10">
//                 {
//                     Array.from({ length: 6 }).map((_, index) => (
//                         <ReviewCard
//                             key={index}
//                             containerClassName="bg-[linear-gradient(180deg,_#D7DDFF_0%,_#7D90F5_100%)]"
//                             commentClassName="text-black"
//                             dateClassName="text-gray-500"
//                         />
//                     ))
//                 }
//             </div>
//         </Container>
//     )
// }













import ReviewCard, { Testimonial } from "@/components/shared/ReviewCard";
import background from "@/assets/home/background2.png";
import SectionHeading from "@/components/shared/typography/SectionHeading";

interface ApiTestimonial {
  id: number;
  name: string;
  content: string;
  rating: number;
  publish_date: string;
  status: boolean;
}

interface TestimonialsProps {
  testimonials?: ApiTestimonial[];
}

export default function Testimonials({ testimonials = [] }: TestimonialsProps) {
  const reviewsData: Testimonial[] = testimonials
    .filter((item) => item.status)
    .map((item) => ({
      id: item.id,
      name: item.name,
      date: item.publish_date,
      rating: item.rating,
      review: item.content,
    }));
  const doubleReviews =
    reviewsData.length > 0
      ? [...reviewsData, ...reviewsData]
      : [
          {
            id: 0,
            name: "Kit Graham",
            date: "08/06/2026",
            rating: 4.5,
            review:
              "Easy setup, stable uptime, and excellent speed. This BDIX hosting service has been a great choice for our growing website.",
          },
          {
            id: 1,
            name: "Kit Graham",
            date: "08/06/2026",
            rating: 4.5,
            review:
              "Easy setup, stable uptime, and excellent speed. This BDIX hosting service has been a great choice for our growing website.",
          },
        ];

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
