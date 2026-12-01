import Link from "next/link";

export function Brand({ href }: { href: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 rounded-lg text-lg font-bold tracking-tight">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 4.5h15v11h-8.8l-6.2 3.7V4.5Z" />
          <path d="M8 9h8m-8 3h5" />
        </svg>
      </span>
      Ruang Post
    </Link>
  );
}
