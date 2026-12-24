"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import DiscountPopupModal, {
  DiscountPopupModalProps,
  PopupVariant,
} from "./DiscountPopupModal";
import { getApi } from "@/lib/apiHandler";
import type { OfferItem } from "@/types/offer";

export interface HomeDiscountPopupProps
  extends Partial<DiscountPopupModalProps> {
  variant?: PopupVariant;
  delayMs?: number;
}

const STANDALONE_PATHS = new Set([
  "/signin",
  "/signup",
  "/login",
  "/register",
  "/maintenance",
]);

const getImageUrl = (image?: string | null) => {
  if (!image) return undefined;
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/storage/uploads/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

export default function HomeDiscountPopup({
  variant = "variant1",
  delayMs = 800,
  ...restProps
}: HomeDiscountPopupProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [popupOffer, setPopupOffer] = useState<OfferItem | null>(null);

  useEffect(() => {
    if (STANDALONE_PATHS.has(pathname)) return;

    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const loadPopupOffer = async () => {
      try {
        const res = await getApi("/offers");
        const list: OfferItem[] = res?.data?.data?.popup_offers ?? [];
        const firstActive = [...list]
          .filter((item) => item.status !== false && item.type === "popup")
          .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))[0];

        if (!active || !firstActive) return;

        setPopupOffer(firstActive);
        timer = setTimeout(() => {
          if (active) setIsOpen(true);
        }, delayMs);
      } catch {
        // Silently ignore if offers API is unavailable
      }
    };

    void loadPopupOffer();

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [delayMs, pathname]);

  if (!popupOffer) return null;

  return (
    <DiscountPopupModal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      variant={variant}
      discountPercentage={popupOffer.discount}
      badgeText={popupOffer.badge}
      title={popupOffer.title}
      highlightedTitle=""
      description={popupOffer.description}
      couponCode={popupOffer.promo_code}
      ctaText={popupOffer.button_text}
      ctaLink={popupOffer.button_url}
      targetDate={popupOffer.ends_at ?? undefined}
      imageSrc={getImageUrl(popupOffer.image)}
      {...restProps}
    />
  );
}
