import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

interface OfferHeading {
  title: string;
  subtitle: string;
}

interface OfferItem {
  id: number;
  title: string;
  subtitle: string;
  image: string | null;
  status?: boolean;
}

interface WeOfferProps {
  heading?: OfferHeading;
  items?: OfferItem[];
}

export default function WeOffer({ heading, items = [] }: WeOfferProps) {
  const activeItems = items.filter((item) => item.status !== false);

  return (
    <section className="py-10 sm:py-12 md:py-14 lg:py-16">
      <Container className="my-0 space-y-8 sm:space-y-10">
        <div className="text-center space-y-2.5 sm:space-y-3 max-w-2xl mx-auto">
          <SectionHeading className="flex-1 text-center mb-0">
            {heading?.title}
          </SectionHeading>
          <SectionSubHeading className="text-center text-muted-foreground dark:text-foreground-secondary">
            {heading?.subtitle}
          </SectionSubHeading>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full">
          {activeItems.map((item) => (
            <Card
              key={item.id}
              className="w-full p-5 sm:p-6 bg-[#F4F5FF] dark:bg-[#12142D] border border-border/80 dark:border-white/10 rounded-2xl flex flex-col text-left space-y-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white dark:bg-white/10 border border-border/60 dark:border-white/10 flex items-center justify-center p-2.5 shrink-0 shadow-2xs">
                {item.image && (
                  <div className="relative h-full w-full">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_API_IMAGE_URL}${item.image}`}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
              </div>

              <CardHeader className="p-0 space-y-1.5">
                <CardTitle className="urbanist font-bold text-base sm:text-lg text-foreground leading-snug">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm leading-relaxed text-foreground-secondary">
                  {item.subtitle}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
