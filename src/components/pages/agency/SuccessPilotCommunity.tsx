"use client";

import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Button from "@/components/ui/button";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { isAxiosError } from "axios";
import { postApi } from "@/lib/apiHandler";

interface CommunityApplication {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  subject: string;
  wordpress_sites: string;
}

const initialFormData: CommunityApplication = {
  first_name: "",
  last_name: "",
  email: "",
  phone_number: "",
  subject: "",
  wordpress_sites: "",
};

export default function SuccessPilotCommunity() {
  const [formData, setFormData] =
    useState<CommunityApplication>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionMessage(null);

    try {
      const response = await postApi(
        "/agency/community/applications",
        formData
      );
      const successMessage = response.data?.message;
      setSubmissionMessage({
        type: "success",
        text:
          typeof successMessage === "string"
            ? successMessage
            : "Application submitted successfully.",
      });
      setFormData(initialFormData);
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
            : "Unable to submit your application. Please try again."),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full py-10 sm:py-14 md:py-18 lg:py-24">
      <div className="text-center">
        <div className="2xl:max-w-4xl lg:max-w-2xl max-w-xl mx-auto px-4 md:px-6 lg:px-4 xl:px-6 2xl:px-8">
          <SectionHeading className="mb-2">
            The agency success pilot community
          </SectionHeading>

          <SectionSubHeading className="">
            Simply put, what we want to offer you is a seat at the table to
            help shape what we do for you. To be listened to and understood.
            To see your feedback being acted on. And to be supported. We&apos;re
            working on it now.
          </SectionSubHeading>

          <p className="text-center font-bold text-xs md:text-sm lg:text-base xl:text-lg 2xl:text-xl text-foreground mt-2">
            You&apos;re invited to build it with us.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-[77%] lg:w-[50%] mx-auto space-y-5 md:space-y-4 lg:space-y-3.5 xl:space-y-4.5 2xl:space-y-5 mt-8 md:mt-10 lg:mt-12 xl:mt-14 2xl:mt-16"
        >
          <div className="grid grid-cols-1 gap-5 md:gap-4 lg:gap-2.5 xl:gap-4 2xl:gap-5 lg:grid-cols-2">
            <Input
              name="first_name"
              placeholder="First Name"
              value={formData.first_name}
              onChange={handleChange}
            />

            <Input
              name="last_name"
              placeholder="Last Name"
              value={formData.last_name}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:gap-4 lg:gap-2.5 xl:gap-4 2xl:gap-5 lg:grid-cols-2">
            <Input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />

            <Input
              name="phone_number"
              placeholder="Phone Number"
              value={formData.phone_number}
              onChange={handleChange}
            />
          </div>

          <Input
            name="subject"
            placeholder="Enter Subject"
            value={formData.subject}
            onChange={handleChange}
          />

          <textarea
            name="wordpress_sites"
            value={formData.wordpress_sites}
            onChange={handleChange}
            placeholder="Number of WordPress Sites"
            required
        className="w-full h-12 md:h-16 lg:h-10.5 xl:h-13 2xl:h-20 rounded-lg shadow-[inset_0px_2.44px_4.88px_0px_#99B0F42B,0px_3.66px_4.88px_0px_#99B0F436] border border-border px-3 md:px-6.5 lg:px-2.5 xl:px-4 2xl:px-4 text-[14.5px] md:text-sm lg:text-base xl:text-lg 2xl:text-xl py-3 md:py-3 lg:py-2.5 xl:py-3 2xl:py-4 outline-none focus:border-primary dark:focus:border-foreground-secondary focus:ring-2 focus:ring-primary/20 dark:focus:ring-foreground-secondary/20 transition-all duration-300"
          />

          <div className="flex h-12 md:h-16 lg:h-10.5 xl:h-13 2xl:h-16 items-center justify-between rounded-[6px] shadow-[inset_0px_2.44px_4.88px_0px_#99B0F42B,0px_3.66px_4.88px_0px_#99B0F436] border border-[#9396D84D] bg-transparent px-3 md:px-6.5 lg:px-2.5 xl:px-4 2xl:px-4">
            <label className="flex cursor-pointer items-center gap-2 md:gap-3 lg:gap-1.5 xl:gap-2 2xl:gap-3">
              <input type="checkbox" className="peer sr-only" />

              <span className="flex size-6 md:size-7 lg:size-5.5 xl:size-6.5 2xl:size-8 shrink-0 items-center justify-center rounded-[4px] border border-[#c7cdf4] bg-transparent transition-all duration-200 peer-checked:bg-[#315cf5] peer-checked:after:block peer-checked:after:h-1.5 peer-checked:after:w-3 peer-checked:after:rotate-[-45deg] peer-checked:after:border-b-2 peer-checked:after:border-l-2 peer-checked:after:border-white peer-checked:after:content-['']" />

              <span className="text-xs sm:text-sm md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-semibold text-[#3d4167]">
                I&apos;m not a robot
              </span>
            </label>

            <div className="flex flex-col items-center shrink-0">
              <div className="relative flex size-8 md:size-9 lg:size-7 xl:size-8 2xl:size-10 items-center justify-center">
                <div className="absolute size-6 md:size-7 lg:size-5.5 xl:size-6.5 2xl:size-8 rounded-full border-[5px] md:border-[5px] border-[#4285f4] border-r-[#efefef] border-b-[#999999]" />

                <span className="relative text-[8px] md:text-[9px] font-bold text-[#4285f4]">
                  ↻
                </span>
              </div>

              <span className="mt-0.5 text-[8px] md:text-[9px] text-[#999999]">
                reCAPTCHA
              </span>
            </div>
          </div>

          <Button
            type="submit"
            isLoading={isSubmitting}
            className="group w-full flex h-12 md:h-16 lg:h-10.5 xl:h-13 2xl:h-16 items-center justify-center px-6 text-sm md:text-base lg:text-sm xl:text-base 2xl:text-lg "
          >
            Submit
          </Button>

          {submissionMessage && (
            <p
              role={submissionMessage.type === "error" ? "alert" : "status"}
              className={
                submissionMessage.type === "error"
                  ? "text-sm text-red-600"
                  : "text-sm text-green-600"
              }
            >
              {submissionMessage.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Input({
  name,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  name: string;
  placeholder: string;
  value: string;
  onChange: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  type?: string;
}) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required
    className="h-12 md:h-16 lg:h-10.5 xl:h-13 2xl:h-16 w-full rounded-lg shadow-[inset_0px_2.44px_4.88px_0px_#99B0F42B,0px_3.66px_4.88px_0px_#99B0F436] border border-border px-3 md:px-6.5 lg:px-2.5 xl:px-4 2xl:px-4 text-[14.5px] md:text-sm lg:text-base xl:text-lg 2xl:text-xl outline-none transition-all duration-300 focus:border-primary dark:focus:border-foreground-secondary focus:ring-2 focus:ring-primary/20 dark:focus:ring-foreground-secondary/20"
    />
  );
}