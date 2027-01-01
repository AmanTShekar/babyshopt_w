"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { LiquidRoute } from "@/components/liquid-route";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useShop } from "@/components/shop-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { SleepingBearEmpty } from "@/components/motion/baby-loaders";
import { formatPrice } from "@/lib/format";

export default function WishlistPage() {
  const { wishlistProducts, addToCart, toggleWishlist, pushToast } = useShop();

  return (
    <LiquidRoute>
      <main id="main-content" className="bg-soft-page flex-1 py-10 sm:py-14">
      <div className="container-nest flex flex-col gap-8">
        <header className="flex max-w-[42rem] flex-col gap-2">
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Wishlist
          </h1>
          <p className="text-base text-ink-secondary">
            Items you saved on this device. Move them to your cart whenever you
            are ready.
          </p>
        </header>

        {wishlistProducts.length === 0 ? (
          <SleepingBearEmpty
            title="No saved items yet"
            description="Tap the heart on any item to save it here for later."
            action={<ButtonLink href="/shop">Browse shop</ButtonLink>}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {wishlistProducts.map((product) => (
              <article
                key={product.id}
                className="flex min-w-0 flex-col rounded-[var(--radius-control)] border border-line bg-surface-elevated p-2 sm:rounded-[var(--radius-card)] sm:p-4"
              >
                <Link
                  href={`/products/${product.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(var(--radius-control)-4px)] border border-line bg-surface sm:rounded-[var(--radius-control)]"
                >
                  <ViewTransition
                    name={`product-photo-${product.id}`}
                    share="liquid-morph"
                    default="none"
                  >
                    <div className="relative h-full w-full">
                      <Image
                        src={product.images[0].src ?? "/products/hero-blanket.jpg"}
                        alt={product.images[0].alt}
                        fill
                        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  </ViewTransition>
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-2.5 sm:gap-2 sm:pt-4">
                  <p className="truncate text-ui text-ink-secondary">{product.ageLabel}</p>
                  <h2 className="font-display text-base font-medium leading-snug text-ink sm:text-lg">
                    <Link
                      href={`/products/${product.slug}`}
                      transitionTypes={["nav-forward"]}
                      className="line-clamp-2 hover:underline underline-offset-4"
                    >
                      {product.name}
                    </Link>
                  </h2>
                  <p className="font-sans text-base font-bold text-ink tabular-nums sm:text-lg">
                    {formatPrice(product.price)}
                  </p>
                  <div className="mt-auto flex items-center gap-1.5 pt-2 sm:gap-2 sm:pt-3">
                    <Button
                      size="sm"
                      onClick={(e) => {
                        addToCart(product, e.currentTarget);
                        toggleWishlist(product);
                        pushToast({ message: `Moved ${product.name} to cart` });
                      }}
                      className="min-w-0 flex-1 px-2 sm:px-4"
                    >
                      <ShoppingBag className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" />
                      <span className="sm:hidden">Move</span>
                      <span className="hidden sm:inline">Move to cart</span>
                    </Button>
                    <Button
                      variant="soft"
                      size="icon"
                      aria-label={`Remove ${product.name} from wishlist`}
                      onClick={() => toggleWishlist(product)}
                      className="shrink-0"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      </main>
    </LiquidRoute>
  );
}
