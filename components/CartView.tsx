"use client";

import useSWR from "swr";
import Image from "next/image";
import Link from "next/link";
import { Trash2Icon } from "lucide-react";
import { Product } from "@/types";
import {
  clearCart,
  removeFromCart,
  setCartQuantity,
  useShop,
} from "@/utils/shop-store";
import { showToast } from "./showToast";
import { cn } from "@/utils/utils";

const fetcher = (url: string): Promise<{ products: Product[] }> =>
  fetch(url).then((response) => {
    if (!response.ok) throw new Error("Failed to load products");
    return response.json();
  });

export function CartView() {
  const { cart, hydrated } = useShop();

  const key = cart.length
    ? `/api/products?ids=${cart.map((item) => item.productId).join(",")}`
    : null;
  const { data, error, isLoading } = useSWR(key, fetcher, {
    keepPreviousData: true,
  });

  if (!hydrated) {
    return <p className="py-10 text-center text-gray-400">Loading cart…</p>;
  }

  if (cart.length === 0) {
    return (
      <div className="rounded-2xl bg-gray-800 py-16 text-center">
        <p className="text-lg font-medium text-slate-400">Your cart is empty</p>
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
        Failed to load cart products.
      </p>
    );
  }

  if (isLoading && !data) {
    return <p className="py-10 text-center text-gray-400">Loading products…</p>;
  }

  const productsById = new Map(
    (data?.products ?? []).map((product) => [product.id, product]),
  );
  const rows = cart
    .map((item) => ({ item, product: productsById.get(item.productId) }))
    .filter((row): row is { item: (typeof cart)[number]; product: Product } =>
      Boolean(row.product),
    );

  const total = rows.reduce((sum, { item, product }) => {
    const price =
      product.price - (product.price * product.discountPercentage) / 100;
    return sum + price * item.quantity;
  }, 0);

  const handleRemove = (productId: number) => {
    removeFromCart(productId);
    showToast({ type: "success", description: "Removed from cart." });
  };

  const handleClear = () => {
    clearCart();
    showToast({ type: "success", description: "Cart cleared." });
  };

  return (
    <div className="space-y-4">
      <ul className="space-y-3">
        {rows.map(({ item, product }) => {
          const price =
            product.price - (product.price * product.discountPercentage) / 100;
          const thumbnail =
            typeof product.thumbnail === "string"
              ? product.thumbnail
              : "/file.svg";

          return (
            <li
              key={product.id}
              className={cn(
                "flex flex-wrap items-center justify-end gap-3 rounded-xl bg-gray-800",
                "p-2 pr-4 sm:p-4",
              )}
            >
              <Image
                src={thumbnail}
                alt={product.title}
                width={80}
                height={80}
                className="object-contain"
              />

              <div className="min-w-20 flex-1">
                <Link
                  href={`/products/${encodeURIComponent(product.title)}-${product.id}`}
                  className="block truncate font-semibold text-white hover:text-blue-400"
                >
                  {product.title}
                </Link>
                <p className="text-sm text-gray-400">
                  ${price.toFixed(2)} each
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${product.title}`}
                  disabled={item.quantity <= 1}
                  onClick={() =>
                    setCartQuantity(
                      product.id,
                      item.quantity - 1,
                      product.stock,
                    )
                  }
                  className={cn(
                    "size-8 rounded-lg bg-gray-700 text-white hover:bg-gray-600",
                    "disabled:opacity-40",
                  )}
                >
                  −
                </button>

                <span className="min-w-6 text-center text-white">
                  {item.quantity}
                </span>

                <button
                  type="button"
                  aria-label={`Increase quantity of ${product.title}`}
                  disabled={item.quantity >= product.stock}
                  onClick={() =>
                    setCartQuantity(
                      product.id,
                      item.quantity + 1,
                      product.stock,
                    )
                  }
                  className={cn(
                    "size-8 rounded-lg bg-gray-700 text-white hover:bg-gray-600",
                    "disabled:opacity-40",
                  )}
                >
                  +
                </button>
              </div>

              <p className="font-bold text-white">
                ${(price * item.quantity).toFixed(2)}
              </p>

              <button
                type="button"
                aria-label={`Remove ${product.title} from cart`}
                onClick={() => handleRemove(product.id)}
                className="rounded-lg p-2 text-red-400 hover:bg-red-500/10 hover:text-red-300"
              >
                <Trash2Icon className="size-5" />
              </button>
            </li>
          );
        })}
      </ul>

      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-800 p-4",
        )}
      >
        <p className="text-xl font-bold text-white">
          Total: <span className="text-blue-400">${total.toFixed(2)}</span>
        </p>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
        >
          Clear cart
        </button>
      </div>
    </div>
  );
}
