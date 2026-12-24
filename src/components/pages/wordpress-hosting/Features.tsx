import { cn } from '@/lib/utils'
import React from 'react'
import { RiCheckboxCircleFill } from 'react-icons/ri'

export default function Features({ features, containerClassName }: { features: string[], containerClassName?: string }) {
    return (
        <div className={cn('text-primary dark:text-foreground-secondary space-y-1 md:space-y-2 lg:space-y-0.5 xl:space-y-1 2xl:space-y-2 mt-5 md:mt-10 lg:mt-5 xl:mt-4 2xl:mt-7.5 text-[10px] xs:text-sm sm:text-base md:text-[19.8px] lg:text-[10.5px] xl:text-[13.5px] 2xl:text-xl', containerClassName)}>
            {
                features.map((feature, index) => {
                    return (
                        <p className='flex  gap-2' key={index}>
                            <RiCheckboxCircleFill />
                            {feature}
                        </p>
                    )
                })
            }

        </div>
    )
}
