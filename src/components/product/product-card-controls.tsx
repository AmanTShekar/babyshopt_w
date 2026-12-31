"use client";

import { useEffect, useRef, useState } from "react";
import { ShoppingBasket } from "lucide-react";
import { getProductById } from "@/data/catalog";
import { LiquidHeart } from "@/components/motion/feedback";
import { ProgressButton, type ProgressButtonStatus } from "@/components/motion/controls";
import { useShop } from "@/components/shop-provider";

export interface WishlistButtonProps {
  productId: string;
  productName: string;
  className?: string;
}

export function WishlistButton({
  productId,
  productName,
  className,
}: WishlistButtonProps) {
  const { isSaved, toggleWishlist } = useShop();
  return (
    <LiquidHeart
      saved={isSaved(productId)}
      onToggle={() => {
        const product = getProductById(productId);
        if (product) toggleWishlist(product);
      }}
      productName={productName}
      className={className}
    />
  );
}

export interface AddToCartButtonProps {
  productId: string;
  productName: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  compactMobile?: boolean;
}

export function AddToCartButton({
  productId,
  productName,
  className,
  size = "md",
  compactMobile = false,
}: AddToCartButtonProps) {
  const { addToCart } = useShop();
  const [status, setStatus] = useState<ProgressButtonStatus>("idle");
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleAdd() {
    if (status === "loading") return;
    const product = getProductById(productId);
    if (!product) return;
    addToCart(product, wrapperRef.current);
    setStatus("success");
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setStatus("idle"), 1500);
  }

  return (
    <div ref={wrapperRef} className="w-full min-w-0">
      <ProgressButton
        status={status}
        idleLabel={compactMobile ? "Add" : "Add to cart"}
        successLabel="Added"
        icon={
          <ShoppingBasket
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
            strokeWidth={2.1}
          />
        }
        size={size}
        fullWidth
        compact={compactMobile}
        onClick={handleAdd}
        ariaLabel={
          status === "success"
            ? `${productName} added to cart`
            : `Add ${productName} to cart`
        }
        className={compactMobile ? "min-w-0 px-2.5 sm:px-5" : className}
      />
      <span className="sr-only" aria-live="polite">
        {status === "success" ? `${productName} added to cart.` : ""}
      </span>
    </div>
  );
}
