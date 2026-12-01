import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
import { LogoutButton } from "@/components/post-controls";

export default function PostsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-base-300 bg-base-100">
        <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-8">
          <Brand href="/posts" />
          <LogoutButton />
        </div>
      </header>
      <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-4 pt-8 pb-12 sm:px-8 sm:pt-12">
        {children}
      </main>
    </>
  );
}
