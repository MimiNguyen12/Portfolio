import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phuong Mai Nguyen | Architecture Notebook",
  description:
    "Architecture reference studies, field notes, and studio updates by Phuong Mai Nguyen.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
