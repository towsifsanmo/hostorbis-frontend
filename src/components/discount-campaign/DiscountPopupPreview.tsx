"use client";

import React, { useState } from "react";
import DiscountPopupModal, { PopupVariant } from "./DiscountPopupModal";
import Button from "@/components/ui/button";
import { Sparkles, Layers, Eye } from "lucide-react";

export default function DiscountPopupPreview() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<PopupVariant>("variant1");

  const openVariant = (variant: PopupVariant) => {
    setSelectedVariant(variant);
    setIsOpen(true);
  };

  return (
    <>
      
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#03063A]/95 text-white p-2 rounded-2xl shadow-2xl border border-primary/30 backdrop-blur-md">
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 text-xs font-semibold text-blue-200">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          <span>Discount Popup:</span>
        </div>

        <Button
          size="sm"
          variant={isOpen && selectedVariant === "variant1" ? "primary" : "ghost"}
          shape="rounded"
          onClick={() => openVariant("variant1")}
          className={`gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold ${
            isOpen && selectedVariant === "variant1"
              ? "text-white shadow-xs"
              : "bg-white/10 hover:bg-white/20 text-white"
          }`}
          leftIcon={<Layers className="h-3.5 w-3.5" />}
        >
          Variant 1 (Split)
        </Button>

        <Button
          size="sm"
          variant={isOpen && selectedVariant === "variant2" ? "primary" : "ghost"}
          shape="rounded"
          onClick={() => openVariant("variant2")}
          className={`gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold ${
            isOpen && selectedVariant === "variant2"
              ? "text-white shadow-xs"
              : "bg-white/10 hover:bg-white/20 text-white"
          }`}
          leftIcon={<Eye className="h-3.5 w-3.5" />}
        >
          Variant 2 (Aurora)
        </Button>
      </div>

      
      <DiscountPopupModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        variant={selectedVariant}
      />
    </>
  );
}
