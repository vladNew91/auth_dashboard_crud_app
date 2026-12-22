import { BreadcrumbComponent } from "@/components/Breadcrumb";
import { WishlistView } from "@/components/WishlistView";

export default function WishlistPage() {
  return (
    <section className="w-full max-w-3xl p-4 font-sans sm:p-6 lg:p-8">
      <BreadcrumbComponent />
      <h2 className="my-3 text-lg font-semibold">Your Wishlist</h2>
      <WishlistView />
    </section>
  );
}
