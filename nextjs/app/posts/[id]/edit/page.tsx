import type { Metadata } from "next";
import Link from "next/link";
import { PostForm } from "@/components/post-form";
import { readApi } from "@/lib/api";
import type { Post } from "@/lib/types";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: post } = await readApi<{ data: Post }>("/posts/" + encodeURIComponent(id));

  return (
    <section className="card mx-auto max-w-3xl border border-base-300 bg-base-100">
      <div className="card-body gap-6 p-6 sm:p-8">
        {post.can_manage ? (
          <>
            <h1 className="text-3xl font-bold tracking-tight">Edit post</h1>
            <PostForm post={{ id: post.id, title: post.title, content: post.content }} />
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold tracking-tight">Akses ditolak</h1>
            <p>Hanya penulis yang dapat mengedit post ini.</p>
            <Link href={"/posts/" + post.id} className="btn btn-outline w-fit">Kembali ke post</Link>
          </>
        )}
      </div>
    </section>
  );
}
