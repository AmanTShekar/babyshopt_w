"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useShop } from "@/components/shop-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { SleepingBearEmpty } from "@/components/motion/baby-loaders";
import { formatPrice } from "@/lib/format";

export default function WishlistPage() {
  const { wishlistProducts, addToCart, toggleWishlist, pushToast } = useShop();

  return (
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
                className="flex min-w-0 flex-col rounded-[var(--radius-card)] border border-line bg-surface-elevated p-2.5 sm:p-4"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-control)] border border-line bg-surface"
                >
                  <Image
                    src={product.images[0].src ?? "/products/hero-blanket.jpg"}
                    alt={product.images[0].alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col gap-2 pt-4">
                  <p className="text-ui text-ink-secondary">{product.ageLabel}</p>
                  <h2 className="line-clamp-2 font-display text-lg font-medium text-ink">
                    <Link href={`/products/${product.slug}`} className="hover:underline">
                      {product.name}
                    </Link>
                  </h2>
                  <p className="font-sans text-base font-bold text-ink tabular-nums">
                    {formatPrice(product.price)}
                  </p>
                  <div className="mt-auto flex items-center gap-2 pt-3">
                    <Button
                      fullWidth
                      size="sm"
                      onClick={(e) => {
                        addToCart(product, e.currentTarget);
                        toggleWishlist(product);
                        pushToast({ message: `Moved ${product.name} to cart` });
                      }}
                      className="min-w-0 px-2.5 sm:px-4"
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
  );
}
