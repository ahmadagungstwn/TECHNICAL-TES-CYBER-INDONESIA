import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PostMeta } from "@/components/post-meta";
import { readApi } from "@/lib/api";
import type { PostPage } from "@/lib/types";

export const metadata: Metadata = { title: "Semua post" };

function pageHref(page: number) {
  return page === 1 ? "/posts" : "/posts?page=" + page;
}

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page: rawPage } = await searchParams;
  const page = typeof rawPage === "string" && /^\d+$/.test(rawPage) ? Number(rawPage) : 1;
  const requestedPage = page > 0 && page <= 2147483647 ? page : 1;
  const { data, meta } = await readApi<PostPage>("/posts?page=" + requestedPage);
  if (meta.current_page > meta.last_page) redirect(pageHref(meta.last_page));

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Semua post</h1>
          <p className="mt-1 text-sm text-base-content/75">{meta.total.toLocaleString("id-ID")} post</p>
        </div>
        <Link href="/posts/new" className="btn btn-primary">Buat post</Link>
      </div>

      {data.length === 0 ? (
        <div className="card border border-base-300 bg-base-100">
          <div className="card-body items-center gap-2 p-10 text-center">
            <h2 className="text-xl font-semibold">Belum ada post</h2>
            <p className="text-base text-base-content/75">Tulis post pertama untuk memulai.</p>
          </div>
        </div>
      ) : (
        <ul role="list" className="grid gap-3 sm:grid-cols-2">
          {data.map((post) => (
            <li key={post.id} className="min-w-0">
              <article className="card h-full border border-base-300 bg-base-100">
                <div className="card-body gap-2 p-5 sm:p-6">
                  <h2 className="text-xl font-semibold tracking-tight wrap-anywhere">
                    <Link href={"/posts/" + post.id} className="link link-hover hover:text-primary">{post.title}</Link>
                  </h2>
                  <p className="line-clamp-2 text-base wrap-anywhere text-base-content/80">{post.content}</p>
                  <div className="mt-2"><PostMeta post={post} /></div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}

      {meta.last_page > 1 && (
        <nav aria-label="Navigasi halaman post" className="flex flex-wrap items-center justify-center gap-3">
          {meta.current_page > 1 && (
            <Link href={pageHref(meta.current_page - 1)} className="btn btn-outline">Sebelumnya</Link>
          )}
          <span className="px-1 text-sm" aria-current="page">Halaman {meta.current_page} dari {meta.last_page}</span>
          {meta.current_page < meta.last_page && (
            <Link href={pageHref(meta.current_page + 1)} className="btn btn-outline">Berikutnya</Link>
          )}
        </nav>
      )}
    </div>
  );
}
