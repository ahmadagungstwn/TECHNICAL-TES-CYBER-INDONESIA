import type { Post } from "@/lib/types";

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeZone: "Asia/Jakarta" });

export function PostMeta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-base-content/75">
      <span className="font-medium wrap-anywhere">{post.author.name}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.created_at}>{dateFormat.format(new Date(post.created_at))}</time>
    </p>
  );
}
