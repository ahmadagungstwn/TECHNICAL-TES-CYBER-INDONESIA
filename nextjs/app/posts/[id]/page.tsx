import Link from "next/link";
import { DeletePostButton } from "@/components/post-controls";
import { PostMeta } from "@/components/post-meta";
import { readApi } from "@/lib/api";
import type { Post } from "@/lib/types";

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: post } = await readApi<{ data: Post }>("/posts/" + encodeURIComponent(id));

  return (
    <div className="mx-auto grid max-w-3xl gap-5">
      <Link href="/posts" className="link link-primary w-fit text-sm font-medium">Kembali ke semua post</Link>
      <article className="card border border-base-300 bg-base-100">
        <div className="card-body gap-5 p-6 sm:p-9">
          <header className="grid gap-3">
            <h1 className="text-3xl font-bold tracking-tight wrap-anywhere sm:text-4xl">{post.title}</h1>
            <PostMeta post={post} />
          </header>
          <div className="border-t border-base-300 pt-5 text-base leading-relaxed wrap-anywhere whitespace-pre-wrap">{post.content}</div>
          {post.can_manage && (
            <div className="card-actions mt-2 border-t border-base-300 pt-5">
              <Link className="btn btn-outline" href={"/posts/" + post.id + "/edit"}>Edit</Link>
              <DeletePostButton id={post.id} />
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
