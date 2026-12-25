"use client";

import useSWR from "swr";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCartIcon, Trash2Icon } from "lucide-react";
import { Product } from "@/types";
import { addToCart, toggleWishlist, useShop } from "@/utils/shop-store";
import { showToast } from "./showToast";
import { cn } from "@/utils/utils";

const fetcher = (url: string): Promise<{ products: Product[] }> =>
  fetch(url).then((response) => {
    if (!response.ok) throw new Error("Failed to load products");
    return response.json();
  });

export function WishlistView() {
  const { wishlist, hydrated } = useShop();

  const key = wishlist.length
    ? `/api/products?ids=${wishlist.join(",")}`
    : null;
  const { data, error, isLoading } = useSWR(key, fetcher, {
    keepPreviousData: true,
  });

  if (!hydrated) {
    return <p className="py-10 text-center text-gray-400">Loading wishlist…</p>;
  }

  if (wishlist.length === 0) {
    return (
      <div className="rounded-2xl bg-gray-800 py-16 text-center">
        <p className="text-lg font-medium text-slate-400">
          Your wishlist is empty
        </p>
        <Link
          href="/products?page=1"
          className={cn(
            "mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 font-medium",
            "text-white hover:bg-blue-700",
          )}
        >
          Browse products
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <p className="py-10 text-center text-red-500">
        Failed to load wishlist products.
      </p>
    );
  }

  if (isLoading && !data) {
    return <p className="py-10 text-center text-gray-400">Loading products…</p>;
  }

  const products = data?.products ?? [];

  const handleAddToCart = (product: Product) => {
    const result = addToCart(product.id, product.stock);
    if (result === "added") {
      showToast({ type: "success", description: "Added to cart!" });
    } else if (result === "stock_limit") {
      showToast({
        type: "warning",
        description: `Only ${product.stock} available in stock.`,
      });
    } else {
      showToast({
        type: "error",
        description: "This product is out of stock.",
      });
    }
  };

  const handleRemove = (productId: number) => {
    toggleWishlist(productId);
    showToast({ type: "success", description: "Removed from wishlist." });
  };

  return (
    <ul className="space-y-3">
      {products.map((product) => {
        const price =
          product.price - (product.price * product.discountPercentage) / 100;
        const thumbnail =
          typeof product.thumbnail === "string"
            ? product.thumbnail
            : "/file.svg";

        return (
          <li
            key={product.id}
            className="flex flex-wrap items-center gap-3 rounded-xl bg-gray-800 p-1 sm:p-4"
          >
            <Image
              src={thumbnail}
              alt={product.title}
              width={80}
              height={80}
              className="object-contain"
            />

            <div className="min-w-0 flex-1">
              <Link
                href={`/products/${encodeURIComponent(product.title)}-${product.id}`}
                className="block truncate font-semibold text-white hover:text-blue-400"
              >
                {product.title}
              </Link>
              <p className="text-sm text-gray-400">${price.toFixed(2)}</p>
            </div>

            <button
              type="button"
              disabled={product.stock === 0}
              onClick={() => handleAddToCart(product)}
              className={cn(
                "flex items-center rounded-lg p-2 font-medium text-white",
                "hover:bg-blue-900 disabled:opacity-50",
              )}
            >
              <ShoppingCartIcon className="size-4" />
            </button>

            <button
              type="button"
              aria-label={`Remove ${product.title} from wishlist`}
              onClick={() => handleRemove(product.id)}
              className="rounded-lg p-2 text-red-400 hover:bg-red-500/10 hover:text-red-300"
            >
              <Trash2Icon className="size-5" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
