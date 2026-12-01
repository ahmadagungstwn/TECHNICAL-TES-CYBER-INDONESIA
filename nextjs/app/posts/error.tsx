"use client";

import { useRouter } from "next/navigation";

export default function PostError({ reset }: { reset: () => void }) {
  const router = useRouter();

  return (
    <div className="grid justify-items-start gap-4" role="alert">
      <h1 className="text-3xl font-bold tracking-tight">Post belum dapat dimuat</h1>
      <p>Periksa koneksi lalu coba lagi.</p>
      <button className="btn btn-primary" onClick={() => { router.refresh(); reset(); }}>Coba lagi</button>
    </div>
  );
}
