import Link from "next/link";

export default function PostNotFound() {
  return (
    <div className="grid justify-items-start gap-4">
      <h1 className="text-3xl font-bold tracking-tight">Post tidak ditemukan</h1>
      <Link href="/posts" className="btn btn-primary">Kembali ke semua post</Link>
    </div>
  );
}
