import { cn } from "@/lib/utils";
import Image from "next/image";
import Button from "@/components/ui/button";
import { GiPaperClip } from "react-icons/gi";
import { MdSend } from "react-icons/md";


const questions = [
    "How do I transfer my domain?",
    "Where can I find my latest invoice?",
    "Can I speak with a live agent?",
];

export default function MessageWidget({ containerClassName }: { containerClassName: string }) {
    return (
        <div className={cn("overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl", containerClassName)}>
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-gray-100 px-2 xl:px-4 py-3 lg:py-2 2xl:py-4">
                <Image
                    src="/icons/messenger.png"
                    alt="messenger"
                    width={1000}
                    height={500}
                    className="w-6 lg:w-[1.5vw] aspect-square"
                />

                <h2 className="text-xl lg:text-[1vw] font-semibold text-gray-900">
                    Messenger
                </h2>
            </div>

            {/* Welcome Card */}
            <div className="px-2 xl:px-3 pt-4 lg:pt-2 xl:pt-3">
                <div className="flex items-center gap-1.5 xl:gap-2 2xl:gap-3 rounded-sm bg-primary/10 p-2 lg:p-1 2xl:p-2">

                    <Image
                        src="/icons/hostorbis.png"
                        alt="messenger"
                        width={1000}
                        height={500}
                        className="w-6 lg:w-[1.5vw] aspect-square"
                    />
                    <p className="text-[15px] lg:text-[0.8vw] font-semibold text-primary">
                        Hey, an agent will be there with you
                    </p>
                </div>
            </div>

            {/* Questions */}
            <div className="px-2 xl:px-4 pt-4 lg:pt-1.5 xl:pt-3 2xl:pt-5">
                <h3 className="mb-3 lg:mb-2 xl:mb-3 text-xl lg:text-[1vw] font-semibold text-gray-800">
                    Common questions
                </h3>

                <div className="space-y-3 lg:space-y-1.5 2xl:space-y-2">
                    {questions.map((question) => (
                        <Button
                            key={question}
                            variant="secondary"
                            shape="pill"
                            size="sm"
                            className="block w-fit px-2.5 py-1 xl:py-1.5 text-left lg:text-[0.7vw] font-normal text-gray-800 bg-white hover:bg-gray-50 border border-gray-200 h-auto"
                        >
                            {question}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Input */}
            <div className="mt-4 lg:mt-3 2xl:mt-5 border-t border-gray-100 py-4 lg:pt-3 p-1.5 xl:p-2 2xl:p-3">
                <div className="flex items-center 2xl:rounded-lg rounded-sm border border-gray-200 px-1.5 xl:px-2 2xl:px-3 py-2 lg:py-1 xl:py-1.5 2xl:py-2">
                    <input
                        type="text"
                        placeholder="How can we help?"
                        className="bg-transparent lg:text-[1vw] outline-none placeholder:text-gray-400 flex-1"
                    />

                    <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-gray-500 hover:text-gray-700 mr-3 lg:mr-2 w-6 h-6 lg:w-[1.2vw] lg:h-[1.2vw]"
                        aria-label="Attach file"
                    >
                        <GiPaperClip className="w-6 h-6 lg:w-full" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon-sm"
                        shape="pill"
                        className="text-primary/90 hover:text-primary lg:w-[1.5vw] lg:h-[1.5vw] flex items-center justify-center p-0"
                        aria-label="Send message"
                    >
                        <MdSend fill="currentColor" className="-rotate-45 lg:w-[1.3vw]" />
                    </Button>
                </div>
            </div>
        </div>
    );
}