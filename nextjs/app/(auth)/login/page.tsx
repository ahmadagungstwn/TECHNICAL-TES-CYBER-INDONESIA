import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Masuk" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string | string[] }>;
}) {
  const { registered } = await searchParams;

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Masuk</h1>
      {registered === "1" && (
        <div className="alert alert-success alert-soft" role="status">Akun berhasil dibuat. Silakan masuk.</div>
      )}
      <AuthForm mode="login" />
      <p className="text-sm">
        Belum punya akun? <Link className="link link-primary font-medium" href="/register">Daftar</Link>
      </p>
    </>
  );
}
