// import Container from "@/components/layout/Container";
// import SectionHeading from "@/components/shared/typography/SectionHeading";
// import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

// export default function PartnershipSection() {
//   return (
//     <section className="py-12 sm:py-16 md:py-20 font-sans min-h-screen flex items-center justify-center">
//       <Container className="flex flex-col items-center gap-10 md:gap-14">
//         <div className="flex flex-col items-center text-center gap-4 max-w-lg sm:max-w-xl md:max-w-2xl">
  
//           <SectionHeading className="text-[32px] sm:text-4xl md:text-5xl ">
//             A partnership build to grow with you
//           </SectionHeading>
  
//           <SectionSubHeading className="text-lg sm:text-xl md:text-2xl">
//             As we grow, you grow. More customers looking for help means more
//             work heading your way, and a bigger community to build alongside.
//             We're in this for the long run, and we want you in it with us.
//           </SectionSubHeading>
//         </div>

//         <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//           <div className="bg-[#99B0F4]/80 rounded-lg p-6 sm:p-8 flex flex-col items-start gap-6 shadow-sm">
//             <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#798CF3] text-white font-bold text-lg sm:text-xl flex items-center justify-center">
//               01
//             </div>
//             <div className="flex flex-col gap-3">
//               <h2 className="text-xl sm:text-2xl font-bold urbanist">
//                 Apply
//               </h2>
//               <p className="text-base sm:text-lg font-medium leading-relaxed">
//                 Start a chat with Orbi and explain who you are and say you want
//                 to join the partner programme. Orbi will take basic information
//                 and pass it to the team.
//               </p>
//             </div>
//           </div>
//           <div className="bg-[#99B0F4]/80 rounded-lg p-6 sm:p-8 flex flex-col items-start gap-6 shadow-sm">
//             <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#798CF3] text-white font-bold text-lg sm:text-xl flex items-center justify-center">
//               02
//             </div>
//             <div className="flex flex-col gap-3">
//               <h2 className="text-xl sm:text-2xl font-bold urbanist">
//                       A quick onboarding call
//               </h2>
//               <p className="text-base sm:text-lg font-medium leading-relaxed">
//                 A real conversation, not a screening interrogation. We want to
//                 understand your agency, your clients, and where we can genuinely
//                 help.
//               </p>
//             </div>
//           </div>
//           <div className="bg-[#99B0F4]/80 rounded-lg p-6 sm:p-8 flex flex-col items-start gap-6 shadow-sm">
//             <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#798CF3] text-white font-bold text-lg sm:text-xl flex items-center justify-center">
//               03
//             </div>
//             <div className="flex flex-col gap-3">
//               <h2 className="text-xl sm:text-2xl font-bold urbanist">
//                 We review, personally
//               </h2>
//               <p className="text-base sm:text-lg font-medium leading-relaxed">
//             We read every application ourselves. If it's a fit, you're in.
//               </p>
//             </div>
//           </div>

     
//         </div>
//       </Container>
//     </section>
//   );
// }





import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

const partnershipSteps = [
  {
    stepNumber: "01",
    title: "Apply",
    description:
      "Start a chat with Orbi and explain who you are and say you want to join the partner programme. Orbi will take basic information and pass it to the team.",
  },
  {
    stepNumber: "02",
    title: "A quick onboarding call",
    description:
      "A real conversation, not a screening interrogation. We want to understand your agency, your clients, and where we can genuinely help.",
  },
  {
    stepNumber: "03",
    title: "We review, personally",
    description:
      "We read every application ourselves. If it's a fit, you're in.",
  },
];

export default function PartnershipSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 font-sans min-h-screen flex items-center justify-center">
      <Container className="flex flex-col items-center gap-10 md:gap-14">
        <div className="flex flex-col items-center text-center gap-4 max-w-lg sm:max-w-xl md:max-w-2xl">
          <SectionHeading className="text-[32px] sm:text-4xl md:text-5xl">
            A partnership build to grow with you
          </SectionHeading>

          <SectionSubHeading className="text-lg sm:text-xl md:text-2xl">
            As we grow, you grow. More customers looking for help means more
            work heading your way, and a bigger community to build alongside.
            We're in this for the long run, and we want you in it with us.
          </SectionSubHeading>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {partnershipSteps.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-[#99B0F4]/80 rounded-lg p-6 sm:p-8 flex flex-col items-start gap-6 shadow-sm"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#798CF3] text-white font-bold text-lg sm:text-xl flex items-center justify-center">
                {step.stepNumber}
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="text-xl sm:text-2xl font-bold urbanist">
                  {step.title}
                </h2>
                <p className="text-base sm:text-lg font-medium leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}