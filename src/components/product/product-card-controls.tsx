"use client";

import { useEffect, useRef, useState } from "react";
import { ShoppingBasket } from "lucide-react";
import type { Product } from "@/data/catalog";
import { LiquidHeart } from "@/components/motion/feedback";
import { ProgressButton, type ProgressButtonStatus } from "@/components/motion/controls";
import { useShop } from "@/components/shop-provider";

export interface WishlistButtonProps {
  product: Product;
  className?: string;
}

export function WishlistButton({ product, className }: WishlistButtonProps) {
  const { isSaved, toggleWishlist } = useShop();
  return (
    <LiquidHeart
      saved={isSaved(product.id)}
      onToggle={() => toggleWishlist(product)}
      productName={product.name}
      className={className}
    />
  );
}

export interface AddToCartButtonProps {
  product: Product;
  className?: string;
  size?: "sm" | "md" | "lg";
  compactMobile?: boolean;
}

export function AddToCartButton({
  product,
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
            ? `${product.name} added to cart`
            : `Add ${product.name} to cart`
        }
        className={compactMobile ? "min-w-0 px-2.5 sm:px-5" : className}
      />
      <span className="sr-only" aria-live="polite">
        {status === "success" ? `${product.name} added to cart.` : ""}
      </span>
    </div>
  );
}
