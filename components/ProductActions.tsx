"use client";

import { HeartIcon, ShoppingCartIcon } from "lucide-react";
import { cn } from "@/utils/utils";
import { showToast } from "./showToast";
import { addToCart, toggleWishlist, useShop } from "@/utils/shop-store";

type ProductActionsProps = {
  productId: number;
  stock: number;
};

export function ProductActions({ productId, stock }: ProductActionsProps) {
  const { cart, wishlist, hydrated } = useShop();

  const cartQuantity =
    hydrated && stock > 0
      ? (cart.find((item) => item.productId === productId)?.quantity ?? 0)
      : 0;
  const isSaved = hydrated && wishlist.includes(productId);
  const atStockLimit = cartQuantity >= stock;

  const handleAddToCart = () => {
    const result = addToCart(productId, stock);

    if (result === "added") {
      showToast({ type: "success", description: "Added to cart!" });
    } else if (result === "stock_limit") {
      showToast({
        type: "warning",
        description: `Only ${stock} available in stock.`,
      });
    } else {
      showToast({
        type: "error",
        description: "This product is out of stock.",
      });
    }
  };

  const handleToggleWishlist = () => {
    const result = toggleWishlist(productId);
    showToast({
      type: "success",
      description:
        result === "added" ? "Saved to wishlist!" : "Removed from wishlist.",
    });
  };

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        disabled={stock === 0 || atStockLimit}
        onClick={handleAddToCart}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold",
          "transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50",
          "bg-blue-800",
        )}
      >
        <ShoppingCartIcon className="size-5" />
        {stock === 0
          ? "Out of Stock"
          : atStockLimit
            ? "Max quantity in cart"
            : cartQuantity > 0
              ? `Add to Cart (${cartQuantity} in cart)`
              : "Add to Cart"}
      </button>

      <button
        type="button"
        onClick={handleToggleWishlist}
        className={cn(
          "flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold",
          "transition hover:bg-green-900",
          "bg-green-700",
        )}
      >
        <HeartIcon
          className={cn("size-5", isSaved && "fill-current text-red-300")}
        />
        {isSaved ? "Saved to Wishlist" : "Save to Wishlist"}
      </button>
    </div>
  );
}
