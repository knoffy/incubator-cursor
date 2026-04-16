import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Incubator — Approvals",
  description: "Board governance approvals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
