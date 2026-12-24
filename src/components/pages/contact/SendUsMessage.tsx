"use client";

import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import Button from "@/components/ui/button";
import { isAxiosError } from "axios";
import { FormEvent, useState } from "react";
import { postApi } from "@/lib/apiHandler";

const initialFormData = {
  first_name: "",
  last_name: "",
  email: "",
  number: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionMessage(null);

    try {
      const response = await postApi("/contacts", formData);
      const successMessage = response.data?.message;

      setSubmissionMessage({
        type: "success",
        text:
          typeof successMessage === "string"
            ? successMessage
            : "Your message has been sent successfully.",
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
            : "Unable to send your message. Please try again."),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 md:py-20 lg:py-24 xl:py-26 2xl:py-30">
      <div className="text-center">
        <div className="2xl:max-w-4xl lg:max-w-2xl max-w-xl mx-auto px-4 md:px-6 lg:px-4 xl:px-6 2xl:px-8">
          <SectionHeading className="mb-2">We&apos;re Ready To Help You Send Us Message</SectionHeading>
          <SectionSubHeading className="">Whether you have service inquiries or partnership ideas, we&apos;re always happy to connect.</SectionSubHeading>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-[77%] lg:w-[50%] mx-auto space-y-5 md:space-y-4 lg:space-y-3.5 xl:space-y-4.5 2xl:space-y-5 mt-8 md:mt-10 lg:mt-12 xl:mt-14 2xl:mt-16"
        >
          <div className="grid grid-cols-1 gap-5 md:gap-4 lg:gap-2.5 xl:gap-4 2xl:gap-5 lg:grid-cols-2">
            <Input name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} />

            <Input name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} />
          </div>

          <div className="grid grid-cols-1 gap-5 md:gap-4 lg:gap-2.5 xl:gap-4 2xl:gap-5 lg:grid-cols-2">
            <Input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />

            <Input name="number" placeholder="Phone Number" value={formData.number} onChange={handleChange} />
          </div>

          <Input name="subject" placeholder="Enter Subject" value={formData.subject} onChange={handleChange} />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            className="w-full h-12 md:h-16 lg:h-10.5 xl:h-13 2xl:h-20 rounded-lg shadow-[inset_0px_2.44px_4.88px_0px_#99B0F42B,0px_3.66px_4.88px_0px_#99B0F436] border border-border px-3 md:px-6.5 lg:px-2.5 xl:px-4 2xl:px-4 text-[14.5px] md:text-sm lg:text-base xl:text-lg 2xl:text-xl py-3 md:py-3 lg:py-2.5 xl:py-3 2xl:py-4 outline-none focus:border-primary dark:focus:border-foreground-secondary focus:ring-2 focus:ring-primary/20 dark:focus:ring-foreground-secondary/20 transition-all duration-300"
          />

          <div className="flex h-12 md:h-16 lg:h-10.5 xl:h-13 2xl:h-16 items-center justify-between rounded-[6px] shadow-[inset_0px_2.44px_4.88px_0px_#99B0F42B,0px_3.66px_4.88px_0px_#99B0F436] border border-[#9396D84D] bg-transparent px-3 md:px-6.5 lg:px-2.5 xl:px-4 2xl:px-4">
            <label className="flex cursor-pointer items-center gap-2 md:gap-3 lg:gap-1.5 xl:gap-2 2xl:gap-3">
              <input type="checkbox" className="peer sr-only" />

              <span className="flex size-6 md:size-7 lg:size-5.5 xl:size-6.5 2xl:size-8 shrink-0 items-center justify-center rounded-[4px] border border-[#c7cdf4] bg-transparent transition-all duration-200 peer-checked:bg-[#315cf5] peer-checked:after:block peer-checked:after:h-1.5 peer-checked:after:w-3 peer-checked:after:rotate-[-45deg] peer-checked:after:border-b-2 peer-checked:after:border-l-2 peer-checked:after:border-white peer-checked:after:content-['']" />

              <span className="text-xs sm:text-sm md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-semibold text-[#3d4167]">I&apos;m not a robot</span>
            </label>

            <div className="flex flex-col items-center shrink-0">
              <div className="relative flex size-8 md:size-9 lg:size-7 xl:size-8 2xl:size-10 items-center justify-center">
                <div className="absolute size-6 md:size-7 lg:size-5.5 xl:size-6.5 2xl:size-8 rounded-full border-[5px] md:border-[5px] border-[#4285f4] border-r-[#efefef] border-b-[#999999]" />

                <span className="relative text-[8px] md:text-[9px] font-bold text-[#4285f4]">↻</span>
              </div>

              <span className="mt-0.5 text-[8px] md:text-[9px] text-[#999999]">reCAPTCHA</span>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="group w-full flex h-12 md:h-16 lg:h-10.5 xl:h-13 2xl:h-16 items-center justify-center px-6 text-sm md:text-base lg:text-sm xl:text-base 2xl:text-lg "
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </Button>

          {submissionMessage && (
            <p
              role={submissionMessage.type === "error" ? "alert" : "status"}
              className={`text-sm md:text-base ${
                submissionMessage.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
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
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
}) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    className="h-12 md:h-16 lg:h-10.5 xl:h-13 2xl:h-16 w-full rounded-lg shadow-[inset_0px_2.44px_4.88px_0px_#99B0F42B,0px_3.66px_4.88px_0px_#99B0F436] border border-border px-3 md:px-6.5 lg:px-2.5 xl:px-4 2xl:px-4 text-[14.5px] md:text-sm lg:text-base xl:text-lg 2xl:text-xl outline-none transition-all duration-300 focus:border-primary dark:focus:border-foreground-secondary focus:ring-2 focus:ring-primary/20 dark:focus:ring-foreground-secondary/20"
    />
  );
}
