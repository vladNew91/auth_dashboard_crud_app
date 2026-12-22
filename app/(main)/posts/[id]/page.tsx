import { notFound } from "next/navigation";
import { Post } from "@/types";
import { createClient } from "@/utils/supabase/server";
import { EditPostForm } from "@/components/PostForms";
import { BreadcrumbComponent } from "@/components/Breadcrumb";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  const supabase = await createClient();
  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", numericId)
    .single<Post>();

  if (error) throw error;
  if (!post) notFound();

  return (
    <article className="m-3 w-full max-w-3xl space-y-2">
      <BreadcrumbComponent />

      <section className="rounded-xl p-4 sm:p-6 lg:p-8 dark:bg-gray-800">
        <h3 className="text-xl">Edit post</h3>
        <EditPostForm id={numericId} post={post} />
      </section>
    </article>
  );
}
