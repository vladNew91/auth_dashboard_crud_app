import { getProducts } from "./actions";
import { FilterElements } from "@/components/FilterElements";
import { PagePagination } from "@/components/PagePagination";
import { ProductsList } from "@/components/ProductsList";
import { SearchElements } from "@/components/SearchElements";

export default async function Products({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string; sortBy?: string }>;
}) {
  const params = await searchParams;
  const firstPage = 1;
  const parsedPage = Number(params.page);
  const currentPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : firstPage;

  const result = await getProducts(currentPage, params.q, params.sortBy);
  const { total, products } = result ?? { total: 0, products: [] };

  return (
    <div className="w-full">
      <div className="flex flex-wrap">
        <SearchElements />
        <FilterElements />
      </div>

      <ProductsList products={products} />
      <PagePagination totalElements={total} />
    </div>
  );
}
