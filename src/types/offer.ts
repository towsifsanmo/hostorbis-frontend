export interface OfferItem {
  id: number;
  type: "page" | "popup" | string;
  is_featured: boolean;
  badge: string;
  discount: string;
  title: string;
  description: string;
  promo_code: string;
  button_text: string;
  button_url: string;
  ends_at: string | null;
  image: string | null;
  sort_order: number;
  status: boolean;
}

export interface OffersResponseData {
  page_offers?: OfferItem[];
  popup_offers?: OfferItem[];
}
