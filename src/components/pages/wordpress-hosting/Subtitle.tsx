import BannerSubTitle from '@/components/shared/typography/BannerSubTitle'
import { cn } from '@/lib/utils'

export default function Subtitle({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <BannerSubTitle className={cn('text-start text-[13.5px] xs:text-[17px] sm:text-[19px] md:text-[28px] lg:text-[12.6px] xl:text-base 2xl:text-2xl leading-[1.2]!', className)}>
            {children}
        </BannerSubTitle>
    )
}
