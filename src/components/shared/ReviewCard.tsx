import { cn } from "@/lib/utils";
import { BsStarFill, BsStarHalf } from "react-icons/bs";

export type Testimonial = {
  id?: string | number;
  name: string;
  date: string;
  rating?: number;
  review: string;
};

type ReviewCardProps = {
  testimonial?: Testimonial;
  containerClassName?: string;
  commentClassName?: string;
  dateClassName?: string;
};

const defaultTestimonial: Testimonial = {
  name: "Kit Graham",
  date: "08/06/2026",
  rating: 4.5,
  review:
    "Easy setup, stable uptime, and excellent speed. This BDIX hosting service has been a great choice for our growing website.",
};

export default function ReviewCard({
  testimonial = defaultTestimonial,
  containerClassName,
  commentClassName,
  dateClassName,
}: ReviewCardProps) {
  const rating = testimonial.rating ?? 4.5;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  return (
    <div
      className={cn(
        "w-[210px] shrink-0 sm:w-[240px] md:w-[260px] lg:w-[280px] xl:w-[300px]",
        "flex flex-col justify-between gap-3 sm:gap-4 rounded-2xl border border-border bg-[#F1F3FE] dark:bg-[#181831] p-4 sm:p-5",
        "transition-all duration-300",
        containerClassName,
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-primary">
            {Array.from({ length: fullStars }).map((_, index) => (
              <BsStarFill
                key={index}
                className="h-3.5 w-3.5 fill-primary text-primary sm:h-4 sm:w-4"
              />
            ))}
            {hasHalfStar && (
              <BsStarHalf className="h-3.5 w-3.5 fill-primary text-primary sm:h-4 sm:w-4" />
            )}
          </div>

          <span
            className={cn(
              "text-[11px] font-normal text-[#7A8895] sm:text-xs",
              dateClassName,
            )}
          >
            {testimonial.date}
          </span>
        </div>

        <h3 className="mt-2 text-sm font-semibold text-[#F8285A] sm:mt-2.5 sm:text-base">
          {testimonial.name}
        </h3>
      </div>

      <p
        className={cn(
          "line-clamp-4 text-xs leading-relaxed sm:text-sm",
          commentClassName,
        )}
      >
        &ldquo;{testimonial.review.slice(0, 121)}
        {testimonial.review.length > 120 && "..."}&rdquo;
      </p>
    </div>
  );
}
