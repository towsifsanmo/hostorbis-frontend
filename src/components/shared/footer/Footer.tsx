"use client";

import Container from "@/components/layout/Container";
import Button from "@/components/shared/Button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useState } from "react";
import { IoIosSend } from "react-icons/io";
import { isAxiosError } from "axios";
import { postApi } from "@/lib/apiHandler";
import Logo from "../logo";
import "./footer.css";

const links = [
  {
    heading: "Hosting",
    items: [
      { label: "Bdix Shared Hosting", href: "/hosting/bdix-shared" },
      { label: "Corporate Hosting", href: "/hosting/corporate" },
      { label: "Uddokta Hosting", href: "/hosting/uddokta" },
      { label: "Student Hosting", href: "/hosting/student" },
      { label: "Newsportal Hosting", href: "/hosting/newsportal" },
      { label: "Testimonial", href: "/hosting/testimonial" },
    ],
  },
  {
    heading: "Reseller",
    items: [
      { label: "BDIX Reseller Hosting", href: "/reseller/bdix" },
      { label: "USA Reseller Hosting", href: "/reseller/usa" },
      { label: "BDIX Root Reseller", href: "/reseller/bdix-root" },
      { label: "USA Root Reseller", href: "/reseller/usa-root" },
    ],
  },
  {
    heading: "Domain",
    items: [
      { label: "Domain Registration", href: "/domain-registration" },
      { label: "Transfer Domain", href: "/domain/transfer" },
      { label: "Free Domain", href: "/domain/free" },
      { label: "Dot BD Documents", href: "/dot-bd-documents" },
    ],
  },
  {
    heading: "Quick Links",
    items: [
      { label: "Offer", href: "/quick/offer" },
      { label: "Affiliate", href: "/quick/affiliate" },
      { label: "Blog", href: "/quick/blog" },
      { label: "Career", href: "/quick/career" },
    ],
  },
  {
    heading: "Important Links",
    items: [
      { label: "About", href: "/important/about" },
      { label: "Contact", href: "/important/contact" },
      { label: "Privacy Policy", href: "/important/privacy-policy" },
      { label: "Terms & Conditions", href: "/important/terms-conditions" },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  const isAuthPage =
    pathname === "/signin" ||
    pathname === "/signup" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/maintenance";
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionMessage(null);

    const formData = new FormData();
    formData.append("email", email);

    try {
      const response = await postApi("/newsletter", formData);
      const successMessage = response.data?.message;

      setSubmissionMessage({
        type: "success",
        text:
          typeof successMessage === "string"
            ? successMessage
            : "You have successfully subscribed.",
      });
      setEmail("");
    } catch (error: unknown) {
      const responseMessage = isAxiosError<{ message?: unknown }>(error)
        ? error.response?.data?.message
        : undefined;

      setSubmissionMessage({
        type: "error",
        text:
          (typeof responseMessage === "string" && responseMessage) ||
          (error instanceof Error
            ? error.message
            : "Unable to subscribe. Please try again."),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthPage) return null;

  return (
    <footer className="relative w-full overflow-hidden py-4 sm:py-6 md:py-8 lg:py-12 xl:py-16 2xl:py-20">
      <Image
        src="/layout/footer-bg-light.png"
        alt=""
        fill
        sizes="100vw"
        quality={75}
        className="-z-10 object-cover object-center dark:hidden"
      />
      <Image
        src="/layout/footer-bg-dark.png"
        alt=""
        fill
        sizes="100vw"
        quality={75}
        className="-z-10 hidden object-cover object-center dark:block"
      />
      <Container className="my-0">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6 lg:gap-8 xl:gap-10 mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <div className="w-[180px] h-[50px] sm:w-[250px] sm:h-[60px] md:w-[250px] md:h-[75px] lg:w-[350px] lg:h-[90px] xl:w-[350px] xl:h-[105px] 2xl:w-[350px] 2xl:h-[120px] shrink-0">
            <Logo className="w-full h-full object-contain" />
          </div>

          <p
            className="    text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg text-[#787AA0] leading-relaxed max-w-xl xl:max-w-2xl 2xl:max-w-3xl"
          >
            Choose <span className="text-primary font-bold">Hostorbis</span>, and you’ll be on your way to a smooth and successful web hosting experience. Let’s
            make your online presence shine together!
          </p>
        </div>

        <div className="flex flex-col items-center border-y border-border py-6 sm:py-8 md:py-10 lg:py-12 xl:py-14">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl flex flex-row items-center  bg-background-secondary rounded-2xl overflow-hidden mb-8 sm:mb-10 md:mb-12 lg:mb-14 transition-all focus-within:ring-2 focus-within:ring-primary/50 border border-primary dark:border-secondary"
          >
            <input
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your Email Address"
              required
              className="w-full h-10 sm:h-11 md:h-12 lg:h-14 xl:h-16 px-4 sm:px-5 md:px-6 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl bg-transparent outline-none text-foreground placeholder:text-muted-foreground min-w-0 "
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              aria-label="Subscribe to newsletter"
              className="h-10 sm:h-11 md:h-12 lg:h-14 xl:h-16 px-4 sm:px-6 md:px-8 xl:px-10 rounded-none flex items-center justify-center shrink-0"
            >
              <IoIosSend className="text-3xl  md:text-4xl xl:text-5xl " />
            </Button>
          </form>

          {submissionMessage && (
            <p
              role={submissionMessage.type === "error" ? "alert" : "status"}
              className={`mb-6 text-sm md:text-base ${
                submissionMessage.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {submissionMessage.text}
            </p>
          )}

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-6 xl:gap-8">
            {links.map((group, indx) => (
              <div key={indx} className="flex flex-col space-y-2 sm:space-y-3 md:space-y-4">
                <h2 className="font-bold text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl dark:text-secondary text-primary mb-1 sm:mb-2 lg:mb-4">
                  {group.heading}
                </h2>

                <ul className="space-y-1.5 sm:space-y-2 md:space-y-2.5 lg:space-y-5.5">
                  {group.items.map((item, ind) => (
                    <li key={ind}>
                      <Link
                        href={item.href}
                        className="    text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg dark:text-foreground-secondary text-primary  transition-colors duration-200  inline-block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p
          className="text-[#787AA0] font-semibold text-center     text-sm
          leading-[1.5]
           pt-6 sm:pt-8 md:pt-10"
        >
          <span className="text-primary">HostOrbis</span> &copy; 2026 All Rights Reserved
        </p>
      </Container>
    </footer>
  );
}
