"use client";

import React, { useState } from "react";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import Container from "../layout/Container";
import SectionHeading from "./typography/SectionHeading";
import Button from "@/components/ui/button";
import faqImage from "@/assets/home/faqbg.jpeg";
import { cn } from "@/lib/utils";

type FAQ = {
  id?: number;
  question: string;
  answer: string;
  status?: boolean;
};

const defaultFaqs: FAQ[] = [
  {
    question: "What is BDIX Reseller Hosting?",
    answer:
      "BDIX hosting refers to web hosting services that utilize the Bangladesh Internet Exchange (BDIX) network, allowing for faster data transfer and improved connectivity for local users.",
  },
  {
    question: "Who should use BDIX Reseller Hosting?",
    answer: "We provide premium hosting services with industry-leading uptime and performance.",
  },
  {
    question: "Is Host Orbis a secure web hosting provider?",
    answer: "Yes. We offer free SSL, DDoS protection, malware scanning, regular backups, and advanced server security.",
  },
  {
    question: "Can I transfer my existing website to Host Orbis?",
    answer: "Absolutely! Our team provides free website migration with minimal downtime.",
  },
  {
    question: "Do you offer 24/7 customer support?",
    answer: "Yes. Our technical support team is available 24/7 via live chat, email, and ticket system.",
  },
];

interface FaqProps {
  containerClassname?: string;
  faqs?: FAQ[];
}

export default function Faq({
  containerClassname = "2xl:mt-16",
  faqs = defaultFaqs,
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const activeFaqs = faqs.filter((faq) => faq.status !== false);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };
  return (
    <div className={cn("relative w-full bg-cover bg-center bg-no-repeat", containerClassname)}>
      <Container className="py-9 md:py-12 space-y-6 lg:space-y-10">
        {/* <SectionHeading className="text-center font-bold text-[28px] sm:text-3xl md:text-[58px] lg:text-[38px] xl:text-5xl 2xl:text-[72px] leading-[1.2]">
          Frequently Asked Questions
        </SectionHeading> */}
        <SectionHeading className="text-center">Frequently Asked Questions</SectionHeading>

        <div className="mx-auto lg:w-[78%] space-y-2 md:space-y-4 md:mt-9 lg:mt-13 2xl:mt-16">
          {activeFaqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.id ?? index}
                onClick={() => toggleFAQ(index)}
                className="overflow-hidden rounded-sm md:rounded-md lg:rounded-xl xl:rounded-2xl 2xl:rounded-3xl border border-primary/10 shadow-[0_0_3px_rgba(59,130,246,0.35)] transition-all px-2 sm:px-6 lg:px-8 py-2 sm:py-4 lg:py-5 xl:py-8 2xl:py-10 cursor-pointer"
              >
                <div className="flex w-full items-center justify-between gap-4 text-left">
                  <h3 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug">{faq.question}</h3>

                  {isOpen ? (
                    <BiChevronUp className="h-5 w-5 sm:h-6 sm:w-6 2xl:size-12 flex-shrink-0" />
                  ) : (
                    <BiChevronDown className="h-5 w-5 sm:h-6 sm:w-6 2xl:size-12 flex-shrink-0" />
                  )}
                </div>

                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 mt-2 md:mt-1 lg:mt-2 xl:mt-3 2xl:mt-4" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-xs leading-[1.5] font-normal lg:text-sm xl:text-base 2xl:text-lg text-foreground-secondary">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
