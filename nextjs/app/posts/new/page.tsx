import type { Metadata } from "next";
import { PostForm } from "@/components/post-form";
import { readApi } from "@/lib/api";

export const metadata: Metadata = { title: "Buat post" };

export default async function NewPostPage() {
  await readApi("/user");

  return (
    <section className="card mx-auto max-w-3xl border border-base-300 bg-base-100">
      <div className="card-body gap-6 p-6 sm:p-8">
        <h1 className="text-3xl font-bold tracking-tight">Buat post</h1>
        <PostForm />
      </div>
    </section>
  );
}
