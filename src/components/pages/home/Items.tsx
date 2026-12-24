import Container from "@/components/layout/Container";

interface Sponsor {
  id: number;
  image: string;
  status: boolean;
}

interface ItemsProps {
  sponsors?: Sponsor[];
}

export default function Items({ sponsors = [] }: ItemsProps) {
  const marqueeSponsors = sponsors.filter((sponsor) => sponsor.status);
  const marqueeLogos = [
    ...marqueeSponsors,
    ...marqueeSponsors,
    ...marqueeSponsors,
  ];

  return (
    <section className="w-full py-6 sm:py-8 md:py-10 lg:py-12 overflow-hidden">
      <Container className="my-0">
        <div className="relative flex w-full items-center justify-center">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 backdrop-blur-[2px] [mask-image:linear-gradient(to_right,black_20%,transparent_100%)] sm:hidden" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/4 backdrop-blur-[2px] [mask-image:linear-gradient(to_left,black_20%,transparent_100%)] sm:hidden" />

          <div className="hidden sm:block absolute inset-0 pointer-events-none z-10 [mask-image:linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-128px),transparent_100%)]" />

          <div className="flex w-full overflow-hidden">
            <div className="flex w-max animate-marquee items-center space-x-6 sm:space-x-8 md:space-x-10 lg:space-x-12 xl:space-x-14">
              {marqueeLogos.map((sponsor, index) => (
                <div
                  key={`${sponsor.id}-${index}`}
                  className="flex shrink-0 items-center justify-center p-1.5 sm:p-2 w-auto transition-all duration-300"
                >
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_IMAGE_URL}${sponsor.image}`}
                    alt={`Sponsor ${sponsor.id}`}
                    className="h-5 w-auto object-contain sm:h-6 md:h-7 lg:h-8 xl:h-9"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
