import React from "react";
import {
  FiGlobe,
  FiHeadphones,
  FiAward,
  FiCpu,
  FiShield,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

export interface WoocommerceProfessionalItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
}

export default function Woocommerce({
  items,
}: {
  items?: WoocommerceProfessionalItem[];
}) {
  const features = [
    {
      icon: (
        <FiGlobe className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
      ),
      title: "Global data centers",
      description:
        "Your customers are everywhere. Your hosting should be too. We deploy your site closer to your audience for genuinely faster load times, not just better ping tests.",
    },
    {
      icon: (
        <FiHeadphones className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
      ),
      title: "Support that's actually helpful",
      description:
        "Real engineers available 24/7/365 via chat, phone, or ticket. No scripts, no runarounds.",
    },
    {
      icon: (
        <FiAward className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
      ),
      title: "No fine print",
      description:
        "Transparent pricing and features. No hidden caps or surprise throttling during traffic spikes.",
    },
    {
      icon: (
        <FiCpu className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
      ),
      title: "Tech that keeps up with you",
      description:
        "AMD EPYC CPUs, NVMe storage, and LiteSpeed caching. Current infrastructure, not legacy hardware.",
    },
    {
      icon: (
        <FiShield className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
      ),
      title: "Trusted by millions",
      description:
        "Over 3 million sites worldwide trust us with their hosting. We've been doing this long enough to know what works.",
    },
  ];

  const displayFeatures =
    items && items.length > 0
      ? items.map((item, index) => ({
          id: item.id,
          title: item.title ?? "",
          description: item.subtitle ?? "",
          icon: features[index % features.length].icon,
        }))
      : features.map((feature, index) => ({ id: index, ...feature }));

  return (
    <section className="w-full py-10 sm:py-12 md:py-14 lg:py-16">
      <Container className="my-0">
        <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
          <div className="flex flex-col gap-2 sm:gap-3">
            <SectionHeading className="mb-0">
              Built for WooCommerce <br /> Professionals
            </SectionHeading>
            <SectionSubHeading>
              What makes us the best in the business.
            </SectionSubHeading>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {displayFeatures.map((feature) => (
              <Card
                key={feature.id}
                className="bg-linear-to-b from-[#131CB5] via-[#131CB5] to-[#3940C2] text-white p-4 sm:p-5 rounded-xl border-0 shadow-none flex flex-col items-start justify-start gap-3 sm:gap-4"
              >
                <CardHeader className="p-0 space-y-2.5 sm:space-y-3">
                  <div className="w-10 h-10 rounded-full bg-linear-to-b from-[#788DFF] to-[#8797F0] flex items-center justify-center shrink-0">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-sm sm:text-base font-bold leading-snug text-white p-0">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-xs sm:text-sm xl:text-xs text-white/90 leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
