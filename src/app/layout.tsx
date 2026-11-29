import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phuong Mai Nguyen | Architecture & Personal Portfolio",
  description:
    "Architecture studies, personal notes, and small games by Phuong Mai Nguyen.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
