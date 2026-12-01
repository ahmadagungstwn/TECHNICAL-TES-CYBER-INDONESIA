import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Ruang Post", template: "%s | Ruang Post" },
  description: "Ruang untuk membaca, menulis, dan mengelola post.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-theme="ruang-post">
      <body className="min-h-screen bg-base-200 text-base-content antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:m-3 btn">
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
