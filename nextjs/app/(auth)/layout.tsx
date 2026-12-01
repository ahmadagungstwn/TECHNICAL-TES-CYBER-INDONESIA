import type { ReactNode } from "react";
import { Brand } from "@/components/brand";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-base-300 bg-base-100">
        <div className="mx-auto flex min-h-16 max-w-5xl items-center px-4 sm:px-8">
          <Brand href="/" />
        </div>
      </header>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-md px-4 py-10 sm:py-16">
        <div className="card border border-base-300 bg-base-100">
          <div className="card-body gap-5 p-6 sm:p-8">{children}</div>
        </div>
      </main>
    </>
  );
}
