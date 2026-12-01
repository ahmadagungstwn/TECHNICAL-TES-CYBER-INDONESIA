import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Daftar" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Buat akun</h1>
      <AuthForm mode="register" />
      <p className="text-sm">
        Sudah punya akun? <Link className="link link-primary font-medium" href="/login">Masuk</Link>
      </p>
    </>
  );
}
