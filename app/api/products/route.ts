import { NextResponse } from "next/server";
import { getProduct } from "@/app/(main)/products/actions";
import { Product } from "@/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ids = [
    ...new Set(
      (searchParams.get("ids") ?? "")
        .split(",")
        .map((value) => Number(value.trim()))
        .filter((id) => Number.isInteger(id) && id > 0),
    ),
  ].slice(0, 100);

  if (ids.length === 0) {
    return NextResponse.json({ products: [] });
  }

  const results = await Promise.all(ids.map((id) => getProduct(String(id))));
  const products = results.filter((product): product is Product =>
    Boolean(product),
  );

  return NextResponse.json({ products });
}
