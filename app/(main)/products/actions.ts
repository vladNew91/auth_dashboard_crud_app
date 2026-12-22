import { cache } from "react";
import { Product, ProductsData } from "@/types";

const URL = "https://dummyjson.com/products";

const firstPage = 1;
const productsPerPage = 12;

export const getProduct = async (id: string): Promise<Product | null> => {
  const res = await fetch(
    `https://dummyjson.com/products/${encodeURIComponent(id)}`,
    {
      next: { revalidate: 60 },
    },
  );

  if (!res.ok) return null;
  return res.json();
};

// Primitive arguments let React's cache() actually dedupe repeated calls.
export const getProducts = cache(
  async (page: number = firstPage, query: string = "", sortBy: string = "") => {
    // Convert 1-based page into a 0-based offset
    const skipNumber = (page - firstPage) * productsPerPage;

    const res = await fetch(
      `${URL}/search?q=${encodeURIComponent(query)}&skip=${skipNumber}` +
        `&limit=${productsPerPage}&sortBy=${encodeURIComponent(sortBy)}&order=asc`,
      {
        next: { revalidate: 120 },
      },
    );

    if (!res.ok) return null;
    return res.json() as Promise<ProductsData>;
  },
);
