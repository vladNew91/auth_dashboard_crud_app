"use client";

import Link from "next/link";
import { cn } from "@/utils/utils";
import { useShop } from "@/utils/shop-store";

type ShopLinksProps = {
  className?: string;
  linkClassName?: string;
  onClick?: () => void;
};

export function ShopLinks({
  className,
  linkClassName,
  onClick,
}: ShopLinksProps) {
  const { cart, wishlist, hydrated } = useShop();

  const cartCount = hydrated
    ? cart.reduce((total, item) => total + item.quantity, 0)
    : 0;
  const wishlistCount = hydrated ? wishlist.length : 0;

  return (
    <div className={cn("flex items-center gap-6", className)}>
      <Link
        href="/cart"
        className={linkClassName ?? "font-semibold text-white"}
        onClick={onClick}
      >
        Cart
        {cartCount > 0 && (
          <span className="ml-1.5 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-bold text-white">
            {cartCount}
          </span>
        )}
      </Link>

      <Link
        href="/wishlist"
        onClick={onClick}
        className={linkClassName ?? "font-semibold text-white"}
      >
        Wishlist
        {wishlistCount > 0 && (
          <span className="ml-1.5 rounded-full bg-green-600 px-2 py-0.5 text-xs font-bold text-white">
            {wishlistCount}
          </span>
        )}
      </Link>
    </div>
  );
}
