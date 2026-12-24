import Container from "@/components/layout/Container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import bgimg from "@/assets/cpanel/perfecthosting.png";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SafeSvgIcon from "@/components/shared/SafeSvgIcon";

interface Solution {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface SolutionsProps {
  solutions?: Solution[];
}

export default function Solutions({ solutions = [] }: SolutionsProps) {
  return (
    <section className="relative overflow-hidden bg-background py-10 sm:py-12 lg:py-16">
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat dark:hidden"
        style={{
          backgroundImage: bgimg?.src ? `url(${bgimg.src})` : undefined,
        }}
      />
      <Container className="relative my-0">
        <div className="text-center mb-6 sm:mb-8 lg:mb-10">
          <SectionHeading className="mb-0">We offer complete web hosting solutions</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {solutions.map((item) => {
            return (
              <Card
                key={item.id}
                className="h-full w-full rounded-2xl bg-[#99B0F4]/35 dark:bg-background-secondary border border-border shadow-none p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <CardHeader className="p-0">
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-black shadow-sm dark:bg-background dark:text-foreground dark:shadow-none mb-3 sm:mb-4 shrink-0 text-lg sm:text-xl">
                      <SafeSvgIcon
                        svg={item.icon}
                        className="[&>svg]:h-[1em] [&>svg]:w-[1em]"
                      />
                    </div>

                    <CardTitle className="text-base sm:text-lg lg:text-xl font-bold urbanist leading-snug tracking-tight mb-2 text-foreground">
                      {item.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-0">
                    <p className="text-xs sm:text-sm font-normal leading-relaxed text-foreground-secondary">
                      {item.description}
                    </p>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
