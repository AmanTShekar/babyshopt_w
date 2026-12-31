"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useShop } from "@/components/shop-provider";

const LazyCartDrawer = dynamic(
  () => import("@/components/layout/cart-drawer").then((m) => m.CartDrawer),
  { ssr: false },
);

/**
 * Defers downloading and parsing CartDrawer until the first time the user opens the cart.
 * Keeps the drawer mounted afterward so close and re-open animations stay instant.
 */
export function CartDrawerLazy() {
  const { cartOpen } = useShop();
  const [everOpened, setEverOpened] = useState(false);

  if (cartOpen && !everOpened) {
    setEverOpened(true);
  }

  if (!everOpened) {
    return null;
  }

  return <LazyCartDrawer />;
}
