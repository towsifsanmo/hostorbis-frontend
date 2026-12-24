// import Container from "@/components/layout/Container";
// import SectionHeading from "@/components/shared/typography/SectionHeading";
// import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

// const toolsData = [
//   {
//     title: "Delegated access.",
//     description:
//       "Add your team or your client to an account, and remove them when the project ends.",
//   },
//   {
//     title: "Transfer sites between accounts",
//     description:
//       "Hand a site over to your client, or take one on, without a messy migration.",
//   },
//   {
//     title: "Flexible billing.",
//     description:
//       "You pay and bill the client, or hand billing to them. Your call, per site.",
//   },
//   {
//     title: "Free migrations",
//     description:
//       "We move new client sites onto our platform for you, at no charge.",
//   },
//   {
//     title: "One dashboard.",
//     description: "Every client site in one place.",
//   },
// ];

// export default function ToolsSection() {
//   return (
//     <section className="py-12 sm:py-16 md:py-20 font-sans min-h-screen flex items-center justify-center">
//       <Container className="flex flex-col items-center gap-12 md:gap-16 max-w-4xl">
//         {/* Top Header Section */}
//         <div className="flex flex-col items-center text-center gap-4 max-w-2xl">
//           <SectionHeading className="text-[32px] sm:text-4xl md:text-5xl font-bold">
//             The tools to run client work with us
//           </SectionHeading>

//           <SectionSubHeading className="text-base sm:text-lg md:text-xl leading-relaxed">
//             The day-to-day of running sites for clients should be simple. Add
//             your team or your client to any account with the right level of
//             access, hand a finished site over or take one on by transferring it
//             between accounts, and bring new client sites onto our platform for
//             free. See it all from one place.
//           </SectionSubHeading>
//         </div>

//         {/* Dynamic Cards Stack */}
//         <div className="w-full flex flex-col gap-4 sm:gap-6 max-w-2xl">
//           {toolsData.map((item, index) => (
//             <div
//               key={index}
//               className="bg-[#C6D3FB]/80 rounded-2xl p-6 sm:p-8 flex flex-col gap-3 shadow-sm"
//             >
//               <h2 className="text-xl sm:text-2xl font-bold urbanist">
//                 {item.title}
//               </h2>
//               <p className="text-base sm:text-lg font-medium leading-relaxed">
//                 {item.description}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Bottom CTA Section */}
//         <div className="flex flex-col items-center text-center gap-6 max-w-2xl">
//           <SectionHeading className="text-[28px] sm:text-3xl md:text-4xl font-bold">
//             Want to offer hosting under your own brand?
//           </SectionHeading>

//           <SectionSubHeading className="text-base sm:text-lg leading-relaxed">
//             That's a different thing from partnering. If you'd rather sell
//             hosting yourself, our reseller platform gives you white-label
//             cPanel and WHM: you set the prices, we run the servers.
//           </SectionSubHeading>

//           <button className="mt-2 bg-[#1B51F4] hover:bg-[#1543CD] text-white font-medium px-6 py-3.5 rounded-lg transition-colors duration-200">
//             Explore Reseller Hosting
//           </button>
//         </div>
//       </Container>
//     </section>
//   );
// }

import Container from "@/components/layout/Container";
import Button from "@/components/shared/Button";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

const toolsData = [
  {
    title: "Delegated access.",
    description:
      "Add your team or your client to an account, and remove them when the project ends.",
  },
  {
    title: "Transfer sites between accounts",
    description:
      "Hand a site over to your client, or take one on, without a messy migration.",
  },
  {
    title: "Flexible billing.",
    description:
      "You pay and bill the client, or hand billing to them. Your call, per site.",
  },
  {
    title: "Free migrations",
    description:
      "We move new client sites onto our platform for you, at no charge.",
  },
  {
    title: "One dashboard.",
    description: "Every client site in one place.",
  },
];

export default function ToolsSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 font-sans min-h-screen flex items-center justify-center">
      <Container className="flex flex-col items-center gap-12 md:gap-16 max-w-5xl">
        <div className="flex flex-col items-center text-center gap-4 max-w-2xl">
          <SectionHeading className="text-[32px] sm:text-4xl md:text-5xl font-bold">
            The tools to run client work with us
          </SectionHeading>

          <SectionSubHeading className="text-base sm:text-lg md:text-xl leading-relaxed">
            The day-to-day of running sites for clients should be simple. Add
            your team or your client to any account with the right level of
            access, hand a finished site over or take one on by transferring it
            between accounts, and bring new client sites onto our platform for
            free. See it all from one place.
          </SectionSubHeading>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {toolsData.map((item, index) => (
            <div
              key={index}
              className="bg-[#C4CDFA] rounded-2xl p-6 sm:p-8 flex flex-col gap-3"
            >
              <h2 className="text-xl sm:text-2xl font-bold urbanist">
                {item.title}
              </h2>
              <p className="text-base sm:text-lg font-medium leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start  gap-6 max-w-2xl">
          <SectionHeading className="text-[28px] sm:text-3xl md:text-4xl font-bold">
            Want to offer hosting under your own brand?
          </SectionHeading>

          <SectionSubHeading className="text-base sm:text-lg font-medium">
            That's a different thing from partnering. If you'd rather sell
            hosting yourself, our reseller platform gives you white-label cPanel
            and WHM: you set the prices, we run the servers.
          </SectionSubHeading>

       
          <Button size="md">
            Explore Reseller Hosting
          </Button>
        </div>
      </Container>
    </section>
  );
}
